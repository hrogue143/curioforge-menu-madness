"use strict";

const InDesignProjectsA = (() => {
  const tasks = [
    {
      art: "yearbook", file: "Senior Spotlight.indd",
      title: "Fill Jordan’s circular portrait frame.",
      brief: "The yearbook editor has selected the circular frame around Jordan’s portrait. Enlarge the placed photo until it covers the whole circle, keeping the face in proportion and the frame in place.",
      path: ["Object", "Fitting", "Fill Frame Proportionally"],
      hint: "Look under Object for the choices that fit a placed graphic to its frame. Pick the one that fills the frame.",
      why: "Fill Frame Proportionally scales the placed image uniformly until it covers the frame. InDesign crops the excess at the circular edge.",
      before: "Empty bands show above and below the portrait inside the circle.",
      target: "Jordan’s portrait reaches every edge of the same circular frame."
    },
    {
      art: "theatre", editingText: true, file: "Bravo Playbill.indd",
      title: "Give Maya a matching cast credit.",
      brief: "The insertion point is in Maya Brooks’s name paragraph. Find the panel where you can apply the playbill’s existing Cast Name style to the entire paragraph. Her role is a separate paragraph.",
      path: ["Type", "Paragraph Styles"],
      alternatePaths: [["Window", "Styles", "Paragraph Styles"]],
      hint: "Under Type, look for the panel that holds named styles for whole paragraphs.",
      why: "Paragraph Styles opens the panel. Clicking Cast Name with the insertion point in Maya’s name applies the saved formatting to that one paragraph.",
      before: "Maya’s name uses plain body text between two styled cast credits.",
      target: "Maya’s name matches her castmates’ names. Her role still uses body text."
    },
    {
      art: "market", editingText: true, file: "Makers Market.indd",
      title: "Turn the vendor list into a table.",
      brief: "The selected vendor list uses tabs between the three fields and a paragraph return after each vendor. Make an editable table so the organizer can move between individual cells.",
      path: ["Table", "Convert Text to Table…"],
      hint: "Look in Table for the command that takes separated text as its starting point.",
      why: "Convert Text to Table makes a cell for each field. Choose Tab for the column separator and Paragraph for the row separator.",
      before: "The booth, maker, and craft sit on tabbed lines of text.",
      target: "The same entries occupy cells in a three-column, five-row table."
    },
    {
      art: "concert", file: "After Hours.indd",
      title: "Give the record seal room in the article.",
      brief: "The circular record seal covers part of the story. Open the panel where you can make the text follow the seal’s curved edge with a little breathing room.",
      path: ["Window", "Text Wrap"],
      hint: "Look in Window for the panel that controls how story text flows around an object.",
      why: "Text Wrap opens the panel. With the seal selected, choose Wrap Around Object Shape and add an offset. The lines then follow the curve.",
      before: "The seal covers words at the right edge of the article.",
      target: "The lines curve around the seal and return to full width below it."
    },
    {
      art: "gallery", file: "Open Frame.indd",
      title: "Gather the gallery files for the printer.",
      brief: "The printer needs the editable InDesign layout, its linked image, and a local font licensed for sharing. Gather copies into a single handoff folder.",
      path: ["File", "Package…"],
      hint: "In File, find the print handoff command that collects a document with its dependencies.",
      why: "Package collects the InDesign document and can copy linked graphics and eligible local fonts. Choose Copy Linked Graphics and Copy Fonts. Fonts activated through Adobe Fonts are excluded.",
      before: "The layout, linked image, and local font live in separate locations.",
      target: "The handoff folder contains the editable document, its Links folder, and its Document fonts folder."
    },
    {
      art: "bayou-field-guide", file: "Bayou Field Guide.indd",
      title: "Round one corner of the field-guide plate.",
      brief: "The heron illustration is in a selected rectangular frame. Give its upper-right corner a 30 pt round. The three other corners in the printed guide should stay square.",
      path: ["Object", "Corner Options…"],
      hint: "Look in Object for the frame’s corner controls. The dialog lets you unlink the four settings.",
      why: "Corner Options lets each corner have its own effect and size. Unlink the corners, set the upper right to Rounded at 30 pt, and leave the others at None.",
      before: "The dark illustration plate has four square corners.",
      target: "The upper-right corner curves into the paper and the other corners stay square."
    },
    {
      art: "roll-call", file: "Roll Call Skate Sticker.indd",
      title: "Lay out a four-sticker print run.",
      brief: "One finished sticker is selected on the left. Add three identical copies in a straight row, with each center 36 mm to the right of the previous one. Keep the original.",
      path: ["Edit", "Step and Repeat…"],
      hint: "Find the Edit command that takes a repeat count and horizontal and vertical offsets.",
      why: "Step and Repeat counts new copies. Set Repeat Count to 3, Horizontal Offset to 36 mm, and Vertical Offset to 0 for four stickers in one row.",
      before: "A single finished sticker sits at the left of the press sheet.",
      target: "Four identical stickers sit on one baseline at even 36 mm center intervals."
    },
    {
      art: "night-swim", file: "Night Swim Meet.indd",
      title: "Turn the fish toward the meet name.",
      brief: "Only the flying-fish mascot is selected. Reverse its swimming direction about its own center so it faces the headline. Keep the team name and lane numbers readable.",
      path: ["Object", "Transform", "Flip Horizontal"],
      hint: "Look in Object’s Transform submenu for the command that swaps the mascot’s left and right sides.",
      why: "With the center reference point selected, Flip Horizontal mirrors the mascot across its vertical centerline. Only the selected artwork changes direction.",
      before: "The mascot faces right, away from the meet name.",
      target: "The mascot faces left toward the headline in the same position."
    }
  ];

  const {rect, circle, line, path, text} = ProjectInk;
  const sans = 'Arial, "Liberation Sans", sans-serif';
  const serif = 'Georgia, "Liberation Serif", serif';
  const mono = '"Courier New", "Liberation Mono", monospace';
  const tau = Math.PI * 2;

  function label(c, value, x, y, size, color, weight = 600, family = sans, align = "left") {
    text(c, value, x, y, size, color, weight, family, align);
  }

  function tracking(c, value, x, y, size, space, color) {
    c.save();
    c.font = "700 " + size + "px " + sans;
    c.fillStyle = color;
    for (const letter of value) {
      c.fillText(letter, x, y);
      x += c.measureText(letter).width + space;
    }
    c.restore();
  }

  function outline(c, x, y, w, h, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.strokeRect(x, y, w, h);
  }

  function ring(c, x, y, radius, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.arc(x, y, radius, 0, tau);
    c.stroke();
  }

  // A 260 by 180 placed illustration. Both fits use the same uncropped image and center.
  function portrait(c) {
    rect(c, 0, 0, 260, 180, "#efaa69");
    circle(c, 199, 26, 60, "#f6cb87");
    path(c, "M0 128Q40 80 100 134T260 110V180H0Z", "#d88962");
    path(c, "M0 152Q44 119 89 157T190 149T260 138V180H0Z", "#cb7759");
    for (let i = 0; i < 6; i++) {
      const x = -6 + i * 8;
      path(c, "M" + x + " 15q27 45 5 81", null, "#f7c889", 1.3);
    }
    path(c, "M40 185q6-27 30-34l38-13h40l42 15q23 7 31 32Z", "#284c50");
    path(c, "M107 143q6-7 4-25l34-1q-2 15 6 27l-17 23-26-11Z", "#a95d44");
    path(c, "M110 129q16 14 35-2l-1-9-34-4Z", "#854736");
    path(c, "M103 141l17 10 12 11 12-12 9-9 9 5-28 36-19-18-21-18Z", "#e9cb96");
    path(c, "M97 142l28 33-24-12-9-12-13 3Z M157 142l-26 34 21-10 12-14 12 3Z", "#447674");
    path(c, "M62 169l12 15m119-13-9 14 M77 153l5 23m102-22-7 23", null, "#72978b", 1.5);
    path(c, "M85 89q-11-12-6-27-6-16 7-26 1-12 14-17 7-15 24-12 15-10 26 0 17-1 23 13 12 7 10 19 12 14 5 28 2 13-9 25l-17 24-64 2Z", "#302d36");
    path(c, "M94 90q-9-9-12-2-3 11 8 19l10 3 1-10Zm67-1q8-9 13-5 6 8-7 21l-8 2Z", "#af694c");
    path(c, "M91 69q7-22 30-29 28-5 47 22l-2 29q-1 19-12 30-10 12-24 12-18-2-29-16-12-16-11-34Z", "#bd7857");
    path(c, "M133 47q22 0 32 18 1 22-4 35-4 15-19 23-13 5-20-6 2-8 0-19 5-9 9-17 5-18 2-34Z", "#cf8761");
    path(c, "M85 83q-7-15 0-30 6-20 28-25 22-10 42 1 25 8 22 34l-7 20-5 5q2-15-5-25-4-11-13-17-12 13-31 15l9-8q-12 8-23 9-10 7-10 24l-3 7Z", "#322e35");
    for (const strand of ["M85 58q3-14 18-20", "M92 47q8-14 22-14", "M101 40q13-13 24-11", "M115 41q15-16 29-10", "M130 40q14-12 25-5", "M150 41q14-4 20 8", "M160 49q13 6 13 19", "M100 57q13-3 21-10"]) {
      path(c, strand, null, "#58414a", 2);
    }
    path(c, "M98 85q8-5 17-1m21-1q10-6 19-2", null, "#4c3333", 2.5);
    path(c, "M99 92q8-6 16-1-8 5-16 1Zm38-2q9-6 17-2-8 5-17 2Z", "#f1d1ae");
    circle(c, 107, 91, 2.4, "#302d32"); circle(c, 146, 89, 2.4, "#302d32");
    path(c, "M99 92q8-6 16-1m22-1q9-6 17-2", null, "#533936", 1.4);
    path(c, "M126 90q-1 7-5 12 1 3 6 3m2-1 3-1", null, "#995b43", 1.7);
    path(c, "M112 112q8 1 15 0l15-4q-7 9-16 10-9 0-14-6Z", "#884a43");
    path(c, "M115 113q11 2 23-3", null, "#e3ae91", 1.2);
    circle(c, 167, 106, 2.4, "#f3d580");
  }

  function yearbook(c, target) {
    const ink = "#193d3e", rust = "#9c503a";
    rect(c, 0, 0, 720, 390, "#f8f1e1");
    rect(c, 0, 0, 12, 390, ink);
    tracking(c, "THE ANNUAL", 40, 35, 13, 2, ink);
    label(c, "RIDGEVIEW HIGH   /   CLASS OF 2027", 677, 35, 13, ink, 700, sans, "right");
    line(c, 40, 51, 677, 51, ink, 1.4);
    rect(c, 42, 89, 51, 5, "#bd694b");
    label(c, "Senior", 38, 165, 77, ink, "italic 500", serif);
    label(c, "Spotlight", 37, 228, 73, ink, 700, serif);
    label(c, "Jordan Reyes", 43, 280, 29, rust, 700);
    tracking(c, "YEARBOOK PHOTO EDITOR", 44, 305, 11, 1.35, ink);
    const cx = 528, cy = 191, r = 122;
    circle(c, cx, cy, r + 5, "#ead8bc");
    circle(c, cx, cy, r, "#f3e5cc");
    c.save();
    c.beginPath(); c.arc(cx, cy, r, 0, tau); c.clip();
    const scale = target ? (2 * r / 180) : (2 * r / 260);
    c.translate(cx - 130 * scale, cy - 90 * scale);
    c.scale(scale, scale);
    portrait(c);
    c.restore();
    ring(c, cx, cy, r, "#356f77", 1.3);
    for (const [x, y] of [[cx-r,cy], [cx,cy-r], [cx+r,cy], [cx,cy+r]]) {
      rect(c, x-2.5, y-2.5, 5, 5, "#faf9ed");
      outline(c, x-2.5, y-2.5, 5, 5, "#38778d");
    }
    line(c, 40, 337, 677, 337, ink, 1.4);
    label(c, "PEOPLE", 42, 363, 12, ink, 700);
    label(c, "Portraits from the senior class", 113, 363, 16, ink, "italic 500", serif);
    label(c, "44", 677, 364, 19, ink, 700, serif, "right");
  }

  function star(c, x, y, r, color) {
    c.save(); c.translate(x, y); c.scale(r, r);
    path(c, "M0-1 .2-.23 1 0 .2.22 0 1-.2.22-1 0-.2-.23Z", color);
    c.restore();
  }

  function theatre(c, target) {
    const ivory = "#fcf0d7", gold = "#e5af67", red = "#8d253c", ink = "#382633";
    rect(c, 0, 0, 720, 390, ivory);
    rect(c, 0, 0, 267, 390, "#51253a");
    path(c, "M0 0H263V32Q229 76 223 154Q211 105 204 76Q185 117 189 183Q166 142 160 108Q144 67 114 71Q47 78 0 115Z", "#9c3847");
    path(c, "M0 0H201Q155 29 109 34Q47 45 0 89Z", "#af4952");
    path(c, "M0 33Q73 22 117 0 M0 72Q69 38 130 30", null, "#cf735d", 2);
    path(c, "M237 0q-16 50-13 95M216 6q-15 33-20 68M191 20q-18 22-23 61", null, "#b95452", 2);
    for (const [x,y,r] of [[31,166,7],[205,221,10],[39,284,12],[221,319,5],[124,233,4],[216,152,4]]) star(c,x,y,r,gold);
    tracking(c, "GRAND THEATRE", 31, 124, 12, 2, ivory);
    label(c, "Bravo!", 27, 211, 67, ivory, "italic 700", serif);
    line(c, 31, 244, 190, 244, gold, 1.4);
    label(c, "An evening", 30, 277, 25, gold, "italic 500", serif);
    label(c, "on stage", 30, 305, 25, gold, "italic 500", serif);
    label(c, "PLAYBILL  /  SPRING", 31, 357, 13, ivory, 700);
    rect(c, 267, 0, 4, 390, gold);
    tracking(c, "COMPANY NOTES", 304, 41, 12, 1.7, red);
    label(c, "Meet the cast", 301, 100, 47, ink, 700, serif);
    line(c, 304, 117, 679, 117, red, 1.3);
    const cast = [["ELI CARTER", "The Conductor"], ["MAYA BROOKS", "The Stationmaster"], ["JO REED", "The Traveler"]];
    cast.forEach(([name, role], i) => {
      const base = 163 + i * 71, styled = i !== 1 || target;
      if (styled) label(c, name, 310, base, 25, red, 700);
      else label(c, "Maya Brooks", 310, base, 18, ink, 400, serif);
      label(c, role, 310, base + 22, 17, ink, "italic 500", serif);
      if (i === 1) line(c, 307, base - (styled ? 20 : 15), 307, base + 1, "#277b91", 1.5);
    });
    line(c, 304, 337, 679, 337, red, 1.1);
    label(c, "THE COMPANY", 304, 362, 12, red, 700);
    label(c, "07", 678, 362, 17, ink, 700, serif, "right");
  }

  function market(c, target) {
    const paper = "#fff6df", ink = "#224939", clay = "#a84632", pale = "#e5ebcd";
    rect(c, 0, 0, 720, 390, paper);
    rect(c, 0, 0, 217, 390, ink);
    for (let i = 0; i < 9; i++) {
      const x = 20 + i * 22;
      path(c, "M" + x + " 37q9-11 18 0", null, "#a8bf8a", 2);
    }
    tracking(c, "SATURDAY FAIR", 24, 77, 12, 1.6, "#f4c584");
    label(c, "Makers", 22, 134, 48, paper, 700, serif);
    label(c, "Market", 22, 176, 48, paper, 700, serif);
    // A two-color linocut of the market's radish emblem.
    path(c, "M108 237q-47-3-50 30-4 35 43 47l11 15 4-16q38-11 39-42 0-28-31-32Z", "#e48267");
    path(c, "M108 240q-9-18-32-28-17-12-14-24 22 0 38 15 15 13 16 32Z", "#b0c889");
    path(c, "M116 239q-2-35 17-55 17 11 9 28-8 17-20 27Z", "#c6d2a0");
    path(c, "M121 241q8-23 34-33l15 2q-9 22-39 27Z", "#97b57d");
    path(c, "M78 200q18 9 31 28m26-34q-3 13-12 28M80 260q11-13 24-12m-25 20q6-5 13-6m40 25q-7 13-16 15", null, "#f3c39b", 2.4);
    line(c, 24, 343, 190, 343, "#a8bf8a");
    label(c, "EAST YARD", 24, 366, 13, paper, 700);
    tracking(c, "MARKET ALMANAC", 243, 37, 12, 1.7, clay);
    label(c, "Vendor directory", 241, 91, 43, ink, 700, serif);
    line(c, 243, 108, 683, 108, clay, 1.4);
    const x = 244, y = 137, rowH = 36, edges = [244, 313, 493, 682];
    const rows = [
      ["BOOTH", "MAKER", "CRAFT"],
      ["01", "Juniper Press", "Letterpress"],
      ["02", "Sora Kiln", "Stoneware"],
      ["03", "Rowan Loom", "Woven linen"],
      ["04", "Finch Studio", "Woodturning"]
    ];
    if (target) {
      for (let i = 0; i <= rows.length; i++) line(c, x, y + i*rowH, 682, y + i*rowH, "#526950", 1.3);
      for (const col of edges) line(c, col, y, col, y + rows.length*rowH, "#526950", 1.3);
    }
    rows.forEach((row, i) => {
      const base = y + 24 + i * rowH;
      if (!target) {
        c.save(); c.font = (i ? "500 17px " : "700 13px ") + sans;
        rect(c, x + 7, base - 17, edges[2] + 15 + c.measureText(row[2]).width - x, 22, pale);
        c.restore();
      }
      row.forEach((field, j) => label(c, field, edges[j] + 10, base, i ? 17 : 13, i ? ink : clay, i ? 500 : 700));
    });
    line(c, 243, 343, 683, 343, clay);
    label(c, "MAKER DIRECTORY", 243, 366, 12, clay, 700);
    label(c, "04", 682, 366, 17, ink, 700, serif, "right");
  }

  const concertStory = "The band calls for a last tune. At the front table, a listener taps a glass in time with the bass. The drummer lifts a brush and lets the silence hang. A trumpet answers from the back of the room. By the second chorus, heads are nodding all the way to the door. Outside, the last streetcar has gone. Inside, the piano holds one more note.";

  function article(c, target, left, right, cy, cx, radius) {
    const words = concertStory.split(" ");
    let word = 0, baseline = 136;
    c.save(); c.font = "500 18px " + serif; c.fillStyle = "#f9e4c3";
    while (word < words.length && baseline < 343) {
      const dy = Math.max(0, Math.abs(baseline - 6 - cy) - 8);
      let edge = right;
      if (target && dy < radius) edge = Math.min(right, cx - Math.sqrt(radius*radius - dy*dy));
      let row = words[word++];
      while (word < words.length && c.measureText(row + " " + words[word]).width <= edge - left) row += " " + words[word++];
      c.fillText(row, left, baseline);
      baseline += 21;
    }
    c.restore();
  }

  function concert(c, target) {
    const navy = "#17293b", paper = "#f9e4c3", coral = "#ed936d", turquoise = "#63b1aa";
    rect(c, 0, 0, 720, 390, navy);
    tracking(c, "AFTER HOURS", 32, 35, 14, 2.1, paper);
    label(c, "NIGHT EDITION   /   VOL. 08", 687, 35, 13, paper, 600, sans, "right");
    line(c, 32, 51, 688, 51, turquoise);
    rect(c, 32, 76, 199, 251, "#286469");
    c.save(); c.beginPath(); c.rect(32, 76, 199, 251); c.clip();
    circle(c, 108, 171, 82, "#1d3547");
    for (const r of [73, 66, 56, 42, 37]) ring(c, 108, 171, r, "#456a71", 1.1);
    circle(c, 108, 171, 26, coral); circle(c, 108, 171, 5, navy);
    path(c, "M142 87q-16 27-8 45t38 21q23 3 20 24-3 20-34 28l13 24q53-20 48-55-2-36-43-42-39-4-18-35Z", "#eeb575");
    path(c, "M172 182q-3 16-30 21l-8-11-7 3 13 34 24-11Z", "#f6c980");
    path(c, "M147 96q-13 22-5 35t32 16q31 3 27 34", null, "#f6cc91", 2.5);
    path(c, "M19 291l222-70v18L19 309Z", "#438d88");
    label(c, "BLUE", 42, 282, 40, paper, 700);
    label(c, "ROOM", 42, 315, 40, paper, 700);
    c.restore();
    tracking(c, "THE LATE SET", 254, 83, 11, 1.7, coral);
    label(c, "One more chorus", 252, 112, 32, paper, "italic 700", serif);
    const cx = 643, cy = 211, radius = 49;
    article(c, target, 254, 684, cy, cx, radius + 10);
    circle(c, cx, cy, radius, coral);
    ring(c, cx, cy, radius-6, navy, 1.6);
    ring(c, cx, cy, radius-10, navy, 0.8);
    circle(c, cx, cy-14, 12, navy);
    circle(c, cx, cy-14, 5, coral);
    label(c, "LIVE", cx, cy+13, 19, navy, 800, sans, "center");
    label(c, "45 RPM", cx, cy+28, 9, navy, 700, mono, "center");
    line(c, 32, 345, 688, 345, turquoise);
    label(c, "THE BLUE ROOM", 32, 368, 12, turquoise, 700);
    label(c, "Field notes from the bandstand", 247, 368, 16, paper, "italic 500", serif);
    label(c, "08", 688, 368, 17, paper, 700, serif, "right");
  }

  function galleryPrint(c) {
    // The same linked architectural print appears on both sides of the packaging exercise.
    rect(c, 0, 0, 185, 111, "#a9bfcc");
    circle(c, 149, 24, 20, "#f3cba2");
    path(c, "M0 90 185 63V111H0Z", "#c5a788");
    path(c, "M0 0h24v96H0Zm24 0h45v11H24Z", "#8c6e74");
    path(c, "M11 0h51v72L51 80V35q-3-15-14-13-12 0-15 16v51L11 92Z", "#e5c79f");
    path(c, "M58 0h49v65l-10 7V32q-2-15-12-14-10 0-15 16v44l-12 6Z", "#d6b991");
    path(c, "M103 0h37v57l-8 4V26q-3-10-10-9-6 0-11 10v42l-8 4Z", "#e6ca9d");
    path(c, "M136 4h29v46l-6 4V25q-2-8-7-8-6 1-9 9v34l-7 3Z", "#d8ba92");
    path(c, "M0 99 174 50M1 108l174-56M48 110l132-57", null, "#916a6c", 1.6);
    path(c, "M24 39q1-14 13-17 13-2 14 15M70 36q3-17 15-18 12 0 12 16m15-4q2-13 11-13 8 0 9 11", null, "#aa827e", 2);
  }

  function folderIcon(c, x, y) {
    path(c, "M"+x+" "+(y+2)+"h8l3 3h12v14H"+x+"Z", "#d4a654", "#896323", 1.2);
    rect(c, x+1, y+7, 21, 10, "#efc778");
  }

  function fileIcon(c, x, y, kind) {
    const color = {Id:"#812e4d", Img:"#3d7183", Tt:"#546344"}[kind];
    path(c, "M"+x+" "+y+"h15l5 5v17H"+x+"Z", color);
    label(c, kind, x+9.8, y+16, kind === "Img" ? 8 : 10, "#ffffff", 700, sans, "center");
  }

  function gallery(c, target) {
    const ink = "#342e3e", purple = "#623958", paper = "#f3eddf";
    rect(c, 0, 0, 720, 390, paper);
    tracking(c, "SOUTH HALL GALLERY", 32, 36, 13, 2, purple);
    label(c, "PRINT EDITION  /  12", 688, 36, 13, ink, 700, sans, "right");
    line(c, 32, 50, 688, 50, purple, 1.3);
    rect(c, 33, 73, 251, 264, "#544456");
    rect(c, 39, 79, 239, 252, "#eee4cb");
    rect(c, 57, 116, 202, 125, "#6a5c63");
    c.save(); c.translate(62,121); c.scale(192/185,115/111); galleryPrint(c); c.restore();
    tracking(c, "EXHIBITION 12", 58, 104, 10, 1.8, purple);
    label(c, "Open Frame", 55, 280, 34, ink, 700, serif);
    label(c, "Light in the arcade", 58, 306, 18, purple, "italic 500", serif);
    tracking(c, target ? "DELIVERY FOLDER" : "WORKING FILES", 308, 90, 11, 1.6, purple);
    label(c, target ? "Printer handoff" : "Source files", 305, 128, 36, ink, 700, serif);
    line(c, 308, 143, 688, 143, "#b7a99c");
    if (target) {
      folderIcon(c, 311, 158); label(c, "Open Frame Folder", 342, 175, 19, ink, 700);
      line(c, 321, 183, 321, 291, "#b7a99c");
      for (const y of [196, 226, 279]) line(c,321,y,337,y,"#b7a99c");
      fileIcon(c, 341, 184, "Id"); label(c, "Open Frame.indd", 370, 202, 17, ink, 600);
      folderIcon(c, 341, 214); label(c, "Links", 370, 232, 17, ink, 700);
      fileIcon(c, 371, 239, "Img"); label(c, "Arcade.tif", 398, 255, 16, ink, 500);
      folderIcon(c, 341, 267); label(c, "Document fonts", 370, 285, 17, ink, 700);
      fileIcon(c, 371, 292, "Tt"); label(c, "LiberationSerif-Regular.ttf", 398, 309, 16, ink, 500);
    } else {
      [
        ["Id", "Open Frame.indd", "Design / Exhibition"],
        ["Img", "Arcade.tif", "Photography / Selects"],
        ["Tt", "LiberationSerif-Regular.ttf", "Locally installed font"]
      ].forEach(([format, name, location], i) => {
        const y = 160 + 55 * i;
        fileIcon(c, 311, y + 1, format); label(c, name, 345, y + 16, 18, ink, 600);
        label(c, location, 345, y + 36, 14, "#665969", 500);
      });
    }
    line(c, 32, 348, 688, 348, purple, 1.2);
    label(c, "EXHIBITION CATALOG", 32, 370, 12, purple, 700);
    label(c, "Production desk", 688, 370, 15, ink, "italic 500", serif, "right");
  }

  function heronPlate(c) {
    rect(c, 0, 0, 324, 249, "#295751");
    circle(c, 255, 48, 32, "#dca86a");
    path(c, "M0 113q35-29 74-12t68 2q52-35 94-15t88-2v163H0Z", "#587b64");
    path(c, "M0 142q43-15 90-2t92-7q49-20 92-9t50-4v129H0Z", "#77917e");
    path(c, "M0 164q72-25 133-8t118-6q43-8 73-2v101H0Z", "#92ada0");
    for (const [x, y, w] of [[14,181,48],[39,193,36],[209,176,47],[177,218,76],[17,220,34],[241,195,58],[111,205,24],[159,237,33]]) {
      path(c, "M"+x+" "+y+"q14-2 "+w+" 0", null, "#d2d3a8", 1.4);
    }
    for (let i=0; i<11; i++) {
      const x = 2 + i*6, top = 137 + ((i*23)%43);
      path(c, "M"+x+" 249Q"+(x+8)+" 209 "+(x-5)+" "+top+" M"+x+" 249q9-36 21-48", null, i%2 ? "#4c7055" : "#365f50", 2);
    }
    // The legs, body and bent neck are drawn separately to preserve the heron's silhouette.
    path(c, "M133 156l8 23-6 42-9 8m11-9 10 7m9-71 8 26 12 30-7 10m6-10 13 5", null, "#995e40", 3);
    path(c, "M136 156l7 23-4 31m20-52 8 25 6 18", null, "#e0b875", 1.1);
    path(c, "M77 157q34-42 70-52 24-6 47 2l9 18q-13 17-40 27-38 18-86 5Z", "#a4b8b2");
    path(c, "M82 156q37-38 80-43 15-1 25 3-18 19-49 32-28 10-56 8Z", "#668a90");
    path(c, "M83 157q35-20 69-38m-51 33q34-18 63-30m-34 21q24-12 44-23", null, "#c5cfc1", 1.6);
    path(c, "M181 124q25-6 35-21 8-13-1-27-7-13-3-18 6-12 28-10l-8-9q-30-6-41 10-10 14-1 32l5 11q4 8-6 12l-18 8Z", "#dce0cb");
    path(c, "M189 115q23-12 20-24l-5-12q-8-18 2-30 8-9 21-8", null, "#97b0a8", 2.3);
    path(c, "M208 46q10-17 28-12l10 6-3 8-21 4-12 1Z", "#e9e2c7");
    path(c, "M223 37q13-10 24 0l9 7-18-2-13 3-7-1-15 5q7-10 20-12Z", "#2c4b51");
    path(c, "M243 41l47 7-48 1Z", "#e0a75e");
    path(c, "M247 45l39 3", null, "#986d47", 1);
    circle(c, 237, 41, 2.3, "#392f2b");
    for (let i=0; i<7; i++) {
      const x = 270 + i*9;
      path(c, "M"+x+" 249q4-25-1-61M"+x+" 249q10-30 22-43", null, "#476f5a", 1.8);
    }
  }

  function bayou(c, target) {
    const paper = "#f1ebd7", green = "#284d41", rust = "#8c5738";
    rect(c, 0, 0, 720, 390, paper);
    rect(c, 0, 0, 11, 390, "#577351");
    tracking(c, "LOWLAND FIELD SERIES", 36, 35, 13, 1.8, green);
    label(c, "NATURAL HISTORY   /   PLATE 06", 681, 35, 13, green, 700, sans, "right");
    line(c, 36, 51, 682, 51, green, 1.2);
    tracking(c, "BAYOU FIELD GUIDE", 37, 91, 11, 1.6, rust);
    label(c, "Great blue", 35, 163, 46, green, 700, serif);
    label(c, "heron", 35, 214, 59, green, 700, serif);
    label(c, "Ardea herodias", 38, 253, 22, rust, "italic 500", serif);
    line(c, 38, 272, 229, 272, "#b4ad8d");
    label(c, "A patient silhouette", 38, 302, 19, green, 500, serif);
    label(c, "along a quiet shore.", 38, 325, 19, green, 500, serif);
    const x=305, y=74, w=377, h=253, radius=57;
    c.save(); c.translate(x,y);
    const frame = new Path2D();
    frame.moveTo(0,0);
    if (target) {
      frame.lineTo(w-radius,0);
      frame.quadraticCurveTo(w,0,w,radius);
    } else frame.lineTo(w,0);
    frame.lineTo(w,h); frame.lineTo(0,h); frame.closePath();
    c.save(); c.clip(frame); c.scale(w/324,h/249); heronPlate(c); c.restore();
    c.lineWidth=1.15; c.strokeStyle="#2f6968"; c.stroke(frame);
    c.restore();
    line(c, 36, 345, 682, 345, green, 1.2);
    label(c, "WADING BIRDS", 37, 368, 12, green, 700);
    label(c, "Gulf Coast wetlands", 681, 368, 16, rust, "italic 500", serif, "right");
  }

  function skateboardSticker(c, x, y) {
    c.save(); c.translate(x,y);
    const indigo="#302a48", lime="#cadd72", white="#faf4e4", bolt="#f5a076";
    circle(c,0,0,60,white); ring(c,0,0,59.3,indigo,1.2);
    circle(c,0,0,54.5,indigo); circle(c,0,0,49,lime);
    ring(c,0,0,45.5,indigo,1);
    label(c,"ROLL",0,-19,18,indigo,800,sans,"center");
    label(c,"CALL",0,34,16,indigo,800,sans,"center");
    c.save(); c.rotate(-0.28);
    circle(c,-16,9,5.5,indigo); circle(c,18,9,5.5,indigo);
    circle(c,-16,9,1.9,white); circle(c,18,9,1.9,white);
    path(c,"M-36-5q2-5 7-1l4 4h47l7-6q3-3 5 1 1 3-3 8l-7 5h-52l-7-5q-4-3-1-6Z",indigo);
    path(c,"M-32-3l7 5h48l8-6",null,bolt,2.2);
    c.restore();
    star(c,-34,12,3.4,indigo); star(c,35,-9,4,indigo);
    c.restore();
  }

  function register(c,x,y) {
    ring(c,x,y,5,"#797588",0.9);
    line(c,x-9,y,x+9,y,"#797588",0.9);
    line(c,x,y-9,x,y+9,"#797588",0.9);
  }

  function skate(c, target) {
    const indigo="#302a48", sheet="#fbf5df", lilac="#d2c5dd", lime="#d5e777";
    rect(c,0,0,720,390,indigo);
    rect(c,0,0,720,75,"#49415f");
    for (let row=0; row<3; row++) {
      for (let col=0; col<6; col++) if ((row+col)%2===0) rect(c,30+col*9,24+row*9,9,9,lime);
    }
    label(c,"ROLL CALL",99,45,30,sheet,800);
    tracking(c,"SKATE CLUB",100,62,10,1.9,lilac);
    label(c,"STICKER PRESS",687,40,17,sheet,700,mono,"right");
    label(c,"SHORT RUN   /   SHEET 01",687,59,12,lime,700,mono,"right");
    rect(c,22,95,676,245,sheet);
    for (const [x,y] of [[39,112],[681,112],[39,323],[681,323]]) register(c,x,y);
    c.save(); c.setLineDash([3,5]); line(c,51,211,669,211,"#c9bcc7",1.1); c.restore();
    label(c,"ROLL CALL PRESS",55,133,11,"#777181",700,mono);
    label(c,"01 / 01",661,133,11,"#777181",700,mono,"right");
    const count=target ? 4 : 1;
    for (let i=0; i<count; i++) skateboardSticker(c,110+166*i,211);
    label(c,"VINYL  /  MATTE",55,311,11,"#777181",700,mono);
    for (const [i,color] of [indigo,"#897d9d",lime,"#efa478"].entries()) rect(c,602+i*13,301,11,11,color);
    label(c,"PRODUCTION PROOF",27,366,12,lilac,700,mono);
    label(c,"Horizontal repeat  36 mm",692,366,13,lime,600,mono,"right");
  }

  function fish(c) {
    const pale="#91e4d6", medium="#56b8b6", dark="#203b53", coral="#f3a681";
    path(c,"M-56 3Q-89-6-122-37q10 26 32 42-14 10-26 24 28-6 56-17Z",medium);
    path(c,"M-61 4q-32-14-52-30m52 36q-26 3-43 12",null,pale,2);
    path(c,"M-20-4Q1-63 54-80 35-52 30-27l14-7-8 19-34 22Z",pale);
    path(c,"M-5-8q9-31 42-58M1-7q8-21 24-38m-15 40 17-26",null,medium,2);
    path(c,"M-68 6q43-45 116-41 37 2 69 23l8 7q-22 17-57 28-67 23-136-17Z",pale);
    path(c,"M-61 8q45 17 100 6 51-10 77-17-22 17-57 28-65 17-120-17Z",medium);
    path(c,"M-55 1q51-33 105-27",null,"#d0f1d9",2.2);
    path(c,"M52-18q-13 10-10 26m11-22q-8 8-7 17",null,dark,2);
    path(c,"M6 9q-20 28-43 31l16-24-13 3 23-15",medium,dark,1.2);
    path(c,"M-27 34 0 12M-18 28l11-10",null,pale,1.6);
    circle(c,81,-12,7.3,dark); circle(c,83,-14.5,2.3,"#eef6d8");
    path(c,"M99 0q10 1 18-4",null,dark,1.5);
    path(c,"M-25-13q30-10 54-10",null,coral,3);
  }

  function swim(c,target) {
    const night="#172b43", foam="#efeccc", aqua="#8bded0", coral="#f0a47c";
    rect(c,0,0,720,390,night);
    tracking(c,"RIVER CITY AQUATICS",32,34,12,1.8,aqua);
    label(c,"INVITATIONAL   /   05",687,35,13,foam,700,mono,"right");
    for (const y of [65,312]) {
      line(c,30,y,690,y,"#529a9d",1.2);
      for (let x=38; x<690; x+=26) {
        rect(c,x,y-3,12,6,((x-38)/26)%4===0 ? coral : "#70b8b0");
      }
    }
    tracking(c,"MEET POSTER",33,112,11,1.8,coral);
    label(c,"Night",28,183,72,foam,"italic 700",serif);
    label(c,"Swim",28,246,75,foam,"italic 700",serif);
    label(c,"FRIDAY  /  8 PM",34,282,15,aqua,700,mono);
    for (const [x,y,r] of [[361,142,2],[398,97,1.8],[628,111,2],[651,171,2.4],[363,255,2],[616,266,1.7],[471,109,1.8]]) circle(c,x,y,r,"#67969d");
    for (const [x,y,w] of [[337,250,54],[365,263,36],[615,252,51],[597,264,31]]) {
      path(c,"M"+x+" "+y+"q10-4 20 0t"+(w-20)+" 0",null,"#3b6976",1.7);
    }
    c.save(); c.translate(512,211); c.scale(target ? -1.08 : 1.08,1.08); fish(c); c.restore();
    label(c,"RIVERSIDE POOL",32,353,15,foam,700);
    label(c,"LANES",484,352,11,coral,700,mono);
    for (let i=0; i<4; i++) {
      outline(c,535+i*39,335,26,22,"#42737c");
      label(c,String(i+1),548+i*39,351,14,aqua,700,mono,"center");
    }
  }

  const artists = {
    yearbook, theatre, market, concert, gallery,
    "bayou-field-guide": bayou, "roll-call": skate, "night-swim": swim
  };
  function draw(c, art, target) {
    const artist=artists[art];
    if (!artist) return false;
    c.save();
    try { artist(c, target); } finally { c.restore(); }
    return true;
  }
  return {tasks, draw};
})();
