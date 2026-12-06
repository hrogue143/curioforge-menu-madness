"use strict";

const InDesignGuided = (() => {
  const tasks = [
    {
      art: "alpine-fit-panorama", title: "Fit the whole panorama.",
      brief: "The cover’s selected graphic frame crops the lookout and the far shore. Its fitting alignment is centered. Keep the frame size and show the entire photograph at its original proportions.",
      path: ["Object", "Fitting", "Fit Content Proportionally"],
      hint: "Look for an object-fitting command that scales the placed picture inside its frame.",
      why: "Fit Content Proportionally scales the picture until both dimensions fit. This wide photograph leaves space above and below inside the taller frame.",
      before: "The frame crops both ends of the mountain panorama.",
      target: "The lookout and the far shore are visible. Paper shows above and below the photograph."
    },
    {
      art: "alpine-story-columns", title: "Give the trail story two columns.",
      brief: "The route notes occupy one selected text frame. Open its settings, then set the number of columns to 2 and the gutter to 12 pt in General.",
      path: ["Object", "Text Frame Options…"],
      hint: "The columns belong to this frame. Look among the options for a selected object.",
      why: "Text Frame Options sets the column count and gutter inside a single frame. The story flows from the foot of the first column to the top of the second.",
      before: "The route notes run across the full width of one text frame.",
      target: "The same story flows through two columns with a 12 pt gutter inside that frame."
    },
    {
      art: "alpine-show-threads", title: "Trace the story across the spread.",
      brief: "The left and right text frames already share a story. One frame is selected with the Selection tool. Reveal the connection so you can follow the reading order.",
      path: ["View", "Extras", "Show Text Threads"],
      hint: "Text threads are onscreen guides. Look for a display option that reveals extras.",
      why: "Show Text Threads draws a guide from one frame’s out port to the next frame’s in port. Connecting frame ports is a separate action used to create a thread.",
      before: "The story spans two frames. Its connecting guide is hidden.",
      target: "A guide runs from the left frame’s lower-right out port to the right frame’s upper-left in port."
    },
    {
      art: "alpine-parent-folio", editingText: true, title: "Number the right-hand pages.",
      brief: "The insertion point is in the right-hand folio frame on A-Parent. Insert the automatic page-number marker so pages using this side of the parent show their own numbers.",
      path: ["Type", "Insert Special Character", "Markers", "Current Page Number"],
      hint: "A live page number is a special character. Look for the markers that can be inserted into text.",
      why: "Current Page Number displays the parent prefix A while you edit A-Parent. On document pages, the marker resolves to each page’s current number.",
      before: "The folio frame on A-Parent and the two right-hand document footers are empty.",
      target: "The parent marker displays A. Its document pages display 3 and 5."
    },
    {
      art: "alpine-hidden-type", title: "Find the double space.",
      brief: "In Normal screen mode, a line in the field notes looks oddly spaced. Reveal the nonprinting characters to locate the extra space and check the paragraph breaks.",
      path: ["Type", "Show Hidden Characters"],
      hint: "Look in the type menu for the control that makes invisible formatting marks visible.",
      why: "Show Hidden Characters displays a dot for each ordinary space and a pilcrow for each paragraph return. The marks use the layer color and disappear in print.",
      before: "The field notes have a suspicious gap between “Start” and “at.”",
      target: "Two blue dots expose the extra space. Pilcrows mark the paragraph returns."
    },
    {
      art: "alpine-repeat-header", editingText: true, title: "Repeat the trail table heading.",
      brief: "One trail table continues in a second text frame. Its first body row is selected and its header repeat setting is Once per Frame. Make that row the table header.",
      path: ["Table", "Convert Rows", "To Header"],
      hint: "Change the role of the existing table row. It already contains both column labels.",
      why: "Converting the first body row to a header repeats its labels in each frame where the table continues. Both headings belong to the same table.",
      before: "The second portion of the table begins with a trail name and distance.",
      target: "Both portions start with Trail and Distance. The route entries stay in order."
    },
    {
      art: "alpine-overset-check", title: "Inspect the overset text.",
      brief: "A red plus appears on the page 7 text frame. Live preflight is on and the Trail Print profile checks for overset text. Open its panel, then expand the text error to identify the frame.",
      path: ["Window", "Output", "Preflight"],
      hint: "The panel that reports production problems is grouped with the output panels.",
      why: "Preflight reports the overset story and its page. The red plus persists until the text is edited, the frame is enlarged, or the story is threaded onward.",
      before: "The page 7 out port shows a red plus and the document reports one error.",
      target: "The Preflight panel locates the overset text on page 7. The frame still shows its red plus."
    },
    {
      art: "alpine-export-bleed", title: "Deliver the print PDF with bleed.",
      brief: "The brochure trims to 150 × 90 mm and its cover art already reaches the 3 mm bleed on every edge. Export as Adobe PDF (Print), leave printer’s marks off and select Use Document Bleed Settings under Marks and Bleeds.",
      path: ["File", "Export…"],
      hint: "Start with the file command that writes a copy in another format, then choose the print PDF format.",
      why: "The PDF carries the artwork past the intended trim. With 3 mm of bleed on each edge and printer’s marks off, its outer page is 156 × 96 mm.",
      before: "InDesign shows the red bleed guide outside the 150 × 90 mm trim. Cover art reaches the guide.",
      target: "The PDF includes the outer 3 mm of artwork on all four sides. Its trim stays 150 × 90 mm."
    }
  ];

  const ink = "#173f40", teal = "#23635e", pine = "#275955", paper = "#fbf5e8";
  const apricot = "#e7ae72", gold = "#ecc081", gray = "#d9d8d2", blue = "#1768ae";
  const sans = "Arial, sans-serif", serif = "Georgia, 'Times New Roman', serif";
  const {rect, circle, line, path} = ProjectInk;

  function label(c, value, x, y, size, color = ink, weight = 600, face = sans, align = "left") {
    c.save();
    c.font = weight + " " + size + "px " + face;
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(value, x, y);
    c.restore();
  }

  function outline(c, x, y, w, h, color, thickness = 1) {
    c.strokeStyle = color;
    c.lineWidth = thickness;
    c.strokeRect(x, y, w, h);
  }

  function clipRect(c, x, y, w, h) {
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
  }

  function paperSheet(c, x, y, w, h) {
    rect(c, x + 3, y + 4, w, h, "#b7b9b3");
    rect(c, x, y, w, h, paper);
  }

  function selected(c, x, y, w, h) {
    outline(c, x, y, w, h, blue, 1.4);
    for (const px of [x, x + w / 2, x + w]) {
      for (const py of [y, y + h / 2, y + h]) {
        if (px === x + w / 2 && py === y + h / 2) continue;
        rect(c, px - 2.5, py - 2.5, 5, 5, "#fff");
        outline(c, px - 2.5, py - 2.5, 5, 5, blue);
      }
    }
  }

  function forest(c, x, y, h, color) {
    c.save();
    c.translate(x, y);
    c.scale(h / 40, h / 40);
    path(c, "M0 -40 -5 -28 -2 -28 -8 -18 -4 -18 -11 -8 -2 -9 -2 0 2 0 2 -9 12 -8 5 -18 8 -18 3 -28 5 -28Z", color);
    c.restore();
  }

  // One continuous, original landscape. Cover fitting crops this artwork by clipping its frame.
  function landscape(c, x, y, w, h) {
    c.save();
    clipRect(c, x, y, w, h);
    c.translate(x, y);
    c.scale(w / 460, h / 200);
    const sky = c.createLinearGradient(0, 0, 0, 151);
    sky.addColorStop(0, "#e9966e");
    sky.addColorStop(1, "#ffe1a2");
    rect(c, 0, 0, 460, 200, sky);
    circle(c, 328, 51, 26, "#ffe3a0");
    path(c, "M15 49q13 -8 21 -3q9 -12 19 -4q8 -3 18 4m24 -18q12 -9 22 -3q8 -8 20 -1m228 30q13 -11 26 -4q12 -12 29 -3", null, "#ffcc94", 1.5);
    path(c, "M0 125 35 96 51 103 93 66 112 84 141 65 167 76 204 47 231 74 262 52 298 77 339 54 359 73 398 44 431 68 460 56V155H0Z", "#b4867b");
    path(c, "M0 136 22 122 45 123 76 96 95 111 137 78 148 86 189 49 203 66 215 59 250 95 270 88 300 113 336 74 348 82 370 64 407 99 431 85 460 101V163H0Z", "#547976");
    path(c, "M137 78 148 86 189 49 175 77 162 94 137 106 113 124ZM191 52 202 69 215 59 251 97 228 87 210 79 200 80ZM337 74 348 82 370 64 359 85 334 105 316 116Z", "#365c60");
    path(c, "M164 74 189 49 204 67 215 59 229 76 215 69 205 76 193 65 188 61 181 70 181 66 172 74ZM353 78 370 64 383 77 372 73 367 70 363 77 362 74Z", "#f5d6ab");
    path(c, "M0 130Q45 111 85 128Q127 142 186 119Q231 109 269 125Q300 139 359 118Q424 100 460 114V164H0Z", "#55857a");
    path(c, "M0 143Q45 117 96 138Q143 156 193 143Q238 132 284 141Q325 150 367 131Q421 109 460 125V166H0Z", "#2f665d");
    for (let i = 0; i < 24; i++) {
      const tx = i * 20 + 2, ty = 141 + 7 * Math.sin((tx - 63) / 44) - tx / 28;
      forest(c, tx, ty, 8 + (i * 7) % 10, "#2f665d");
    }
    path(c, "M0 150Q58 146 113 154Q180 165 232 150Q293 141 335 145Q403 138 460 131V201H0Z", "#8bb3a0");
    for (let i = 0; i < 22; i++) {
      const tx = 12 + (i * 91) % 430, ty = 153 + (i * 11) % 47;
      line(c, tx, ty, tx + 5 + (i * 3) % 22, ty, i % 3 ? "#ebc98b" : "#578a79", 1.25);
    }
    path(c, "M0 142Q46 146 77 161L114 171Q63 166 39 173L0 184Z", "#1d4a47");
    path(c, "M460 120Q417 128 395 149L366 159Q407 150 430 151L460 149Z", pine);
    for (const tree of [[7,151,27],[22,151,41],[78,158,18],[405,148,25],[423,141,42],[443,136,53],[457,137,37]]) {
      forest(c, tree[0], tree[1], tree[2], "#1e4b47");
    }
    // The lookout and far-shore pines are landmarks that disappear when the photo is cropped.
    path(c, "M38 134 52 126 66 134Z", "#b6573c");
    rect(c, 42, 134, 20, 10, "#efcb8f");
    rect(c, 45, 136, 4, 4, ink); rect(c, 52, 136, 6, 4, ink);
    line(c, 40, 144, 64, 144, ink, 2);
    line(c, 45, 145, 43, 152, ink, 2); line(c, 59, 145, 61, 154, ink, 2);
    line(c, 44, 152, 60, 145, ink, 1);
    c.restore();
  }

  function pageTop(c, title, subtitle) {
    rect(c, 0, 0, 720, 390, gray);
    paperSheet(c, 24, 14, 672, 358);
    label(c, "ALPINE PASS   /   FIELD GUIDE", 48, 44, 12, teal, 700);
    label(c, subtitle, 671, 44, 12, teal, 700, sans, "right");
    line(c, 48, 54, 671, 54, "#aeb9a8");
    label(c, title, 48, 99, 38, ink, 700, serif);
  }

  function footer(c, x, y, width, page) {
    line(c, x, y, x + width, y, "#a4b39f");
    label(c, "ALPINE PASS", x, y + 17, 11, teal, 700);
    if (page !== "") label(c, page, x + width, y + 17, 12, ink, 700, sans, "right");
  }

  function fitPanorama(c, target) {
    rect(c, 0, 0, 720, 390, gray);
    paperSheet(c, 24, 14, 672, 358);
    label(c, "ALPINE PASS   /   FIELD GUIDE", 48, 43, 12, teal, 700);
    label(c, "SUMMER EDITION", 670, 43, 12, teal, 700, sans, "right");
    line(c, 48, 55, 670, 55, "#aeb9a8");
    label(c, "The lake", 48, 134, 45, ink, 700, serif);
    label(c, "from above", 48, 181, 45, ink, 700, serif);
    rect(c, 49, 199, 53, 4, "#bb694b");
    label(c, "From the timber lookout", 49, 236, 17, ink, 400, serif);
    label(c, "to the far-shore pines.", 49, 259, 17, ink, 400, serif);

    const x = 316, y = 73, w = 348, h = 243;
    c.save();
    clipRect(c, x, y, w, h);
    const photoWidth = target ? w : h * 2.3, photoHeight = photoWidth / 2.3;
    landscape(c, x + (w - photoWidth) / 2, y + (h - photoHeight) / 2, photoWidth, photoHeight);
    c.restore();
    selected(c, x, y, w, h);
    footer(c, 48, 331, 620, "COVER STUDY");
  }

  function wrap(c, content, maxWidth) {
    const result = [];
    let row = "";
    for (const word of content.split(" ")) {
      const next = row ? row + " " + word : word;
      if (row && c.measureText(next).width > maxWidth) {
        result.push(row);
        row = word;
      } else row = next;
    }
    if (row) result.push(row);
    return result;
  }

  function storyColumns(c, target) {
    pageTop(c, "Inside the pass", "ROUTE NOTES   /   02");
    const x = 50, y = 122, w = 620, h = 192, inset = 10, gutter = 20;
    const cols = target ? 2 : 1, columnWidth = (w - inset * 2 - (cols - 1) * gutter) / cols;
    const story = "Leave the lake by the wooden steps. The trail climbs gently through spruce and opens onto a shelf of pale rock. Follow the cairns across the shelf. At the fork, keep left for the lookout. The last bend turns toward the water. From the ridge, look back for the timber roof on the far bank. The upper path follows the shore to a stand of larches. Pause beside the last cairn for a clear view of the inlet, then return by the same steps.";
    selected(c, x, y, w, h);
    if (target) {
      const middle = x + inset + columnWidth;
      line(c, middle, y, middle, y + h, "#8ab3cb");
      line(c, middle + gutter, y, middle + gutter, y + h, "#8ab3cb");
    }
    c.save();
    c.font = "400 18px " + serif;
    c.fillStyle = ink;
    const lines = wrap(c, story, columnWidth);
    const rowCount = 7;
    lines.forEach((row, i) => {
      const column = Math.floor(i / rowCount);
      c.fillText(row, x + inset + column * (columnWidth + gutter), y + 25 + (i % rowCount) * 24);
    });
    c.restore();
    footer(c, 50, 331, 620, "02");
  }

  function textPort(c, x, y, outgoing, overset = false) {
    const color = overset ? "#c43535" : blue;
    rect(c, x - 5, y - 5, 10, 10, overset ? "#fff4ed" : "#fff");
    outline(c, x - 5, y - 5, 10, 10, color, 1.5);
    if (overset) {
      line(c, x - 3, y, x + 3, y, color, 1.4);
      line(c, x, y - 3, x, y + 3, color, 1.4);
    } else if (outgoing !== null) {
      path(c, "M" + (x - 2) + " " + (y - 3) + "l4 3-4 3Z", color);
    }
  }

  function threadSpread(c, target) {
    rect(c, 0, 0, 720, 390, gray);
    paperSheet(c, 28, 20, 332, 344);
    paperSheet(c, 361, 20, 331, 344);
    line(c, 360, 20, 360, 364, "#a4aba1", 1.5);
    label(c, "ALPINE PASS", 50, 48, 12, teal, 700);
    label(c, "ON THE RIDGE", 668, 48, 12, teal, 700, sans, "right");
    landscape(c, 50, 63, 282, 84);
    landscape(c, 390, 209, 278, 88);
    label(c, "North ridge", 51, 183, 29, ink, 700, serif);
    const left = [51, 197, 279, 101], right = [391, 68, 278, 118];
    outline(c, right[0], right[1], right[2], right[3], "#6595b7");
    selected(c, ...left);
    const leftLines = ["Climb from the lake to the", "old cairn. The path bends east", "across the rock. At the crest,", "the trail turns toward"];
    const rightLines = ["the open ridge. The larches", "thin as the ground rises.", "Watch for the timber lookout", "above the last switchback."];
    leftLines.forEach((s, i) => label(c, s, 62, 218 + 24 * i, 18, ink, 400, serif));
    rightLines.forEach((s, i) => label(c, s, 403, 93 + 25 * i, 18, ink, 400, serif));
    const outX = left[0] + left[2], outY = left[1] + left[3] - 12;
    const inX = right[0], inY = right[1] + 12;
    if (target) line(c, outX, outY, inX, inY, blue, 2);
    textPort(c, left[0], left[1] + 12, null);
    textPort(c, outX, outY, true);
    if (target) textPort(c, inX, inY, false);
    footer(c, 50, 325, 282, "02"); footer(c, 390, 325, 278, "03");
  }

  function parentFolios(c, target) {
    rect(c, 0, 0, 720, 390, gray);
    const parts = [
      {x: 21, role: "A-Parent · right", number: "A"},
      {x: 254, role: "Document · page 3", number: "3", name: "The lookout", sub: "Timber on the ridge"},
      {x: 487, role: "Document · page 5", number: "5", name: "Moraine lake", sub: "Water below the pass"}
    ];
    parts.forEach((p, i) => {
      const x = p.x;
      label(c, p.role, x + 2, 47, 18, ink);
      paperSheet(c, x, 65, 211, 264);
      line(c, x + 18, 91, x + 193, 91, "#aeb9a8");
      if (!i) {
        outline(c, x + 18, 107, 175, 150, "#c998b4");
        line(c, x + 18, 182, x + 193, 182, "#d4b4c6");
        line(c, x + 105, 107, x + 105, 257, "#d4b4c6");
      } else {
        label(c, p.name, x + 18, 126, 25, ink, 700, serif);
        landscape(c, x + 18, 140, 175, 85);
        label(c, p.sub, x + 18, 247, 14, teal, 400, serif);
      }
      footer(c, x + 18, 278, 175, "");
      if (!i) outline(c, x + 152, 279, 42, 30, blue);
      if (target) label(c, p.number, x + 190, 302, 24, ink, 700, serif, "right");
      else if (!i) line(c, x + 190, 283, x + 190, 303, ink, 1.2);
    });
  }

  function hiddenLine(c, value, x, y, size, weight, show, mark = "") {
    c.save();
    c.font = weight + " " + size + "px " + serif;
    const space = c.measureText(" ").width;
    for (const token of value.match(/[^ ]+| /g)) {
      if (token === " ") {
        if (show) circle(c, x + space / 2, y - size * .29, Math.max(1.65, size * .061), blue);
        x += space;
      } else {
        c.fillStyle = ink;
        c.fillText(token, x, y);
        x += c.measureText(token).width;
      }
    }
    if (show && mark) label(c, mark, x + 2, y, size * .85, blue, 400, sans);
    c.restore();
  }

  function hiddenCharacters(c, target) {
    pageTop(c, "Field notes", "PROOF   /   04");
    line(c, 52, 123, 665, 123, "#c69675", 2);
    hiddenLine(c, "At first light", 55, 170, 35, 700, target, "¶");
    hiddenLine(c, "Start  at the timber steps.", 55, 217, 26, 400, target, "¶");
    hiddenLine(c, "Follow the ridge trail to the lookout.", 55, 264, 26, 400, target, "#");
    footer(c, 50, 331, 620, "04");
  }

  function tablePortion(c, x, y, rows, firstBodyIndex) {
    const width = 277, rowH = 32;
    let bodyIndex = firstBodyIndex;
    rows.forEach((row, i) => {
      const ry = y + i * rowH;
      const fill = row.heading ? teal : (bodyIndex++ % 2 ? "#f7f2e4" : "#eee9d9");
      rect(c, x, ry, width, rowH, fill);
      label(c, row[0], x + 10, ry + 21, 16, row.heading ? "#fff5df" : ink, row.heading ? 700 : 400, row.heading ? sans : serif);
      label(c, row[1], x + width - 9, ry + 21, 15, row.heading ? "#fff5df" : ink, row.heading ? 700 : 400, row.heading ? sans : serif, "right");
      line(c, x, ry + rowH, x + width, ry + rowH, "#afbba7");
    });
  }

  function repeatHeader(c, target) {
    rect(c, 0, 0, 720, 390, gray);
    paperSheet(c, 28, 20, 332, 344); paperSheet(c, 361, 20, 331, 344);
    line(c, 360, 20, 360, 364, "#a4aba1");
    label(c, "ALPINE PASS", 50, 50, 12, teal, 700);
    label(c, "FIELD GUIDE", 667, 50, 12, teal, 700, sans, "right");
    label(c, "Trail register", 50, 93, 33, ink, 700, serif);
    label(c, "Trail register", 389, 93, 33, ink, 700, serif);
    const head = Object.assign(["Trail", "Distance"], {heading: true});
    tablePortion(c, 50, 122, [head, ["Alder loop", "2.2 km"], ["Cairn spur", "1.4 km"], ["Lookout ridge", "4.0 km"], ["Pine ascent", "3.7 km"]], 0);
    const next = [["Moraine lake", "3.1 km"], ["West traverse", "5.6 km"], ["Willow flats", "2.8 km"]];
    tablePortion(c, 389, 122, target ? [head, ...next] : next, 4);
    // The first body row already has a distinct visual style before its semantic conversion.
    if (!target) {
      outline(c, 50, 122, 277, 32, blue, 2.2);
      path(c, "M38 132l8 6-8 6Z", blue);
    }
    footer(c, 50, 325, 277, "06"); footer(c, 389, 325, 277, "07");
  }

  function preflight(c, target) {
    rect(c, 0, 0, 720, 390, "#c9ccc7");
    paperSheet(c, 26, 12, 337, 323); paperSheet(c, 364, 12, 329, 323);
    label(c, "ALPINE PASS", 47, 41, 12, teal, 700);
    landscape(c, 47, 61, 294, 101);
    label(c, "Dusk on the ridge", 47, 203, 28, ink, 700, serif);
    label(c, "The last light follows the lake.", 47, 232, 16, ink, 400, serif);
    footer(c, 47, 296, 294, "06");
    label(c, "FIELD GUIDE", 668, 41, 12, teal, 700, sans, "right");
    label(c, "Last light", 385, 79, 35, ink, 700, serif);
    landscape(c, 386, 94, 282, 90);
    const x = 386, y = 203, w = 282, h = 75;
    selected(c, x, y, w, h);
    ["At dusk, take the west trail", "from the timber steps. Follow", "the old cairns toward the"].forEach((s, i) =>
      label(c, s, x + 8, y + 22 + i * 22, 17, ink, 400, serif));
    textPort(c, x + w, y + h - 12, true, true);
    footer(c, 386, 296, 282, "07");
    rect(c, 0, 349, 720, 41, "#434844");
    circle(c, 29, 370, 6, "#ed6963");
    label(c, "1 error", 44, 376, 17, "#f9f7ed");
    if (!target) return;
    const px = 39, py = 50, pw = 319, ph = 252;
    rect(c, px + 4, py + 5, pw, ph, "#747a75");
    rect(c, px, py, pw, ph, "#3f4142");
    rect(c, px, py, pw, 36, "#323435");
    label(c, "Preflight", px + 14, py + 25, 20, "#f6f6f0");
    outline(c, px + 15, py + 52, 14, 14, "#d0d6d3");
    path(c, "M" + (px + 17) + " " + (py + 58) + "l4 4 6 -8", null, "#fff", 1.8);
    label(c, "On", px + 37, py + 65, 15, "#f5f5ee");
    label(c, "Profile", px + 81, py + 65, 15, "#f5f5ee");
    outline(c, px + 136, py + 46, 164, 25, "#818686");
    label(c, "Trail Print", px + 145, py + 64, 15, "#f5f5ee", 400);
    line(c, px + 14, py + 82, px + pw - 14, py + 82, "#646969");
    label(c, "ERROR", px + 15, py + 105, 11, "#e5e5de");
    label(c, "PAGE", px + pw - 16, py + 105, 11, "#e5e5de", 600, sans, "right");
    function disclosure(dx, dy) {
      path(c, "M" + (px + dx) + " " + (py + dy) + "h9l-4.5 6Z", "#efefea");
    }
    disclosure(17, 124); label(c, "TEXT (1)", px + 34, py + 135, 17, "#fff");
    disclosure(32, 151); label(c, "Overset text (1)", px + 50, py + 162, 17, "#fff", 400);
    rect(c, px + 14, py + 175, pw - 28, 29, "#526777");
    label(c, "Text Frame", px + 67, py + 195, 16, "#fff", 400);
    label(c, "7", px + pw - 20, py + 195, 16, "#fff", 700, sans, "right");
    circle(c, px + 20, py + 231, 5, "#ed6963");
    label(c, "1 error", px + 33, py + 236, 14, "#f7f7f0");
  }

  function bleedProof(c, target) {
    rect(c, 0, 0, 720, 390, gray);
    label(c, target ? "Alpine Pass.pdf" : "Alpine Pass.indd", 36, 41, 23, ink, 700);
    const x = 36, y = 67, mm = 2.8, bw = 156 * mm, bh = 96 * mm, bleed = 3 * mm;
    rect(c, x + 3, y + 4, bw, bh, "#a5ada8");
    landscape(c, x, y, bw, bh);
    c.save();
    clipRect(c, x, y, bw, bh);
    label(c, "FIELD EDITION", x + 24, y + 37, 12, ink, 700);
    label(c, "Alpine Pass", x + 22, y + 83, 41, ink, 700, serif);
    rect(c, x, y + bh - 39, bw, 39, "#214e4a");
    label(c, "AN ILLUSTRATED GUIDE TO THE RIDGE", x + 24, y + bh - 17, 12, "#f8e4b8", 700);
    c.restore();
    if (!target) {
      outline(c, x, y, bw, bh, "#bb3747", 2);
      outline(c, x + bleed, y + bleed, bw - 2 * bleed, bh - 2 * bleed, "#313d39", 1.25);
    }
    const rx = 500;
    label(c, target ? "PDF page boxes" : "Document setup", rx, 97, 20, ink, 700);
    line(c, rx, 110, 684, 110, "#9aa99e");
    label(c, "Trim size", rx, 143, 15, teal);
    label(c, "150 × 90 mm", rx, 169, 24, ink, 700, serif);
    label(c, target ? "PDF page size" : "Bleed on all sides", rx, 213, 15, teal);
    label(c, target ? "156 × 96 mm" : "3 mm", rx, 240, 24, ink, 700, serif);
    if (target) {
      label(c, "Printer’s marks off", rx, 296, 15, teal, 400);
    } else {
      line(c, rx, 277, rx + 23, 277, "#bb3747", 2);
      label(c, "Bleed guide", rx + 31, 282, 14, ink, 400);
      line(c, rx, 305, rx + 23, 305, "#313d39", 1.5);
      label(c, "Trim edge", rx + 31, 310, 14, ink, 400);
    }
  }

  const scenes = {
    "alpine-fit-panorama": fitPanorama,
    "alpine-story-columns": storyColumns,
    "alpine-show-threads": threadSpread,
    "alpine-parent-folio": parentFolios,
    "alpine-hidden-type": hiddenCharacters,
    "alpine-repeat-header": repeatHeader,
    "alpine-overset-check": preflight,
    "alpine-export-bleed": bleedProof
  };

  function draw(c, art, target) {
    scenes[art](c, target);
  }

  return {tasks, draw};
})();
