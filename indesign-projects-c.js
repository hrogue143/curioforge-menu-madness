"use strict";

const InDesignProjectsC = (() => {
  const tasks = [
    {
      art: "eastbound-transit", file: "Eastbound Transit.indd",
      title: "Trace the reading order of the transit guide.",
      brief: "The three text frames already share one story. With the first frame selected, reveal the connections so the copy editor can follow the story from Harbor to Mill Row to East Bank.",
      path: ["View", "Extras", "Show Text Threads"],
      hint: "Look among the view extras that show how selected frames connect.",
      why: "Show Text Threads draws guides from each linked frame’s out port to the next frame’s in port. The story keeps its existing links and reading order.",
      before: "The three linked station notes show no lines between their frames.",
      target: "Blue threads trace the existing links from Harbor to Mill Row to East Bank."
    },
    {
      art: "cut-paper", file: "Cut Paper Workshop.indd",
      title: "Move the anchored scissors into the margin.",
      brief: "The scissors are already anchored to the cutting instructions, but they cover the copy. Change their anchored position so they sit in the left margin and follow that line when the text reflows.",
      path: ["Object", "Anchored Object", "Options…"],
      hint: "Select the scissors and look in the object’s anchor settings for a custom position.",
      why: "In Anchored Object Options, select Custom. Use Page Margin for the horizontal reference and Line (Baseline) for the vertical reference, then adjust the offsets to clear the text.",
      before: "The selected scissors sit over the opening lines of step two.",
      target: "The scissors occupy the left margin beside the same line of instructions."
    },
    {
      art: "whistle-stop", editingText: true, file: "Whistle Stop.indd",
      title: "Rename the station throughout one timetable story.",
      brief: "Cedar Jetty has been renamed Bayou Quay. The insertion point is in the timetable story. Replace every whole-word occurrence of the old name in that story, including all three departures.",
      path: ["Edit", "Find/Change…"],
      hint: "Look in Edit for the text search that can replace all matches within a story.",
      why: "In the Text tab of Find/Change, enter Cedar Jetty and Bayou Quay. Set Search to Story, enable Whole Word, then choose Change All.",
      before: "Each of the three departures lists Cedar Jetty.",
      target: "All three departures list Bayou Quay with their original times."
    },
    {
      art: "ink-bloom", editingText: true, file: "Ink Bloom.indd",
      title: "Turn the selected INK lettering into paths.",
      brief: "The printer needs vector letter shapes for the short INK wordmark on this specimen. Convert the selected display lettering while keeping the smaller edition line editable as text.",
      path: ["Type", "Create Outlines"],
      hint: "Find the type command that converts the selected letterforms to vector shapes.",
      why: "Create Outlines converts the selected type to compound paths. The wordmark can then be edited by its points. The separate edition line stays live.",
      before: "INK is selected as live lettering in its own text frame.",
      target: "Path points trace the same three letterforms. The edition line stays live."
    },
    {
      art: "moon-phase", file: "Moon Phase.indd",
      title: "View the lunar plate without its editing guides.",
      brief: "The science editor wants to judge the finished page. Change the screen mode so the nonprinting guides and frame edges disappear while the phase artwork and printed colors stay visible.",
      path: ["View", "Screen Mode", "Preview"],
      hint: "The View menu offers screen modes for editing and for looking at the finished page.",
      why: "Preview screen mode hides guides, frame edges, and other nonprinting elements. It changes how you see the page without editing the printed design.",
      before: "Cyan guides, margin lines, and frame edges cross the lunar plate.",
      target: "The same colored moons and captions appear on a clean page."
    },
    {
      art: "river-run", file: "River Run.indd",
      title: "Flip the race title across its existing path.",
      brief: "RIVER RUN is already editable type on the lower arc of the race badge. It reads upside down on the outside. Flip it across that same arc so runners can read it upright inside the badge.",
      path: ["Type", "Type on a Path", "Options…"],
      hint: "The path-type options include a checkbox that reverses the side and orientation.",
      why: "With the path type selected, open its Options, enable Flip, and confirm. The characters move to the other side and face the other way while remaining editable type.",
      before: "The title follows the outside of the lower arc upside down.",
      target: "RIVER RUN reads upright along the inside of the same lower arc."
    },
    {
      art: "local-frequencies", file: "Local Frequencies.indd",
      title: "Inspect the poster’s magenta plate.",
      brief: "The press operator needs to see which parts of this CMYK radio poster use magenta ink. Open the print-separation panel, choose its Separations view, and isolate Magenta.",
      path: ["Window", "Output", "Separations Preview"],
      hint: "Look under Window for the output panel that lists the process inks.",
      why: "In Separations Preview, set View to Separations, then isolate Magenta. With Show Single Plates in Black enabled, magenta-bearing artwork appears black and areas with no magenta appear white.",
      before: "The poster shows its cyan, magenta, violet, and black artwork together.",
      target: "Only Magenta is visible. Both the magenta and violet artwork appear on its plate."
    },
    {
      art: "heritage-stamp", file: "Heritage Stamp.indd",
      title: "Cut a leaf-shaped window through the stamp.",
      brief: "A leaf and the solid stamp beneath it are both selected. Combine their closed paths so the printed paper pattern underneath shows through the leaf.",
      path: ["Object", "Paths", "Make Compound Path"],
      hint: "Look in the object’s Paths submenu for a way to make two contours behave as one.",
      why: "Make Compound Path makes the leaf an inner contour. The opening reveals the paper behind the stamp and will show whatever is underneath if the stamp moves.",
      before: "An opaque leaf sits on the solid stamp above the patterned paper.",
      target: "The printed paper pattern continues through the leaf-shaped opening."
    },
    {
      art: "flight-plan", file: "Flight Plan.indd",
      title: "Remove the inherited header and page number from page 4.",
      brief: "Page 4 needs an uninterrupted flight diagram. Find where to apply the [None] parent to page 4 alone. Pages 3 and 5 should keep their running headers and page numbers.",
      path: ["Window", "Pages"],
      alternatePaths: [["Layout", "Pages", "Apply Parent to Pages…"]],
      hint: "Look for the panel with the page thumbnails, or use the page commands in Layout.",
      why: "In the Pages panel, drag [None] onto the page 4 thumbnail. In the Apply Parent to Pages dialog, choose [None] and enter 4. Either route removes the inherited items from page 4.",
      before: "The parent’s running header and page number appear above and below the diagram.",
      target: "Page 4 contains only the diagram. Pages 3 and 5 still show their A parent in the panel."
    }
  ];

  const {rect, circle, line, path, text} = ProjectInk;
  const sans = "Arial", serif = "Georgia", mono = "monospace";
  const selectBlue = "#2473d6";

  function outline(c, x, y, w, h, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.strokeRect(x, y, w, h);
  }

  function tracked(c, value, x, y, size, color, gap = 1.5) {
    c.save();
    c.font = "bold " + size + "px " + sans;
    c.fillStyle = color;
    for (const letter of value) {
      c.fillText(letter, x, y);
      x += c.measureText(letter).width + gap;
    }
    c.restore();
  }

  function square(c, x, y, size = 6, color = selectBlue) {
    rect(c, x - size / 2, y - size / 2, size, size, "#fff");
    outline(c, x - size / 2, y - size / 2, size, size, color, 1.5);
  }

  function frame(c, x, y, w, h, handles) {
    outline(c, x, y, w, h, selectBlue, 1.3);
    if (!handles) return;
    for (const xx of [x, x + w]) {
      square(c, xx, y);
      square(c, xx, y + h);
    }
  }

  function transit(c, target) {
    const ink = "#143a44", orange = "#bf4f23", teal = "#007b74";
    rect(c, 0, 0, 720, 390, "#f5f0df");
    rect(c, 0, 0, 720, 22, ink);
    rect(c, 35, 43, 44, 48, orange);
    path(c, "M44 79 L52 79 L69 57 L61 57 Z M54 79 L59 79 L71 64 L66 64 Z", "#fff6dc");
    tracked(c, "EASTBOUND", 95, 61, 15, teal, 2.7);
    text(c, "Transit field guide", 93, 105, 43, ink, 700, serif);
    text(c, "E / 03", 681, 68, 24, ink, 700, mono, "right");
    tracked(c, "LOCAL SERVICE", 544, 94, 11, teal, 1.4);
    line(c, 38, 123, 682, 123, ink, 2);
    line(c, 61, 154, 654, 154, teal, 7);
    path(c, "M645 143 L666 154 L645 165 Z", teal);
    const stations = [
      {x: 40, label: "Harbor", body: ["Begin by the ferry", "steps on the quay.", "Follow Shore Street", "past the sail loft."]},
      {x: 266, label: "Mill Row", body: ["From the old mill,", "cross the footbridge.", "Continue beneath", "the clock tower."]},
      {x: 492, label: "East Bank", body: ["The river path ends", "at the east landing.", "Take the upper gate", "for the market."]}
    ];
    stations.forEach((s, i) => {
      circle(c, s.x + 22, 154, 11, teal);
      circle(c, s.x + 22, 154, 6, "#f5f0df");
      text(c, "0" + (i + 1), s.x + 5, 185, 12, orange, 700, mono);
      text(c, s.label, s.x + 6, 223, 27, ink, 700, serif);
      s.body.forEach((row, j) => text(c, row, s.x + 6, 249 + j * 19, 15, ink, 400, sans));
      outline(c, s.x, 194, 186, 126, i === 0 ? selectBlue : "#74a4c9", i === 0 ? 1.6 : 1);
      square(c, s.x, 207, 7);
      square(c, s.x + 186, 307, 7);
    });
    if (target) {
      for (let i = 0; i < stations.length - 1; i++) {
        const start = stations[i].x + 186, end = stations[i + 1].x;
        line(c, start + 4, 305, end - 3, 210, "#1269d5", 3);
        c.save();
        c.translate(end - 6, 219);
        c.rotate(Math.atan2(-97, end - start));
        path(c, "M2 0 L-8 -4 L-6 0 L-8 4 Z", "#1269d5");
        c.restore();
      }
    }
    line(c, 38, 344, 682, 344, ink, 1);
    tracked(c, "EASTERN SERVICE DISTRICT", 40, 366, 11, teal);
    text(c, "Route notes  /  03", 680, 366, 12, ink, 500, mono, "right");
  }

  function scissors(c, x, y) {
    c.save();
    c.translate(x, y);
    c.rotate(-0.22);
    path(c, "M0 -3 Q16 -22 48 -25 Q37 -16 4 2 Z", "#3c4d44");
    path(c, "M0 1 Q27 -3 51 8 Q31 10 3 5 Z", "#a0aaa0", "#3c4d44", 1.5);
    [[-15, -12], [-18, 11]].forEach(([cx, cy]) => {
      c.beginPath();
      c.ellipse(cx, cy, 12, 7, 0.45, 0, Math.PI * 2);
      c.strokeStyle = "#c24b34"; c.lineWidth = 5; c.stroke();
      line(c, cx + 9, cy + 2, 0, 1, "#b1442e", 5);
    });
    circle(c, 0, 1, 3.5, "#f1cf7c");
    c.restore();
  }

  function cutPaper(c, target) {
    const ink = "#263f33", soft = "#efdfbb", darkGreen = "#315840";
    rect(c, 0, 0, 720, 390, soft);
    rect(c, 0, 0, 140, 390, "#d4dcc1");
    for (let y = 15; y < 390; y += 23) {
      line(c, 19, y, 121, y, "#becbad", 0.8);
    }
    rect(c, 153, 0, 2, 390, "#a5ae92");
    tracked(c, "HANDWORK BOOK", 183, 45, 12, darkGreen, 2);
    text(c, "Cut Paper Workshop", 179, 94, 43, ink, 700, serif);
    path(c, "M180 112 Q260 104 326 111 T490 109 T679 107", null, "#bf5c42", 3);
    tracked(c, "STEP TWO", 183, 150, 13, "#a44531", 2.5);
    text(c, "Cut along the fold.", 181, 190, 30, ink, 700, serif);
    const copy = ["Keep the folded edge on your left.", "Guide the paper with your free hand.", "Turn the sheet at each shallow curve."];
    copy.forEach((v, i) => text(c, v, 184, 224 + 27 * i, 19, ink, 400));
    line(c, 182, 308, 665, 308, "#a4a486", 1);
    text(c, "Open the sheet slowly to reveal the repeat.", 184, 336, 16, darkGreen, 400, serif);
    tracked(c, "FIELD SERIES", 22, 365, 10, darkGreen, 1.4);
    const sx = target ? 70 : 263;
    scissors(c, sx, 226);
    frame(c, sx - 34, 197, 87, 50, true);
    if (target) {
      c.save();
      c.setLineDash([3, 4]);
      line(c, sx + 53, 221, 178, 221, selectBlue, 1);
      c.restore();
    }
    square(c, 178, 221, 6);
    text(c, "07", 674, 369, 14, darkGreen, 700, mono, "right");
  }

  function whistleStop(c, target) {
    const navy = "#1c304e", cream = "#fff0cf", brass = "#e5ba67", pale = "#eddbb7";
    rect(c, 0, 0, 720, 390, navy);
    outline(c, 18, 17, 684, 356, brass, 1);
    outline(c, 23, 22, 674, 346, "#866b47", 1);
    for (let i = 0; i < 4; i++) {
      line(c, 42, 47 + i * 10, 134 - i * 18, 47 + i * 10, brass, 2);
      line(c, 586 + i * 18, 47 + i * 10, 678, 47 + i * 10, brass, 2);
    }
    text(c, "Whistle Stop", 360, 87, 52, cream, 700, serif, "center");
    text(c, "THE LOWER BAY RAILWAY", 360, 111, 13, brass, 700, mono, "center");
    rect(c, 45, 135, 630, 190, cream);
    rect(c, 45, 135, 630, 32, brass);
    tracked(c, "DEPARTS", 60, 157, 11, navy);
    tracked(c, "STATION", 214, 157, 11, navy);
    tracked(c, "SERVICE", 505, 157, 11, navy);
    const name = target ? "Bayou Quay" : "Cedar Jetty";
    [["06:15", "Market local"], ["09:40", "Bay express"], ["17:05", "Harbor local"]].forEach(([time, service], i) => {
      const y = 181 + i * 51;
      if (i % 2) rect(c, 45, y - 12, 630, 50, pale);
      text(c, time, 60, y + 20, 21, navy, 600, mono);
      text(c, name, 211, y + 20, 27, navy, 700, serif);
      text(c, service, 500, y + 19, 17, navy, 500);
      line(c, 55, y + 37, 666, y + 37, "#cbb68e", 1);
    });
    text(c, "WEEKDAYS   /   PLATFORM 02", 360, 351, 12, brass, 600, mono, "center");
  }

  function inkBloom(c, target) {
    const ground = "#f9e9da", black = "#34212f", pink = "#db537b", violet = "#85618d";
    rect(c, 0, 0, 720, 390, ground);
    rect(c, 489, 0, 231, 390, pink);
    for (const [x, y, r, color] of [[594, 102, 42, ground], [672, 240, 36, violet], [522, 300, 26, ground]]) {
      c.save();
      c.translate(x, y);
      for (let petal = 0; petal < 8; petal++) {
        c.rotate(Math.PI / 4);
        c.beginPath(); c.ellipse(0, -r * 0.8, r * 0.33, r * 0.85, 0, 0, 2 * Math.PI);
        c.fillStyle = color; c.fill();
      }
      circle(c, 0, 0, r * 0.34, black);
      c.restore();
    }
    tracked(c, "BLOOM PRESS", 39, 56, 15, black, 3);
    line(c, 40, 73, 453, 73, black, 2);
    text(c, "Letterpress specimen", 40, 106, 21, violet, 400, serif);
    const glyphs = [
      [[48, 137], [132, 137], [132, 152], [108, 152], [108, 247], [132, 247], [132, 262], [48, 262], [48, 247], [73, 247], [73, 152], [48, 152]],
      [[152, 137], [180, 137], [234, 213], [234, 137], [254, 137], [254, 262], [231, 262], [172, 181], [172, 262], [152, 262]],
      [[278, 137], [309, 137], [309, 194], [367, 137], [397, 137], [340, 192], [408, 262], [367, 262], [319, 211], [309, 221], [309, 262], [278, 262]]
    ];
    glyphs.forEach(points => {
      c.beginPath();
      points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
      c.closePath(); c.fillStyle = black; c.fill();
      if (target) {
        c.lineWidth = 1.6; c.strokeStyle = "#45a4e8"; c.stroke();
        points.forEach(([x, y]) => square(c, x, y, 5));
      }
    });
    if (!target) {
      frame(c, 39, 120, 389, 158, true);
      line(c, 46, 266, 411, 266, selectBlue, 1);
    }
    line(c, 40, 302, 452, 302, black, 1);
    text(c, "Botanical edition", 40, 340, 27, black, 600, serif);
    text(c, "No. 04", 451, 339, 15, black, 600, mono, "right");
  }

  function lunarDisk(c, x, y, radius, fraction, side) {
    const dark = "#444965", light = "#f9dba2";
    circle(c, x, y, radius + 1, "#788497");
    circle(c, x, y, radius, dark);
    if (fraction === 0) return;
    if (fraction === 1) {
      circle(c, x, y, radius, light);
      return;
    }
    const boundary = Math.cos(Math.PI * fraction);
    c.beginPath();
    for (let i = 0; i <= 48; i++) {
      const a = -Math.PI / 2 + Math.PI * i / 48;
      const xx = x + side * Math.cos(a) * radius, yy = y + Math.sin(a) * radius;
      if (i === 0) c.moveTo(xx, yy);
      else c.lineTo(xx, yy);
    }
    for (let i = 48; i >= 0; i--) {
      const a = -Math.PI / 2 + Math.PI * i / 48;
      c.lineTo(x + side * boundary * Math.cos(a) * radius, y + radius * Math.sin(a));
    }
    c.closePath(); c.fillStyle = light; c.fill();
  }

  function moonPhase(c, target) {
    const sky = "#242642", cream = "#f9e4b7", muted = "#a5bbcb";
    rect(c, 0, 0, 720, 390, sky);
    for (let i = 0; i < 46; i++) {
      const x = (i * 131 + 19) % 714, y = (i * 79 + 13) % 377;
      circle(c, x, y, i % 5 === 0 ? 1.4 : 0.8, "#747c95");
    }
    tracked(c, "NIGHT SKY ALMANAC", 40, 49, 13, muted, 2.6);
    text(c, "Moon phase", 37, 109, 55, cream, 500, serif);
    text(c, "PLATE 07", 677, 50, 13, muted, 600, mono, "right");
    line(c, 40, 131, 679, 131, "#738395", 1);
    const phases = [[0, 1, "New"], [0.26, 1, "Waxing"], [0.5, 1, "First quarter"], [1, 1, "Full"], [0.5, -1, "Last quarter"]];
    phases.forEach(([f, side, name], i) => {
      const x = 90 + i * 135;
      lunarDisk(c, x, 210, 44, f, side);
      text(c, name, x, 286, 16, cream, 500, serif, "center");
    });
    line(c, 40, 312, 679, 312, "#738395", 1);
    text(c, "A northern observer’s field plate", 40, 345, 17, muted, 400, serif);
    text(c, "LUNAR CYCLE  /  29.5 DAYS", 678, 345, 11, muted, 600, mono, "right");
    if (!target) {
      outline(c, 26, 28, 668, 335, "#d887bd", 1.3);
      [39, 158, 297, 431, 564, 679].forEach(x => line(c, x, 0, x, 390, "#63bbc8", 1.1));
      [129, 263, 313].forEach(y => line(c, 0, y, 720, y, "#63bbc8", 1.1));
      outline(c, 36, 61, 335, 56, "#7a9fdb", 1.4);
      for (let i = 0; i < 5; i++) {
        const x = 90 + i * 135;
        outline(c, x - 47, 163, 94, 94, "#819ad7", 1);
        outline(c, x - 59, 264, 118, 29, "#819ad7", 1);
      }
    }
  }

  function raceTitle(c, target, cx, cy, radius) {
    const value = "RIVER RUN", tracking = 1.8, sign = target ? 1 : -1;
    c.save();
    c.font = "bold 30px " + sans;
    c.textAlign = "center";
    c.fillStyle = "#243e35";
    const widths = Array.from(value, v => c.measureText(v).width);
    const total = widths.reduce((sum, width) => sum + width, 0) + tracking * (widths.length - 1);
    let cursor = -total / 2;
    widths.forEach((width, i) => {
      const angle = sign * (cursor + width / 2) / radius;
      c.save();
      c.translate(cx + radius * Math.sin(angle), cy + radius * Math.cos(angle));
      c.rotate(-angle + (target ? 0 : Math.PI));
      c.fillText(value[i], 0, 0);
      c.restore();
      cursor += width + tracking;
    });
    c.restore();
  }

  function riverRun(c, target) {
    const rust = "#b85237", paper = "#f8e9bd", green = "#284f43";
    rect(c, 0, 0, 720, 390, rust);
    for (let x = -380; x < 760; x += 25) line(c, x, 390, x + 390, 0, "#bd6248", 1);
    rect(c, 30, 22, 660, 346, paper);
    outline(c, 44, 37, 632, 316, "#bca981", 1);
    [[49, 42], [671, 42], [49, 349], [671, 349]].forEach(([x, y]) => {
      circle(c, x, y, 6, "#cbb88f");
      circle(c, x, y, 3.5, rust);
    });
    rect(c, 80, 85, 78, 3, rust);
    tracked(c, "RACE", 79, 119, 17, green, 2);
    tracked(c, "SERIES", 79, 145, 17, green, 2);
    text(c, "005", 78, 251, 31, rust, 700, mono);
    text(c, "DISTANCE", 79, 272, 10, green, 700, mono);
    text(c, "5 KM", 79, 295, 18, green, 700, mono);
    text(c, "BEND", 636, 118, 17, green, 700, mono, "right");
    text(c, "COUNTY", 636, 143, 17, green, 700, mono, "right");
    text(c, "06.20", 637, 251, 25, rust, 700, mono, "right");
    text(c, "TRAIL MEET", 637, 277, 12, green, 700, mono, "right");
    const cx = 360, cy = 175, r = 113;
    circle(c, cx, cy, 137, "#d6d9aa");
    circle(c, cx, cy, 130, paper);
    c.strokeStyle = rust; c.lineWidth = 3;
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
    circle(c, 384, 125, 17, "#d77845");
    path(c, "M268 172 L304 140 L326 151 L347 121 L375 151 L401 136 L450 174 Z", "#839d79");
    path(c, "M269 179 L313 160 L333 169 L360 148 L380 161 L402 153 L448 179 Z", green);
    path(c, "M274 185 Q330 176 354 190 T438 188 M288 195 Q326 191 350 200 T420 199", null, "#619690", 2);
    text(c, "5K", cx, 227, 21, green, 700, mono, "center");
    raceTitle(c, target, cx, cy, r);
    text(c, "RIVERSIDE ATHLETIC CLUB", 360, 340, 12, green, 700, mono, "center");
  }

  function panel(c, x, y, w, h, heading) {
    rect(c, x + 3, y + 4, w, h, "#32363b");
    rect(c, x, y, w, h, "#47494d");
    outline(c, x, y, w, h, "#27292d", 1);
    rect(c, x + 1, y + 1, w - 2, 28, "#37393d");
    text(c, heading, x + 9, y + 19, 13, "#fff", 700);
    for (let dy = 0; dy <= 6; dy += 3) line(c, x + w - 19, y + 12 + dy, x + w - 9, y + 12 + dy, "#c7c9cd", 1.2);
  }

  function eye(c, x, y) {
    c.save();
    c.translate(x, y);
    path(c, "M-7 0 Q0 -7 7 0 Q0 7 -7 0 Z", null, "#eceef1", 1.4);
    circle(c, 0, 0, 2, "#eceef1");
    c.restore();
  }

  function frequencies(c, target) {
    const paper = "#fff", cyan = target ? paper : "#00a4d1";
    const magenta = target ? "#181818" : "#d52281", violet = target ? "#181818" : "#3d4198";
    const black = target ? paper : "#222";
    rect(c, 0, 0, 720, 390, "#75777c");
    rect(c, 24, 14, 483, 365, "#44464b");
    rect(c, 21, 11, 483, 365, paper);
    rect(c, 41, 28, 443, 25, cyan);
    text(c, "COMMUNITY BROADCAST / FM", 50, 45, 12, paper, 700, mono);
    text(c, "LOCAL", 40, 120, 73, magenta, 900);
    text(c, "FREQUENCIES", 41, 162, 45, violet, 900);
    line(c, 44, 177, 479, 177, black, 1.5);
    const radioX = 149, radioY = 257;
    for (let i = 0; i < 5; i++) {
      c.strokeStyle = i % 2 === 0 ? magenta : cyan;
      c.lineWidth = 7;
      c.beginPath();
      c.arc(radioX, radioY, 17 + 15 * i, Math.PI * 1.06, Math.PI * 1.94);
      c.stroke();
    }
    circle(c, radioX, radioY, 9, violet);
    path(c, "M149 265 L124 316 L137 316 L149 290 L162 316 L175 316 Z", violet);
    text(c, "88.1", 254, 286, 69, cyan, 800, sans);
    text(c, "FM", 419, 284, 25, magenta, 800, sans);
    tracked(c, "AFTER HOURS", 255, 313, 15, black, 2);
    rect(c, 42, 332, 440, 3, magenta);
    text(c, "WEEKDAYS  /  8 PM", 43, 354, 12, black, 700, mono);
    text(c, "BAND 01", 481, 354, 12, black, 700, mono, "right");
    if (!target) return;
    panel(c, 517, 58, 192, 236, "Separations Preview");
    text(c, "View", 526, 113, 12, "#f0f1f2", 500);
    rect(c, 560, 94, 139, 25, "#383a3e");
    outline(c, 560, 94, 139, 25, "#626469");
    text(c, "Separations", 566, 112, 12, "#fff", 500);
    path(c, "M685 104 L691 104 L688 108 Z", "#dfdfe2");
    const rows = [["CMYK", "#b7b9bd"], ["Cyan", "#00a4d1"], ["Magenta", "#d52281"], ["Yellow", "#f6ce35"], ["Black", "#171717"]];
    rows.forEach(([name, color], i) => {
      const y = 137 + i * 30;
      if (i === 2) rect(c, 520, y - 13, 185, 28, "#535c6b");
      line(c, 521, y + 15, 704, y + 15, "#62646a", 1);
      if (i === 2) eye(c, 533, y + 1);
      rect(c, 550, y - 6, 13, 13, color);
      outline(c, 550, y - 6, 13, 13, "#b6b8bc", 0.7);
      text(c, name, 573, y + 5, 14, "#f5f5f5", 500);
    });
  }

  function stampContour(x, y, w, h) {
    // The die-cut edge is part of the stamp's outer path.
    const tooth = 16, indent = 3.5;
    let contour = "M" + x + " " + y;
    for (let dx = 0; dx < w; dx += tooth) {
      contour += " l4 0 q4 " + indent + " 8 0 l4 0";
    }
    for (let dy = 0; dy < h; dy += tooth) {
      contour += " l0 4 q-" + indent + " 4 0 8 l0 4";
    }
    for (let dx = w; dx > 0; dx -= tooth) {
      contour += " l-4 0 q-4 -" + indent + " -8 0 l-4 0";
    }
    for (let dy = h; dy > 0; dy -= tooth) {
      contour += " l0 -4 q" + indent + " -4 0 -8 l0 -4";
    }
    return contour + " Z";
  }

  function heritage(c, target) {
    const ochre = "#d69c4b", brown = "#713e36", green = "#295347", paper = "#f4dba8";
    rect(c, 0, 0, 720, 390, paper);
    c.save();
    c.beginPath(); c.rect(0, 0, 420, 390); c.clip();
    for (let y = -30; y < 428; y += 32) {
      line(c, 0, y + 15, 421, y + 15, "#e4ba80", 2);
      for (let x = (y % 64 === -30 || y % 64 === 34) ? -15 : 3; x < 444; x += 35) {
        c.save(); c.translate(x, y);
        path(c, "M0 -10 L13 0 L0 10 L-13 0 Z", null, "#a7604b", 1.6);
        path(c, "M0 -5 L7 0 L0 5 L-7 0 Z", ochre);
        circle(c, 0, 0, 1.8, brown);
        c.restore();
      }
    }
    c.restore();
    rect(c, 420, 0, 300, 390, "#f7eacb");
    line(c, 421, 15, 421, 375, brown, 1);
    const outer = stampContour(51, 69, 320, 240);
    const leaf = "M198 257 Q192 226 186 215 C140 209 114 178 108 126 Q148 140 159 162 Q161 131 172 112 Q188 132 196 152 Q209 118 242 98 Q249 134 239 161 Q269 146 308 151 Q289 193 255 207 Q230 219 201 217 L207 253 Z";
    if (target) {
      const compound = new Path2D(outer + " " + leaf);
      c.fillStyle = green; c.fill(compound, "evenodd");
      path(c, leaf, null, "#65a4bf", 1.1);
    } else {
      path(c, outer, green);
      path(c, leaf, ochre, "#65a4bf", 1.1);
    }
    outline(c, 61, 80, 300, 219, "#cadaae", 1);
    text(c, "HERBARIUM", 210, 287, 16, "#eee1b9", 600, serif, "center");
    [[51, 69], [371, 69], [51, 309], [371, 309]].forEach(([x, y]) => square(c, x, y, 6));
    tracked(c, "ARCHIVE PRINTS", 449, 67, 12, brown, 2);
    line(c, 449, 84, 686, 84, brown, 2);
    text(c, "Heritage", 446, 149, 45, green, 700, serif);
    text(c, "Stamp", 446, 198, 45, green, 700, serif);
    text(c, "Leaf impression", 450, 245, 21, brown, 400, serif);
    text(c, "PLATE 11", 450, 278, 12, green, 700, mono);
    line(c, 449, 315, 686, 315, brown, 1);
    tracked(c, "REGIONAL FOLK ART", 450, 341, 10, brown, 1.3);
  }

  function flightPage(c, target) {
    const blue = "#214c6a", fine = "#7398ac", white = "#f3f1d9", gold = "#efbb68";
    rect(c, 0, 0, 720, 390, "#767b80");
    rect(c, 19, 17, 486, 358, "#424c52");
    rect(c, 16, 14, 486, 358, blue);
    c.save();
    c.beginPath(); c.rect(16, 14, 486, 358); c.clip();
    for (let x = 25; x < 503; x += 22) line(c, x, 15, x, 373, "#315b75", 0.7);
    for (let y = 26; y < 371; y += 22) line(c, 17, y, 502, y, "#315b75", 0.7);
    c.restore();
    if (!target) {
      rect(c, 16, 14, 486, 28, "#e4d9b9");
      tracked(c, "FIELD MUSEUM  /  AVIATION", 36, 33, 10, blue, 1.3);
      text(c, "COLLECTION GUIDE", 478, 33, 10, blue, 600, mono, "right");
      line(c, 36, 339, 481, 339, white, 1);
      text(c, "Field Museum • Aviation", 37, 360, 13, white, 400, serif);
      text(c, "04", 480, 360, 15, white, 700, mono, "right");
    }
    text(c, "Flight plan", 39, 96, 43, white, 500, serif);
    tracked(c, "GLIDER / TOP VIEW", 40, 118, 11, gold, 1.1);
    c.save();
    c.translate(266, 209);
    c.rotate(0.13);
    c.setLineDash([4, 5]);
    line(c, -112, 0, 112, 0, fine, 1);
    line(c, 0, -103, 0, 108, fine, 1);
    c.setLineDash([]);
    path(c, "M0 -89 C-5 -85 -9 -57 -8 -27 L-91 24 L-92 34 L-9 8 L-5 62 L-30 83 L-30 89 L0 82 L30 89 L30 83 L5 62 L9 8 L92 34 L91 24 L8 -27 C9 -57 5 -85 0 -89 Z", "#88a8ac", white, 2);
    path(c, "M0 -64 Q-7 -46 -4 -29 Q0 -23 4 -29 Q7 -46 0 -64 Z", blue, white, 1);
    path(c, "M-87 24 L-24 -4 M87 24 L24 -4 M-4 0 L0 69 L4 0", null, blue, 1.3);
    c.restore();
    path(c, "M292 141 L314 113 L355 113", null, gold, 1.2);
    text(c, "Canopy", 358, 117, 13, white, 500, sans);
    path(c, "M162 224 L127 206 L56 206", null, gold, 1.2);
    text(c, "Wing tip", 57, 198, 13, white, 500);
    path(c, "M274 287 L308 302 L375 302", null, gold, 1.2);
    text(c, "Tailplane", 379, 306, 13, white, 500);
    if (!target) return;
    panel(c, 516, 44, 192, 295, "Pages");
    function thumb(x, y, parent, selected) {
      if (selected) rect(c, x - 4, y - 4, 42, 49, "#77a6e8");
      rect(c, x, y, 34, 41, "#f3f1e8");
      outline(c, x, y, 34, 41, "#22272d", 1);
      if (parent) text(c, "A", x + 28, y + 12, 10, "#303b4a", 700, sans, "right");
    }
    thumb(529, 83, false, false);
    text(c, "[None]", 576, 110, 15, "#f5f5f5", 500);
    thumb(529, 133, false, false);
    text(c, "A-Field Notes", 576, 159, 14, "#f5f5f5", 500);
    line(c, 518, 188, 705, 188, "#23272b", 2);
    [3, 4, 5].forEach((n, i) => {
      const x = 528 + i * 60;
      thumb(x, 213, n !== 4, n === 4);
      text(c, String(n), x + 17, 277, 14, "#f5f5f5", n === 4 ? 700 : 400, sans, "center");
    });
    line(c, 518, 299, 705, 299, "#35383d");
    text(c, "5 Pages", 527, 322, 12, "#e5e7e8", 500);
  }

  const scenes = {
    "eastbound-transit": transit,
    "cut-paper": cutPaper,
    "whistle-stop": whistleStop,
    "ink-bloom": inkBloom,
    "moon-phase": moonPhase,
    "river-run": riverRun,
    "local-frequencies": frequencies,
    "heritage-stamp": heritage,
    "flight-plan": flightPage
  };

  function draw(c, art, target) {
    const scene = scenes[art];
    if (!scene) return false;
    c.save();
    scene(c, target);
    c.restore();
    return true;
  }

  return {tasks, draw};
})();
