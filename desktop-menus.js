"use strict";

function parseMenuOutline(outline) {
  const root = [], levels = [root];
  for (const line of outline.trimEnd().split("\n")) {
    if (!line.trim()) continue;
    const depth = (line.length - line.trimStart().length) / 2;
    const [text, shortcut = ""] = line.trim().split("|");
    const entry = {
      label: text.replace(/^[@!]/, ""), shortcut,
      separator: text === "-", heading: text.startsWith("@"), disabled: text.startsWith("!"),
      children: []
    };
    levels[depth].push(entry);
    levels.length = depth + 1;
    levels.push(entry.children);
  }
  return root;
}

const menuLabel = text => text.trim().replace(/(?:…|\.{3})$/, "").trim().toLowerCase();
const sameCommand = (a, b) => Array.isArray(a) && a.length === b.length &&
  a.every((part, index) => typeof part === "string" && menuLabel(part) === menuLabel(b[index]));

function createDesktopMenus(bar, portal, onAnswer) {
  const catalogs = Object.fromEntries(Object.entries(AdobeMenuOutlines).map(([id, outline]) => [id, parseMenuOutline(outline)]));
  const model = new WeakMap();
  const stack = [];
  let roots = [], currentRoot = null, full = true, locked = false, docName = "";
  let hoverTimer, searchTimer, search = "", pointerOpened = null, suppressHover = null, serial = 0;
  let program, scene, editingText;
  const rows = panel => [...panel.querySelectorAll('.command-row:not([aria-disabled="true"])')];
  function cancelHover() { clearTimeout(hoverTimer); }
  function trim(level) {
    cancelHover();
    while (stack.length > level) {
      const {panel, anchor} = stack.pop();
      if (stack.length) stack[stack.length - 1].panel.classList.remove("covered-menu");
      anchor.setAttribute("aria-expanded", "false");
      anchor.removeAttribute("aria-controls");
      panel.remove();
    }
  }
  function close(focus = false) {
    const previous = currentRoot;
    trim(0); currentRoot = null; pointerOpened = null; suppressHover = null; search = "";
    if (focus && previous?.isConnected) previous.focus({preventScroll:true});
  }
  function setRootFocus(root, focus) {
    roots.forEach(r => { r.tabIndex = r === root ? 0 : -1; });
    if (focus) root.focus({preventScroll:true});
  }
  function highlight(panel, row, focus = false) {
    panel.querySelector(".highlight")?.classList.remove("highlight");
    if (!row) return;
    row.classList.add("highlight");
    if (focus) {
      row.focus({preventScroll:true});
      const box = panel.getBoundingClientRect(), item = row.getBoundingClientRect();
      if (item.top < box.top + 5) panel.scrollTop -= box.top + 5 - item.top;
      else if (item.bottom > box.bottom - 5) panel.scrollTop += item.bottom - box.bottom + 5;
    }
  }
  function focusPanel(panel, last) {
    const items = rows(panel);
    if (items.length) highlight(panel, items[last ? items.length - 1 : 0], true);
    else panel.focus({preventScroll:true});
  }
  function backOne() {
    const level = stack.length - 1;
    if (level < 1) { close(true); return; }
    const anchor = stack[level].anchor;
    suppressHover = anchor; trim(level); highlight(stack[level - 1].panel, anchor, true);
  }
  function position(panel, anchor, level) {
    const edge = 4, width = document.documentElement.clientWidth, height = window.innerHeight;
    const rect = anchor.getBoundingClientRect();
    const parent = level ? stack[level - 1].panel.getBoundingClientRect() : null;
    panel.style.maxHeight = (height - 2 * edge) + "px";
    let x, y;
    if (parent) {
      const right = parent.right - 3, left = parent.left - panel.offsetWidth + 3;
      if (right + panel.offsetWidth <= width - edge || left >= edge) {
        x = right + panel.offsetWidth <= width - edge ? right : left;
        y = Math.min(rect.top - 4, height - panel.offsetHeight - edge);
      } else {
        // A single column on small screens keeps the back row and every command within reach.
        const parentPanel = stack[level - 1].panel;
        panel.querySelector(".menu-back").hidden = false;
        panel.style.minWidth = parent.width + "px";
        x = parent.left; y = parent.top;
        panel.style.maxHeight = Math.max(36, height - y - edge) + "px";
        parentPanel.classList.add("covered-menu");
      }
    } else {
      x = rect.left;
      const below = height - rect.bottom - edge, above = rect.top - edge;
      if (panel.offsetHeight <= below || below >= above) {
        panel.style.maxHeight = Math.max(36, below) + "px"; y = rect.bottom;
      } else {
        panel.style.maxHeight = Math.max(36, above) + "px"; y = rect.top - panel.offsetHeight;
      }
    }
    panel.style.left = Math.max(edge, Math.min(x, width - panel.offsetWidth - edge)) + "px";
    panel.style.top = Math.max(edge, y) + "px";
  }
  function openPanel(anchor, level, focus = false, last = false) {
    cancelHover();
    if (stack[level]?.anchor === anchor) {
      if (focus) focusPanel(stack[level].panel, last);
      return;
    }
    trim(level);
    const {entry, path} = model.get(anchor);
    const panel = document.createElement("div");
    panel.className = "desktop-menu"; panel.tabIndex = -1; panel.id = "menu-panel-" + (++serial);
    panel.setAttribute("role", "menu"); panel.setAttribute("aria-label", path.join(" › "));
    panel.dataset.level = level;
    if (level) {
      const back = document.createElement("button");
      back.type = "button"; back.className = "menu-back"; back.tabIndex = -1; back.hidden = true;
      back.setAttribute("aria-label", "Back to " + path[path.length - 2]);
      back.textContent = "‹ " + path[path.length - 2];
      back.addEventListener("click", event => {
        event.stopPropagation(); suppressHover = anchor; trim(level); highlight(stack[level - 1].panel, anchor, true);
      });
      panel.append(back);
    }
    for (const child of entry.children) {
      if (child.separator || child.heading) {
        const divider = document.createElement("div");
        divider.className = child.heading ? "menu-section" : "menu-divider";
        divider.setAttribute("role", child.heading ? "presentation" : "separator");
        if (child.heading) divider.textContent = child.label;
        panel.append(divider);
        continue;
      }
      const button = document.createElement("button");
      button.type = "button"; button.tabIndex = -1; button.className = "command-row";
      const displayName = program === "id" && editingText && path[0] === "Table" && child.label === "Create Table…"
        ? "Insert Table…" : child.label.replace(/{document}|Practice artwork\.psd/g, () => docName);
      const label = document.createElement("span"); label.className = "menu-label"; label.textContent = displayName;
      button.append(label);
      if (child.shortcut) {
        const keys = document.createElement("span"); keys.className = "menu-shortcut";
        keys.setAttribute("aria-hidden", "true"); keys.textContent = child.shortcut; button.append(keys);
      }
      if (child.children.length) {
        const arrow = document.createElement("span"); arrow.className = "menu-arrow"; arrow.setAttribute("aria-hidden", "true");
        button.append(arrow); button.setAttribute("aria-haspopup", "menu"); button.setAttribute("aria-expanded", "false");
      }
      const parts = [...path, displayName], location = parts.join("/");
      const checked = (program === "ai" && ["Window/Workspace/Essentials", "File/Document Color Mode/RGB Color"].includes(location)) ||
        (program === "ps" && ["Window/Workspace/Essentials (Default)", "Image/Mode/RGB Color", "Image/Mode/8 Bits/Channel"].includes(location)) ||
        (program === "id" && ["Window/Workspace/Essentials", "View/Screen Mode/Normal"].includes(location)) ||
        location === "Window/" + docName;
      const disabled = child.disabled || (program === "ai" && ["clip","yearbook"].includes(scene) &&
        ["Object/Clipping Mask/Release", "Object/Clipping Mask/Edit Mask"].includes(location));
      button.setAttribute("role", checked ? "menuitemradio" : "menuitem");
      if (checked) button.setAttribute("aria-checked", "true");
      if (disabled) button.setAttribute("aria-disabled", "true");
      model.set(button, {entry:child, path:parts, level, disabled});
      panel.append(button);
    }
    portal.append(panel); anchor.setAttribute("aria-expanded", "true"); anchor.setAttribute("aria-controls", panel.id);
    stack.push({panel,anchor}); position(panel, anchor, level);
    panel.addEventListener("scroll", () => {
      if (stack[level + 1] && stack[level]?.panel === panel) {
        const next = stack[level + 1], bounds = panel.getBoundingClientRect(), item = next.anchor.getBoundingClientRect();
        if (item.bottom <= bounds.top || item.top >= bounds.bottom) trim(level + 1);
        else for (let i = level + 1; i < stack.length; i++) position(stack[i].panel, stack[i].anchor, i);
      }
    }, {passive:true});
    if (focus) focusPanel(panel, last);
  }
  function openRoot(root, focus = false, last = false) {
    if (locked || !full) return;
    currentRoot = root; setRootFocus(root, false); openPanel(root, 0, focus, last);
  }
  function shiftRoot(root, step, open) {
    const next = roots[(roots.indexOf(root) + step + roots.length) % roots.length];
    setRootFocus(next, true);
    if (open) openRoot(next, true);
  }
  function pick(row, focus = true) {
    const {entry, path, level, disabled} = model.get(row);
    if (disabled || locked) return;
    if (entry.children.length) { openPanel(row, level + 1, focus); return; }
    close(); onAnswer(path);
  }
  bar.addEventListener("click", event => {
    const root = event.target.closest("[data-menu]");
    if (!root || locked) return;
    setRootFocus(root, false);
    if (!full) { onAnswer(root.dataset.menu); return; }
    if (root === currentRoot && pointerOpened !== root) close(true);
    else { openRoot(root); root.focus({preventScroll:true}); }
    pointerOpened = null;
  });
  bar.addEventListener("pointerover", event => {
    const root = event.target.closest("[data-menu]");
    if (event.pointerType !== "mouse" || !currentRoot || !root || root === currentRoot) return;
    openRoot(root); pointerOpened = root; root.focus({preventScroll:true});
  });
  bar.addEventListener("keydown", event => {
    const root = event.target.closest("[data-menu]");
    if (!root || locked) return;
    switch (event.key) {
      case "ArrowLeft": case "ArrowRight": shiftRoot(root, event.key === "ArrowLeft" ? -1 : 1, Boolean(currentRoot)); break;
      case "Home": case "End": {
        const next = roots[event.key === "Home" ? 0 : roots.length - 1];
        setRootFocus(next, true); if (currentRoot) openRoot(next, true); break;
      }
      case "ArrowDown": case "ArrowUp": case "Enter": case " ":
        if (!full) return;
        openRoot(root, true, event.key === "ArrowUp"); break;
      case "Escape": backOne(); break;
      case "Tab": close(); return;
      default: return;
    }
    event.preventDefault();
  });
  portal.addEventListener("click", event => {
    const row = event.target.closest(".command-row"); if (row) pick(row);
  });
  portal.addEventListener("pointerover", event => {
    if (event.pointerType !== "mouse") return;
    const row = event.target.closest(".command-row");
    if (!row || row.contains(event.relatedTarget)) return;
    if (row === suppressHover) return;
    const {entry, level, disabled} = model.get(row), panel = stack[level]?.panel;
    if (!panel) return;
    cancelHover(); highlight(panel, row);
    if (entry.children.length && !disabled) hoverTimer = setTimeout(() => openPanel(row, level + 1), 130);
    else if (stack[level + 1]) hoverTimer = setTimeout(() => trim(level + 1), 170);
  });
  portal.addEventListener("pointerout", event => {
    const row = event.target.closest(".command-row");
    if (row && !row.contains(event.relatedTarget)) {
      cancelHover(); if (suppressHover === row) suppressHover = null;
    }
  });
  portal.addEventListener("keydown", event => {
    const row = event.target.closest(".command-row");
    if (event.key === "Escape") { event.preventDefault(); backOne(); return; }
    if (!row) {
      if (event.key === "ArrowLeft") { event.preventDefault(); backOne(); }
      else if (event.key === "Tab") close(true);
      return;
    }
    const {entry, level} = model.get(row), {panel, anchor} = stack[level];
    const items = rows(panel), index = items.indexOf(row);
    let key = event.key;
    if (key === "w" || key === "W") key = "ArrowUp";
    if (key === "s" || key === "S") key = "ArrowDown";
    switch (key) {
      case "ArrowDown": case "ArrowUp": case "Home": case "End": {
        const next = key === "Home" ? 0 : key === "End" ? items.length - 1 :
          (index + (key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        trim(level + 1); highlight(panel, items[next], true); break;
      }
      case "ArrowRight":
        if (entry.children.length) openPanel(row, level + 1, true);
        else shiftRoot(currentRoot, 1, true);
        break;
      case "ArrowLeft":
        if (level) { suppressHover = anchor; trim(level); highlight(stack[level - 1].panel, anchor, true); }
        else shiftRoot(currentRoot, -1, true);
        break;
      case "Enter": case " ": if (!event.repeat) pick(row); break;
      case "Tab": close(true); return;
      default:
        if (key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
        clearTimeout(searchTimer); search += key.toLowerCase();
        searchTimer = setTimeout(() => { search = ""; }, 650);
        const sorted = items.slice(index + 1).concat(items.slice(0, index + 1));
        const found = sorted.find(item => model.get(item).entry.label.toLowerCase().startsWith(search));
        if (found) { trim(level + 1); highlight(panel, found, true); }
    }
    event.preventDefault();
  });
  document.addEventListener("pointerdown", event => {
    if (currentRoot && !bar.contains(event.target) && !portal.contains(event.target)) close();
  }, true);
  document.addEventListener("focusin", event => {
    if (currentRoot && !bar.contains(event.target) && !portal.contains(event.target)) close();
  });
  window.addEventListener("resize", () => { if (currentRoot) close(true); });
  // Moving the page dismisses desktop menus. Scrolling inside a menu keeps its flyouts usable.
  window.addEventListener("scroll", () => { if (currentRoot) close(); }, {passive:true});
  function render(id, options) {
    close(); bar.replaceChildren(); roots = []; full = options.full; locked = options.locked; docName = options.documentName; program = id; scene = options.scene; editingText = options.editingText;
    bar.setAttribute("role", full ? "menubar" : "toolbar");
    for (const entry of catalogs[id]) {
      const button = document.createElement("button");
      button.type = "button"; button.textContent = entry.label; button.dataset.menu = entry.label;
      button.tabIndex = !locked && !roots.length ? 0 : -1; button.disabled = locked;
      if (full) {
        button.setAttribute("role", "menuitem"); button.setAttribute("aria-haspopup", "menu"); button.setAttribute("aria-expanded", "false");
      }
      if (locked && options.correctRoot === entry.label) button.classList.add("right");
      if (locked && options.wrongRoot === entry.label && options.correctRoot !== entry.label) button.classList.add("wrong");
      model.set(button, {entry, path:[entry.label]}); roots.push(button); bar.append(button);
    }
    bar.classList.toggle("answered", locked);
  }
  return {render, close, focus() { if (!locked) roots[0]?.focus(); }};
}
