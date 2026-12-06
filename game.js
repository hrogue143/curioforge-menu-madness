"use strict";

(() => {
  const $ = id => document.getElementById(id);
  const prefix = "curioforge.menu-madness.v1.";
  const editions = Object.keys(MenuMadness);
  const key = (id, suffix) => prefix + id + "." + suffix;
  function read(name, persistent = false) {
    try {
      const storage = persistent ? window.localStorage : window.sessionStorage;
      return JSON.parse(storage.getItem(name));
    } catch { return null; }
  }
  function save(name, value, persistent = false) {
    try {
      const storage = persistent ? window.localStorage : window.sessionStorage;
      storage.setItem(name, JSON.stringify(value));
    } catch { /* Browsers can disable storage for an embedded or local game. */ }
  }

  const sets = {guided: "Guided practice", transfer: "New artwork"};
  const tasksFor = (id, set) => set === "transfer" ? StudioProjects.briefs[id] : MenuMadness[id].tasks;
  const storageKey = (id, set) => key(id, set === "guided" ? "round" : "transfer-round");
  function matchingPath(answer, task) {
    const paths = [task.path, ...(task.alternatePaths || [])];
    return paths.find(path => typeof answer === "string" ? answer === path[0] : sameCommand(answer, path));
  }
  const correctAnswer = (answer, task) => Boolean(matchingPath(answer, task));
  const feedbackPath = (r, id, t, answer) => matchingPath(r.traced[id], t) || matchingPath(answer, t) || t.path;
  const answerText = answer => Array.isArray(answer) ? answer.map(part => part.replace(/(?:…|\.{3})$/, "")).join(" › ") : answer;
  function newRound(id, set) {
    const tasks = tasksFor(id, set);
    return {
      catalogSize: tasks.length, queue: tasks.map((_, i) => i),
      index: 0, pass: "main", finished: false,
      first: {}, current: {}, mastered: {}, traced: {}, notes: {},
      hint: false, practice: false, lastPath: null
    };
  }
  function restoreRound(id, set) {
    const r = read(storageKey(id, set)), tasks = tasksFor(id, set), menus = MenuMadness[id].menus;
    const reset = () => newRound(id, set);
    if (!r || !Array.isArray(r.queue) || !r.queue.length || !["main", "review"].includes(r.pass) ||
        !Number.isInteger(r.index) || r.index < 0 || r.index >= r.queue.length || typeof r.finished !== "boolean") return reset();

    // The original five projects retain their indices when a classroom session upgrades.
    const oldFive = id !== "id" && set === "transfer" && !r.catalogSize &&
      (r.pass === "main" ? r.queue.length === 5 : Object.keys(r.first || {}).length === 5);
    const capacity = oldFive ? 5 : tasks.length;
    const validId = n => Number.isInteger(n) && n >= 0 && n < capacity;
    const validPath = a => Array.isArray(a) && a.length > 1 && menus.includes(a[0]) &&
      a.every(label => typeof label === "string" && label.length);
    const record = obj => obj && typeof obj === "object" && !Array.isArray(obj);
    const validAnswers = map => record(map) && Object.entries(map).every(([n, a]) =>
      String(Number(n)) === n && validId(Number(n)) && (menus.includes(a) || validPath(a)));
    if ((r.catalogSize && r.catalogSize !== tasks.length) || r.queue.some(n => !validId(n)) ||
        new Set(r.queue).size !== r.queue.length || !validAnswers(r.first) || !validAnswers(r.current) || !record(r.mastered)) return reset();
    if (r.pass === "main") {
      if (r.queue.length !== capacity || r.queue.some((n, i) => n !== i) ||
          (r.finished && Object.keys(r.first).length !== capacity)) return reset();
    } else if (r.queue.some(n => !r.first[n]) || r.queue.slice(0, r.index).some(n => !r.current[n]) ||
               (r.finished && !r.current[r.queue[r.index]])) return reset();

    if (!record(r.traced)) r.traced = {};
    if (!record(r.notes)) r.notes = {};
    r.hint = r.hint === true;
    const active = (r.pass === "main" ? r.first : r.current)[r.queue[r.index]];
    r.practice = r.practice === true && Boolean(active);
    if (!validPath(r.lastPath)) r.lastPath = null;
    delete r.view;
    if (oldFive) {
      if (r.finished) {
        Object.assign(r, {pass:"main", finished:false, index:5, current:{}, practice:false, hint:false, lastPath:null});
      }
      if (r.pass === "main") r.queue = tasks.map((_, n) => n);
    }
    r.catalogSize = tasks.length;
    return r;
  }
  const savedEdition = read(prefix + "edition"), savedSet = read(prefix + "set");
  const rounds = Object.fromEntries(editions.map(id => [id, Object.fromEntries(Object.keys(sets).map(set => [set, restoreRound(id, set)]))]));
  let setId = Object.hasOwn(sets, savedSet) ? savedSet : "guided";
  const priorEdition = editions.find(id => {
    const r = rounds[id][setId]; return Object.keys(r.first).length || r.hint || r.index > 0;
  });
  let edition = editions.includes(savedEdition) ? savedEdition : priorEdition || "ai";
  let hasSelection = editions.includes(savedEdition) || Boolean(priorEdition);
  let inPicker = !hasSelection, pickerSet = setId, lobbyArtwork = "";
  let artworkView = "compare";
  const app = () => MenuMadness[edition];
  const round = () => rounds[edition][setId];
  const tasks = () => tasksFor(edition, setId);
  const currentId = () => round().queue[round().index];
  const task = () => tasks()[currentId()];
  const answers = () => round().pass === "main" ? round().first : round().current;
  const chosen = () => answers()[currentId()];
  const persist = () => save(storageKey(edition, setId), round());
  const formatNumber = n => String(n).padStart(2, "0");
  const otherSet = () => setId === "guided" ? "transfer" : "guided";
  const missed = () => tasks().flatMap((t, i) => round().first[i] && !correctAnswer(round().first[i], t) ? [i] : []);
  const pending = () => missed().filter(i => !round().mastered[i]);
  const points = () => tasks().filter((t, i) => correctAnswer(round().first[i], t)).length;
  const say = message => { $("live").textContent = message; };
  let sound = read(prefix + "sound", true) === true;
  let fullPath = read(prefix + "auto-trace", true) !== false;
  let audio;
  const desktop = createDesktopMenus($("menu-bar"), $("flyout-portal"), selectAnswer);

  function tone(type) {
    if (!sound) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      audio ||= new Audio();
      const play = () => {
        const now = audio.currentTime;
        const notes = type === "right" ? [440, 660] : type === "wrong" ? [330, 277] : [500];
        notes.forEach((pitch, i) => {
          const oscillator = audio.createOscillator(), gain = audio.createGain();
          const start = now + i * .095;
          oscillator.type = "sine"; oscillator.frequency.value = pitch;
          gain.gain.setValueAtTime(.0001,start); gain.gain.exponentialRampToValueAtTime(.046,start+.012);
          gain.gain.exponentialRampToValueAtTime(.0001,start+.14);
          oscillator.connect(gain); gain.connect(audio.destination);
          oscillator.start(start); oscillator.stop(start+.16);
        });
      };
      if (audio.state === "suspended") audio.resume().then(play).catch(() => {});
      else play();
    } catch { /* Visual and text feedback are always available. */ }
  }
  function renderSound() {
    $("sound-row").hidden = !(window.AudioContext || window.webkitAudioContext);
    $("sound").checked = sound;
    $("auto-trace").checked = fullPath;
  }
  function appendPath(element, path) {
    element.replaceChildren();
    path.forEach((part, i) => {
      if (i) {
        const separator = document.createElement("span");
        separator.className = "path-sep"; separator.textContent = " › "; element.append(separator);
      }
      element.append(document.createTextNode(part));
    });
  }
  const painted = new WeakMap();
  function drawScene(canvas, t, id, set, target) {
    const previous = painted.get(canvas);
    if (previous?.task === t && previous.edition === id && previous.target === target) return;
    if (set === "transfer") StudioProjects.draw(canvas, t.art, id, target);
    else StudioProjects.drawGuided(canvas, t, id, target);
    painted.set(canvas, {task:t, edition:id, target});
  }
  function drawArtwork() {
    const view = artworkView, t = task();
    const compare = view === "compare", target = view === "target";
    for (const item of ["before", "target", "compare"]) {
      $("view-" + item).setAttribute("aria-pressed", String(item === view));
    }
    $("pasteboard").classList.toggle("comparing", compare);
    $("second-sample").hidden = !compare; $("sample-label").hidden = !compare;
    $("before-caption").hidden = !compare; $("art-caption").hidden = compare;
    const caption = target ? t.target : t.before;
    $("art").setAttribute("aria-label", (target ? "Target. " : "Before. ") + caption);
    drawScene($("art"), t, edition, setId, target);
    if (compare) {
      $("before-caption").textContent = t.before; $("target-caption").textContent = t.target;
      $("art-second").setAttribute("aria-label", "Target. " + t.target);
      drawScene($("art-second"), t, edition, setId, true);
    } else $("art-caption").textContent = caption;
  }
  function renderHint() {
    $("hint-button").setAttribute("aria-expanded", String(round().hint));
    $("hint-label").textContent = round().hint ? "Hide hint" : "Show a hint";
    $("hint-text").textContent = task().hint; $("hint-text").hidden = !round().hint;
  }
  // Projects can be opened in any order. Keep a learner’s unfinished path practice attached to its document.
  function nextProjectIndex() {
    const r = round();
    for (let step = 1; step < r.queue.length; step++) {
      const index = (r.index + step) % r.queue.length, id = r.queue[index];
      if (!r.first[id] || r.notes[id]?.practice) return index;
    }
    return -1;
  }
  function selectProject(index) {
    const r = round(), id = currentId();
    if (r.hint || r.practice) r.notes[id] = {hint:r.hint, practice:r.practice, lastPath:r.lastPath};
    else delete r.notes[id];
    r.index = index;
    const next = currentId(), note = r.notes[next];
    r.hint = Boolean(note?.hint); r.practice = Boolean(note?.practice && chosen());
    r.lastPath = r.practice ? note?.lastPath || null : null;
    delete r.notes[next];
  }
  function renderChallenge() {
    const r = round(), t = task(), answer = chosen();
    const browsing = !answer || r.practice, inline = fullPath || r.practice;
    const label = r.pass === "review" ? "Retry" : setId === "transfer" ? "Project" : "Brief";
    $("task-count").textContent = label + " " + formatNumber(r.index + 1) + " / " + formatNumber(r.queue.length);
    $("task-title").textContent = t.title; $("task-brief").textContent = t.brief;
    $("open-projects").hidden = setId !== "transfer" || r.pass !== "main";
    $("doc-icon").className = "app-badge " + edition;
    $("doc-icon").textContent = app().badge; $("doc-name").textContent = t.file || app().file;
    $("app-version").textContent = app().name + " 2025";
    $("mode-settings").textContent = inline ? "Full command path" : "Top-level menu";
    $("prompt-tools").hidden = !browsing; $("feedback").hidden = browsing;
    $("answer-instruction").textContent = inline ? "Open the menu bar and follow the flyouts to the command." : "Choose a top-level menu above the artwork.";
    $("attempt-note").hidden = !(r.practice && r.lastPath);
    $("attempt-note").textContent = r.lastPath ? "You chose " + answerText(r.lastPath) + ". Try another command." : "";
    $("reveal").hidden = !r.practice;
    $("reveal").textContent = r.lastPath ? "Show solution" : "Back to feedback";
    if (!browsing) {
      const right = correctAnswer(answer, t), completed = r.traced[currentId()] || r.mastered[currentId()];
      $("feedback").className = "feedback " + (right || completed ? "correct" : "incorrect");
      $("verdict").textContent = right ? (Array.isArray(answer) ? "Correct command" : "Correct menu") :
        completed ? "Command found in practice" : "First choice was " + answerText(answer);
      appendPath($("answer-path"), feedbackPath(r, currentId(), t, answer)); $("explanation").textContent = t.why;
      if (r.pass === "main" && setId === "transfer") {
        $("next").textContent = nextProjectIndex() < 0 ? "See round results" : "Next project";
      } else if (r.index < r.queue.length - 1) $("next").textContent = "Next challenge";
      else $("next").textContent = Object.keys(r.first).length < tasks().length ? "Continue to new projects" : "See round results";
      $("trace").textContent = r.traced[currentId()] ? "Practice path again" : "Practice full path";
    }
    desktop.render(edition, {full:inline, locked:!browsing, documentName:t.file || app().file, scene:t.art, editingText:t.editingText,
      correctRoot:feedbackPath(r, currentId(), t, answer)[0],
      wrongRoot:correctAnswer(answer, t) ? null : (Array.isArray(answer) ? answer[0] : answer)});
    renderHint(); drawArtwork();
  }
  function latestAction(id, set, label) {
    const r = rounds[id][set];
    if (r.finished) return "View " + label + " results";
    return (Object.keys(r.first).length ? "Continue " : "Play ") + label;
  }
  function renderSummary() {
    const r = round(), mistakes = missed(), left = pending();
    $("result-edition").textContent = app().name + " · " + sets[setId];
    $("result-heading").textContent = r.pass === "review" ? "Practice complete" : "Round complete";
    $("score").textContent = points() + " / " + tasks().length;
    if (!mistakes.length) $("result-copy").textContent = "You solved every brief on your first try.";
    else if (!left.length) $("result-copy").textContent = "You’ve solved every brief, including the ones you revisited in practice.";
    else $("result-copy").textContent = left.length === 1 ? "One missed brief is ready for another try." : left.length + " missed briefs are ready for another try.";
    $("retry").hidden = !left.length;
    $("retry").textContent = left.length === 1 ? "Practice missed brief" : "Practice missed briefs";
    $("browse-projects").hidden = setId !== "transfer";
    $("other-editions").replaceChildren(...editions.filter(id => id !== edition).map(id => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "secondary";
      button.textContent = latestAction(id, setId, MenuMadness[id].name);
      button.addEventListener("click", () => enterEdition(id, setId));
      return button;
    }));
    $("other-set").textContent = latestAction(edition, otherSet(), sets[otherSet()].toLowerCase());
    renderAnswerList($("answer-list"));
  }
  function renderAnswerList(list, inSession = false) {
    const r = round();
    list.replaceChildren();
    tasks().forEach((t, i) => {
      if (!r.first[i]) return;
      // Keep the active solution hidden during a scored retry until the learner asks for it.
      const hideSolution = inSession && !r.finished && (i === currentId() ? r.practice : r.notes[i]?.practice);
      const hit = correctAnswer(r.first[i], t);
      const li = document.createElement("li"), leftCol = document.createElement("div"), title = document.createElement("strong"), detail = document.createElement("small"), status = document.createElement("span"), path = document.createElement("div");
      title.textContent = t.title;
      status.className = "recap-status " + (hit ? "hit" : "miss");
      status.textContent = hit ? "Correct first try" : "First choice · " + answerText(r.first[i]);
      detail.append(status);
      if (!hit && r.mastered[i]) detail.append(document.createTextNode(" · Correct in review"));
      if (r.traced[i]) detail.append(document.createTextNode(" · Full path completed"));
      leftCol.append(title, detail);
      if (hideSolution) path.textContent = "In progress"; else appendPath(path, feedbackPath(r, i, t, r.first[i]));
      li.append(leftCol, path); list.append(li);
    });
  }
  function renderProgress() {
    const r = round(), map = answers(), count = r.queue.filter(i => map[i]).length;
    $("progress-title").textContent = r.pass === "review" ? "Practice progress" : sets[setId] + " progress";
    $("progress-count").textContent = count + " of " + r.queue.length + " answered";
    $("live-points").textContent = points() + " / " + tasks().length;
    $("progress-marks").replaceChildren();
    r.queue.forEach((id, index) => {
      const segment = document.createElement("i");
      if (map[id]) segment.className = correctAnswer(map[id], tasks()[id]) ? "hit" : "miss";
      else if (index === r.index) segment.className = "current";
      $("progress-marks").append(segment);
    });
  }
  function renderPicker() {
    for (const set of Object.keys(sets)) $("set-" + set).setAttribute("aria-pressed", String(pickerSet === set));
    for (const id of editions) {
      const r = rounds[id][pickerSet], n = Object.keys(r.first).length;
      let label = tasksFor(id, pickerSet).length + (pickerSet === "transfer" ? " projects" : " guided briefs");
      if (r.finished) label = "View results";
      else if (r.pass === "review") label = "Resume practice";
      else if (n) label = n + " of " + r.queue.length + " answered";
      $("choice-" + id).textContent = label;
    }
    $("back-to-game").hidden = !hasSelection;
    const previewKey = edition + "." + pickerSet;
    if (lobbyArtwork !== previewKey) {
      const t = tasksFor(edition, pickerSet)[0];
      drawScene($("lobby-before"), t, edition, pickerSet, false);
      $("lobby-before").setAttribute("aria-label", "Before. " + t.before);
      drawScene($("lobby-canvas"), t, edition, pickerSet, true);
      $("lobby-canvas").setAttribute("aria-label", "Target. " + t.target);
      $("lobby-art-label").textContent = pickerSet === "transfer" ? "Opening project" : "Opening brief";
      $("lobby-art-title").textContent = t.title;
      lobbyArtwork = previewKey;
    }
  }
  function render() {
    desktop.close();
    document.body.dataset.program = inPicker ? "" : edition;
    $("picker").hidden = !inPicker; $("play").hidden = inPicker || round().finished;
    $("summary").hidden = inPicker || !round().finished;
    $("change-program").hidden = inPicker; $("open-recap").hidden = inPicker;
    $("settings-restart").hidden = inPicker;
    if (inPicker) { renderPicker(); return; }
    if (round().finished) renderSummary(); else { renderChallenge(); renderProgress(); }
  }
  function openBrief() {
    artworkView = "compare";
    render();
    (round().finished ? $("result-heading") : $("task-title")).focus();
  }
  function enterEdition(id, set = pickerSet) {
    edition = id; pickerSet = setId = set; inPicker = false; hasSelection = true;
    save(prefix + "edition", id); save(prefix + "set", set); persist(); $("recap").open = false;
    openBrief();
    say(app().name + ", " + sets[set] + ". " + (round().finished ? "Round complete." : task().title));
  }
  function selectAnswer(answer) {
    const r = round(), id = currentId(), t = task();
    if (inPicker || r.finished || (chosen() && !r.practice)) return;
    const correct = correctAnswer(answer, t), path = Array.isArray(answer);
    if (!chosen()) answers()[id] = answer;
    if (correct && path) r.traced[id] = answer;
    if (r.pass === "review" && correct) r.mastered[id] = true;
    r.practice = path && !correct; r.lastPath = r.practice ? answer : null;
    persist(); render(); tone(correct ? "right" : "wrong");
    if (r.practice) {
      say($("attempt-note").textContent); desktop.focus();
    } else {
      say($("verdict").textContent + ". " + answerText(feedbackPath(r, id, t, answer)) + ". " + t.why); $("next").focus();
    }
  }
  $("next").addEventListener("click", () => {
    const r = round(); if (r.finished || !chosen() || r.practice) return;
    if (setId === "transfer" && r.pass === "main") {
      const next = nextProjectIndex();
      if (next < 0) r.finished = true; else selectProject(next);
    } else if (r.index + 1 < r.queue.length) {
      r.index++; r.hint = false; r.lastPath = null;
    } else if (r.pass === "review" && Object.keys(r.first).length < tasks().length) {
      // A student can finish a review started in the five-project edition before continuing with project six.
      const next = tasks().findIndex((_, i) => !r.first[i]);
      Object.assign(r, {pass:"main", queue:tasks().map((_, i) => i), index:next, current:{}, hint:false, practice:false, lastPath:null});
    } else r.finished = true;
    persist(); openBrief();
  });
  $("next").addEventListener("keydown", event => {
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  });
  ["before", "target", "compare"].forEach(view => $("view-" + view).addEventListener("click", () => {
    artworkView = view; drawArtwork();
    say(view === "compare" ? "Before. " + task().before + " Target. " + task().target : view + ". " + $("art-caption").textContent);
  }));
  $("hint-button").addEventListener("click", () => {
    round().hint = !round().hint; persist(); renderHint(); if (round().hint) say(task().hint);
  });
  $("trace").addEventListener("click", () => {
    round().practice = true; round().lastPath = null; persist(); render(); desktop.focus();
    say("Find the full command path in the application menu bar.");
  });
  $("reveal").addEventListener("click", () => {
    round().practice = false; round().lastPath = null; persist(); render(); $("next").focus();
    say("Command path. " + answerText(feedbackPath(round(), currentId(), task(), chosen())) + ". " + task().why);
  });
  editions.forEach(id => $("edition-" + id).addEventListener("click", () => enterEdition(id)));
  for (const set of Object.keys(sets)) $("set-" + set).addEventListener("click", () => {
    pickerSet = set; renderPicker();
  });
  $("change-program").addEventListener("click", () => {
    pickerSet = setId; inPicker = true; render(); $("picker-title").focus();
  });
  $("back-to-game").addEventListener("click", () => enterEdition(edition, setId));
  $("other-set").addEventListener("click", () => enterEdition(edition, otherSet()));
  $("retry").addEventListener("click", () => {
    const queue = pending(); if (!queue.length || !round().finished) return;
    Object.assign(round(), {pass:"review", finished:false, queue, current:{}, index:0, notes:{}, hint:false, practice:false, lastPath:null});
    $("recap").open = false; persist(); openBrief();
  });
  $("help").addEventListener("click", () => $("help-dialog").showModal());
  for (const id of ["settings", "mode-settings"]) $(id).addEventListener("click", () => $("settings-dialog").showModal());
  for (const button of document.querySelectorAll("[data-close]")) button.addEventListener("click", () => $(button.dataset.close).close());
  function openProjectList() {
    const r = round(), list = $("project-list");
    if (setId !== "transfer" || (!r.finished && r.pass !== "main")) return;
    $("projects-status").textContent = app().name + " · " + Object.keys(r.first).length + " of " + tasks().length + " answered";
    list.replaceChildren();
    tasks().forEach((t, i) => {
      const item = document.createElement("li"), button = document.createElement("button");
      button.type = "button"; button.className = "project-row"; button.dataset.index = i;
      const number = document.createElement("span"), title = document.createElement("span"), state = document.createElement("span");
      number.className = "project-number"; number.textContent = formatNumber(i + 1);
      title.className = "project-name"; title.textContent = t.file.replace(/\.[^.]+$/, "");
      state.className = "project-state";
      if (!r.finished && i === currentId()) { button.setAttribute("aria-current", "step"); state.textContent = "Current"; }
      else if (r.first[i]) state.textContent = correctAnswer(r.first[i], t) ? "First try" : "Answered";
      button.append(number, title, state); item.append(button); list.append(item);
    });
    $("projects-dialog").showModal();
    (list.querySelector('[aria-current="step"]') || list.querySelector("button")).focus();
  }
  $("open-projects").addEventListener("click", openProjectList);
  $("browse-projects").addEventListener("click", openProjectList);
  $("project-list").addEventListener("click", event => {
    const button = event.target.closest("button[data-index]");
    if (!button) return;
    $("projects-dialog").close();
    const index = Number(button.dataset.index), r = round();
    if (r.finished) {
      Object.assign(r, {pass:"review", finished:false, queue:[index], index:0,
        current:{}, notes:{}, hint:false, practice:false, lastPath:null});
    } else selectProject(index);
    persist(); openBrief();
    say("Project " + (currentId() + 1) + ". " + task().title);
  });
  $("open-recap").addEventListener("click", () => {
    const count = Object.keys(round().first).length;
    $("session-status").textContent = count
      ? app().name + " · " + sets[setId] + " · " + count + " of " + tasks().length + " answered · " + points() + " first-try " + (points() === 1 ? "point." : "points.")
      : "Answer a brief to see its command path here.";
    renderAnswerList($("session-list"), true); $("session-dialog").showModal();
  });
  $("auto-trace").addEventListener("change", () => {
    fullPath = $("auto-trace").checked; save(prefix + "auto-trace", fullPath, true);
    if (!inPicker && !round().finished && round().practice) {
      round().practice = false; round().lastPath = null; persist();
    }
    render();
  });
  $("sound").addEventListener("change", () => {
    sound = $("sound").checked; save(prefix + "sound", sound, true); tone("on");
  });
  function confirmRestart() {
    $("restart-description").textContent = "Start " + app().name + " · " + sets[setId] + " again at brief 1 with a fresh score.";
    $("restart-dialog").showModal();
  }
  $("restart").addEventListener("click", confirmRestart);
  $("summary-restart").addEventListener("click", confirmRestart);
  $("cancel-restart").addEventListener("click", () => $("restart-dialog").close());
  $("confirm-restart").addEventListener("click", () => {
    $("restart-dialog").close(); if ($("settings-dialog").open) $("settings-dialog").close();
    rounds[edition][setId] = newRound(edition, setId); $("recap").open = false;
    persist(); openBrief(); say(app().name + " round restarted.");
  });
  renderSound(); render();
})();
