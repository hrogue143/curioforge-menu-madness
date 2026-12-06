"use strict";

const InDesignProjectsB = (() => {
  const tasks = [
    {
      art: "lantern-walk", file: "Lantern Walk.indd",
      title: "Lift the paper lantern off the poster.",
      brief: "Only the lantern group is selected. Give it a soft shadow down and to the right. The printer wants to be able to adjust the shadow later.",
      path: ["Object", "Effects", "Drop Shadow"],
      hint: "In the Object menu, look among the transparency effects for a shadow with distance and angle settings.",
      why: "Drop Shadow adds an editable effect to the group. Its offset, softness and opacity can be revised in the Effects panel.",
      before: "The red paper lantern sits flat against the golden poster.",
      target: "A soft offset shadow lifts the lantern from the paper. The lettering casts no shadow."
    },
    {
      art: "kitchen-garden", file: "Kitchen Garden Recipe.indd",
      title: "Set the recipe in two balanced columns.",
      brief: "The selected frame holds one recipe. Keep its outer edges in place and flow the directions into two equal columns with a 24 pt gutter. Balance the copy across them.",
      path: ["Object", "Text Frame Options"],
      hint: "Open the selected object's text frame settings. In General, set two columns, enter the gutter and turn on Balance Columns.",
      why: "Text Frame Options controls columns inside a single frame. Balance Columns distributes the story across the two columns.",
      before: "The directions run across the full width of the selected recipe frame.",
      target: "The same directions flow down the left column and then down the right, with 24 pt between them."
    },
    {
      art: "orbit-station", file: "Orbit Station.indd",
      title: "Lay out six bays inside the margins.",
      brief: "The page margins are already set. Add ruler guides for two rows and three columns, using an 18 pt gutter in both directions. Measure the grid from the margins.",
      path: ["Layout", "Create Guides"],
      hint: "In Layout, open the guide generator. Enter rows, columns and gutters, then fit the guides to Margins.",
      why: "Create Guides calculates the row and column divisions from the chosen margins and places ruler guides at the gutter edges.",
      before: "The station poster has a magenta margin outline around its artwork.",
      target: "Cyan guide pairs divide the area inside the margins into two rows and three columns."
    },
    {
      art: "tide-table", editingText: true, file: "Tide Table.indd",
      title: "Repeat the tide labels when the table continues.",
      brief: "One table flows through two threaded frames. Its first row of labels is selected, and headers are set to repeat once per frame. Make that row follow the table onto the next page.",
      path: ["Table", "Convert Rows", "To Header"],
      hint: "In the Table menu, look for the command that converts an existing row to a header.",
      why: "To Header makes the selected row a table header. InDesign repeats it at the top of the next frame as the same table flows on.",
      before: "The second page starts with North Jetty. Its tide columns have no labels above them.",
      target: "Station, High and Low repeat above North Jetty on page two. All six station entries still appear."
    },
    {
      art: "block-party", file: "Block Party.indd",
      title: "Show the type baselines on the schedule.",
      brief: "The page is in Normal view and already zoomed in. Reveal the nonprinting horizontal grid so the editor can check the schedule's line spacing without moving the type.",
      path: ["View", "Grids & Guides", "Show Baseline Grid"],
      hint: "Open the grids and guides submenu in View and choose the grid that follows text baselines.",
      why: "Show Baseline Grid displays horizontal guides at the document's baseline increment. Visibility alone leaves every text line in place.",
      before: "The printed schedule is visible without any horizontal layout guides.",
      target: "Light blue horizontal baselines run across the schedule. The words occupy the same positions."
    },
    {
      art: "seed-exchange", editingText: true, file: "Seed Exchange.indd",
      title: "Keep the planting depth together.",
      brief: "The ordinary space between “2” and “inches” is selected. Keep the number with its unit when the line wraps, using a space that can still expand in justified text.",
      path: ["Type", "Insert White Space", "Nonbreaking Space"],
      hint: "In Type, open Insert White Space. Choose the nonbreaking space whose width can vary with justification.",
      why: "Nonbreaking Space keeps the two words together and can flex during justification. The quantity and unit wrap as one group.",
      before: "The number 2 ends the first line, while “inches” begins the next.",
      target: "The second line begins “2 inches deep.” The quantity travels with its unit."
    },
    {
      art: "marquee-matinee", file: "Marquee Matinee.indd",
      title: "Give the opening pages Roman numerals.",
      brief: "The first document page is selected. Its two-page opening section already uses automatic page-number markers. Set those folios to lowercase Roman numerals. The feature section already restarts at 1.",
      path: ["Layout", "Numbering & Section Options"],
      hint: "Look in Layout for the selected section's numbering settings, then choose the i, ii, iii style.",
      why: "Numbering & Section Options sets the numbering style for this section. The markers display i and ii, and the following section uses its own Arabic numbering.",
      before: "The title page and contents are numbered 1 and 2. The first feature is numbered 1.",
      target: "The opening folios read i and ii. The first feature still reads 1."
    },
    {
      art: "press-pass", file: "Press Pass.indd",
      title: "Put the newspaper masthead in its frame.",
      brief: "The empty graphic frame on the press pass is selected. Import the supplied Beacon-Masthead.ai into that frame and keep it linked so the newspaper can update the artwork later.",
      path: ["File", "Place"],
      hint: "In File, find the import command for linked graphics. Choose the supplied Illustrator file with the empty frame selected.",
      why: "Place imports the linked Illustrator artwork into the selected empty graphic frame. The Links panel can update the masthead when its source changes.",
      before: "An X marks the empty frame beneath the news organization label.",
      target: "The Beacon masthead fills that same frame beside the camera illustration."
    }
  ];

  const {rect, circle, line, path, text} = ProjectInk;
  const sans = "Arial, sans-serif";
  const serif = "Georgia, serif";
  const mono = "monospace";

  function outline(c, x, y, w, h, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.strokeRect(x, y, w, h);
  }

  function selection(c, x, y, w, h) {
    const ink = "#3577c1";
    outline(c, x, y, w, h, ink, 1.4);
    for (const px of [x, x + w / 2, x + w]) {
      for (const py of [y, y + h]) {
        rect(c, px - 2.4, py - 2.4, 4.8, 4.8, "#ffffff");
        outline(c, px - 2.4, py - 2.4, 4.8, 4.8, ink);
      }
    }
    for (const px of [x, x + w]) {
      rect(c, px - 2.4, y + h / 2 - 2.4, 4.8, 4.8, "#ffffff");
      outline(c, px - 2.4, y + h / 2 - 2.4, 4.8, 4.8, ink);
    }
  }

  function lantern(c, target) {
    const paper = "#ffda93", wine = "#63252a";
    rect(c, 0, 0, 720, 390, paper);
    outline(c, 17, 16, 686, 358, wine, 2);
    text(c, "RIVER WARD  /  AUTUMN FESTIVAL", 42, 52, 14, wine, 700, mono);
    line(c, 42, 68, 327, 68, wine, 1.4);
    text(c, "Lantern", 38, 175, 82, wine, 700, serif);
    text(c, "Walk", 38, 255, 92, wine, 700, serif);
    text(c, "Saturday at dusk", 45, 305, 25, wine, 400, serif);
    text(c, "EAST BANK  •  PIER 04", 46, 345, 13, wine, 700, mono);

    for (const [x, y, s] of [[410,96,9],[644,78,10],[653,271,12],[412,302,7],[614,330,6]]) {
      path(c, `M${x},${y-s} Q${x+1},${y-1} ${x+s},${y} Q${x+1},${y+1} ${x},${y+s} Q${x-1},${y+1} ${x-s},${y} Q${x-1},${y-1} ${x},${y-s}Z`, "#b55d36");
    }
    const body = "M493 96 Q451 102 433 150 Q422 185 435 219 Q453 257 496 265 L567 265 Q611 257 628 218 Q641 184 630 149 Q615 108 569 96 Z";
    if (target) {
      c.save();
      const scale = Math.abs(c.getTransform().a);
      c.shadowColor = "rgba(87,31,33,.61)";
      c.shadowOffsetX = 14 * scale;
      c.shadowOffsetY = 15 * scale;
      c.shadowBlur = 13 * scale;
      path(c, body + " M502.5 88 C501.5 33 561 33 561.5 88 L556.5 88 C557 39 506 39 507.5 88 Z M495 84 H569 V98 H495 Z M494 264 H569 V276 H494 Z M530.5 275 H533.5 V292 H530.5 Z M528 294 L520 322 Q530 326 544 322 L536 294Z", wine);
      c.restore();
    }
    path(c, "M505 88 C504 36 558 36 559 88", null, wine, 5);
    path(c, body, "#d74631", wine, 3);
    path(c, "M506 98 C453 139 451 217 505 263 M520 98 C494 140 493 221 518 263 M545 98 C568 142 569 218 547 263 M557 98 C611 141 610 221 557 263", null, "#8d302c", 3);
    for (const [y, left, right] of [[128,448,617],[159,432,632],[190,430,634],[221,436,627],[246,454,610]]) {
      path(c, `M${left} ${y} Q532 ${y+19} ${right} ${y}`, null, "#f68b50", 3);
    }
    rect(c, 495, 84, 74, 14, wine);
    line(c, 499, 88, 565, 88, "#f9ae61", 2);
    rect(c, 494, 264, 75, 12, wine);
    line(c, 500, 269, 564, 269, "#f9ae61", 2);
    line(c, 532, 276, 532, 291, wine, 3);
    circle(c, 532, 292, 5, "#79322e");
    path(c, "M528 294 L520 322 Q530 326 544 322 L536 294Z", "#b74432", wine, 1.4);
    for (const x of [525,529,534,539]) line(c, 532, 296, x, 322, "#ef9854", 1);
  }

  const recipe = "Toast the walnuts in a dry pan until fragrant. Pick the tender leaves from the basil and parsley. Crush the herbs with garlic and salt. Work in the warm nuts, then pour in olive oil a little at a time. Finish with lemon and spoon over hot pasta.";
  function wrappedLines(c, value, maxWidth) {
    const lines = [];
    let current = "";
    for (const word of value.split(" ")) {
      const next = current ? current + " " + word : word;
      if (current && c.measureText(next).width > maxWidth) {
        lines.push(current);
        current = word;
      } else current = next;
    }
    if (current) lines.push(current);
    return lines;
  }

  function kitchen(c, target) {
    const paper = "#faf4df", green = "#2f4a36", sage = "#9aa983";
    rect(c, 0, 0, 720, 390, paper);
    rect(c, 0, 0, 16, 390, "#55785b");
    text(c, "FROM THE ALLOTMENT   /   RECIPE 07", 49, 40, 14, green, 700, mono);
    text(c, "Kitchen Garden", 45, 108, 60, green, 700, serif);
    line(c, 49, 128, 671, 128, green, 1.5);
    text(c, "Green herb pesto", 51, 165, 28, green, 700, serif);

    c.save();
    c.translate(606, 73);
    c.rotate(-0.48);
    path(c, "M-31 37 Q5 4 38 -44 M-6 13 Q-11 0 -17 -6 M12 -9 Q22 -12 31 -15", null, green, 3);
    for (const [x,y,r] of [[-25,27,-1.0],[-11,7,-1.0],[3,-11,-.85],[16,-25,-.7],[-15,20,.62],[0,6,.47],[14,-14,.45],[28,-30,.25]]) {
      c.save(); c.translate(x,y); c.rotate(r);
      path(c, "M0 3 C-10 -1 -12 -15 -3 -26 C7 -20 12 -7 0 3 Z", sage, green, 1.3);
      line(c, 0, 1, -3, -19, green, .9); c.restore();
    }
    c.restore();

    const x = 50, y = 181, w = 618, h = 153, inset = 9, gutter = 24;
    const innerWidth = w - inset * 2;
    const colWidth = target ? (innerWidth - gutter) / 2 : innerWidth;
    c.save();
    c.font = "400 18px " + serif;
    const lines = wrappedLines(c, recipe, colWidth);
    const leftCount = target ? Math.ceil(lines.length / 2) : lines.length;
    c.fillStyle = green;
    lines.forEach((row, index) => {
      const right = index >= leftCount;
      const rowY = right ? index - leftCount : index;
      c.fillText(row, x + inset + (right ? colWidth + gutter : 0), y + 25 + rowY * 22);
    });
    c.restore();
    if (target) {
      for (const gutterX of [x + inset + colWidth, x + inset + colWidth + gutter])
        line(c, gutterX, y, gutterX, y + h, "rgba(55,117,166,.45)", 1);
    }
    selection(c, x, y, w, h);
    text(c, "GARDEN NOTES", 50, 365, 13, green, 700, mono);
    text(c, "SERVES FOUR", 668, 365, 13, green, 700, mono, "right");
  }

  function orbit(c, target) {
    const navy = "#15263b", pale = "#f2d89e", ink = "#101e2e";
    rect(c, 0, 0, 720, 390, "#354454");
    rect(c, 26, 12, 668, 366, navy);
    const stars = [[86,83],[224,78],[317,63],[380,120],[342,174],[628,94],[606,260],[363,239],[121,277],[558,303],[648,225],[279,292],[308,128],[413,70],[92,236],[567,110],[391,297],[596,62]];
    for (const [i,[x,y]] of stars.entries()) {
      circle(c,x,y,i%3===0?2.1:1.2,i%3===0?pale:"#95b6c3");
      if (i%5===0) { line(c,x-4,y,x+4,y,pale,1); line(c,x,y-4,x,y+4,pale,1); }
    }
    text(c, "CELESTIAL SURVEY  /  FIELD PRINT 03", 90, 80, 13, "#a2d2d5", 700, mono);
    text(c, "ORBIT", 84, 160, 66, pale, 800, sans);
    text(c, "STATION", 84, 226, 66, pale, 800, sans);
    line(c, 90, 249, 324, 249, "#db9777", 2);
    text(c, "Outer ring observatory", 90, 280, 22, "#c7dddd", 400, serif);
    text(c, "DEEP SKY ARCHIVE   /   N° 09", 90, 324, 12, "#a2d2d5", 600, mono);
    c.save();
    c.translate(537,185);
    c.rotate(-.34);
    c.beginPath(); c.ellipse(0,0,120,26,0,0,Math.PI*2); c.strokeStyle = "#ecc485"; c.lineWidth = 4; c.stroke();
    circle(c,0,0,66,"#d58066");
    c.save();
    c.beginPath(); c.arc(0,0,66,0,Math.PI*2); c.clip();
    for (const y of [-49,-30,-11,9,27,48]) {
      path(c,`M-77 ${y} Q-39 ${y-12} -9 ${y+1} T81 ${y+4}`,null,y%2===0?"#b45f57":"#edb184",9);
    }
    c.restore();
    c.beginPath(); c.ellipse(0,0,120,26,0,0,Math.PI); c.strokeStyle = ink; c.lineWidth = 8; c.stroke();
    c.beginPath(); c.ellipse(0,0,120,26,0,0,Math.PI); c.strokeStyle = "#ecc485"; c.lineWidth = 3.6; c.stroke();
    c.restore();
    outline(c, 78, 47, 564, 294, "#dd65ab", 1.2);
    if (target) {
      for (const x of [254,272,448,466]) line(c,x,12,x,378,"#49e6ed",1.8);
      for (const y of [185,203]) line(c,26,y,694,y,"#49e6ed",1.8);
    }
  }

  function tide(c, target) {
    const teal = "#124d55", paper = "#faf2db", pale = "#e0e9da";
    rect(c,0,0,720,390,"#38666a");
    for (const x of [20,367]) {
      rect(c,x+3,17,332,359,"#274e52");
      rect(c,x,14,332,359,paper);
      line(c,x+17,58,x+315,58,teal,1.3);
      line(c,x+17,333,x+315,333,teal,1.3);
    }
    text(c,"HARBOR WATCH  /  ALMANAC",38,43,13,teal,700,mono);
    text(c,"HARBOR WATCH  /  ALMANAC",385,43,13,teal,700,mono);
    text(c,"Tide Table",37,109,37,teal,700,serif);
    text(c,"Outer cove",385,105,34,teal,400,serif);
    text(c,"INNER COVE",39,135,12,teal,700,mono);
    text(c,"STATION RECORDS, CONTINUED",386,135,12,teal,700,mono);
    for (const y of [86,94,102]) {
      path(c,`M258 ${y} q7 -7 14 0 t14 0 t14 0 t14 0 t14 0`,null,"#498477",1.7);
    }
    const stations = [
      ["Beacon Point","06:10","12:24"], ["Old Quay","06:31","12:48"], ["Ferry Steps","06:53","13:02"],
      ["North Jetty","07:11","13:19"], ["Mussel Bay","07:28","13:37"], ["Bell Rock","07:46","13:54"]
    ];
    function table(x, rows, header) {
      const top = 148, h = 37, width = 296;
      let rowY = top;
      if (header) {
        rect(c,x,rowY,width,h,teal);
        text(c,"Station",x+9,rowY+24,16,paper,700,sans);
        text(c,"High",x+174,rowY+24,16,paper,700,sans);
        text(c,"Low",x+239,rowY+24,16,paper,700,sans);
        rowY += h;
      }
      for (const [name, high, low] of rows) {
        rect(c,x,rowY,width,h,pale);
        text(c,name,x+9,rowY+24,16,teal,600,sans);
        text(c,high,x+174,rowY+24,15,teal,500,mono);
        text(c,low,x+239,rowY+24,15,teal,500,mono);
        line(c,x,rowY+h,x+width,rowY+h,"#97b4a3",1);
        rowY += h;
      }
      for (const dx of [163,229]) line(c,x+dx,top+(header?h:0),x+dx,rowY,"#9bb7a4",1);
      outline(c,x,top,width,rowY-top,"#5a877d",1);
    }
    table(38,stations.slice(0,3),true);
    table(385,stations.slice(3),target);
    for (const [x, folio] of [[38,"01"],[385,"02"]]) {
      text(c,"COASTAL FIELD NOTES",x,354,11,teal,700,mono);
      text(c,folio,x+295,354,14,teal,700,mono,"right");
    }
  }

  function block(c, target) {
    const peach = "#f8d2ae", coral = "#f56c4e", purple = "#352840", gold = "#ffd36c";
    rect(c,0,0,720,390,peach);
    rect(c,18,18,684,354,"#ffe1c0");
    rect(c,18,18,340,354,coral);
    rect(c,371,39,307,40,purple);
    for (let col=0; col<13; col++) {
      for (let row=0; row<2; row++) if ((col+row)%2===0) rect(c,39+col*23,304+row*23,23,23,purple);
    }
    for (const [x,y] of [[322,84],[59,272],[655,306]]) {
      path(c,`M${x-12} ${y} L${x-3} ${y-3} L${x} ${y-14} L${x+3} ${y-3} L${x+12} ${y} L${x+3} ${y+3} L${x} ${y+14} L${x-3} ${y+3}Z`,gold);
    }
    if (target) for (let y=40; y<373; y+=24) line(c,18,y,702,y,"rgba(60,143,216,.84)",1.5);
    text(c,"W. 6TH  /  NEIGHBORHOOD EDITION",38,64,14,purple,700,mono);
    text(c,"BLOCK",33,160,80,purple,900,sans);
    text(c,"PARTY",33,232,84,purple,900,sans);
    text(c,"SATURDAY  •  10–4",85,280,20,purple,700,mono);
    text(c,"STREET PROGRAM",386,65,21,"#ffe2b4",800,sans);
    text(c,"Meet us on the block",380,125,25,purple,700,serif);
    const events = [["10 AM","Sidewalk chalk"],["11 AM","Brass quartet"],["12 PM","Neighbors' lunch"],["02 PM","Porch concert"],["03 PM","Open mic"]];
    events.forEach(([time,name],i) => {
      text(c,time,384,160+i*24,15,purple,700,mono);
      text(c,name,466,160+i*24,17,purple,600,sans);
    });
    line(c,383,286,674,286,purple,1.6);
    text(c,"FOOD   /   MUSIC   /   FRIENDS",383,333,14,purple,700,mono);
  }

  function justifiedLine(c, words, x, y, width, size, color) {
    c.save();
    c.font = "700 " + size + "px " + serif;
    c.fillStyle = color;
    const widths = words.map(word => c.measureText(word).width);
    const space = (width - widths.reduce((sum,w) => sum+w,0)) / (words.length-1);
    words.forEach((word,index) => {
      c.fillText(word,x,y);
      x += widths[index]+space;
    });
    c.restore();
  }

  function seed(c, target) {
    const paper = "#f9e9bb", ink = "#44314c", plum = "#745178", pale = "#f8d974";
    rect(c,0,0,720,390,paper);
    rect(c,421,0,299,390,plum);
    line(c,408,0,408,390,ink,2);
    outline(c,434,12,273,366,"#cfa9b4",1.6);
    text(c,"THE COMMUNITY SEED LIBRARY",31,42,13,ink,700,mono);
    text(c,"Seed Exchange",29,97,46,ink,700,serif);
    line(c,33,115,388,115,ink,1.6);
    text(c,"PLANTING DEPTH",34,169,15,ink,700,mono);
    justifiedLine(c,target?["Sow","each","bean"]:["Sow","each","bean","2"],33,223,338,35,ink);
    text(c,target?"2 inches deep.":"inches deep.",33,268,35,ink,700,serif);
    line(c,33,319,388,319,ink,1.3);
    text(c,"RUNNER BEAN  /  LOT B17",34,350,14,ink,700,mono);
    path(c,"M504 313 C495 257 568 205 561 131 C560 100 581 78 611 77 M557 165 Q534 133 512 122 M556 184 Q585 173 603 147",null,pale,3);
    path(c,"M558 169 C516 167 491 132 486 101 C523 109 556 124 558 169 Z", "#bfd290",pale,2);
    path(c,"M549 155 Q519 132 496 115",null,plum,1.5);
    path(c,"M564 140 C580 126 586 98 606 93 C625 88 641 91 650 94 C622 122 601 145 564 140 Z","#92b685",pale,2);
    path(c,"M571 136 Q606 113 636 99",null,plum,1.2);
    path(c,"M534 208 C524 173 502 166 475 170 C482 194 509 213 534 208 Z","#92b685",pale,2);
    path(c,"M589 156 Q606 145 609 129",null,pale,3);
    path(c,"M608 130 C623 150 626 189 618 222 C610 258 587 278 566 280 C555 272 570 258 573 242 C579 211 574 181 589 152 Z","#a8c987",pale,2.4);
    path(c,"M606 146 Q604 217 575 270",null,plum,2);
    for (const [x,y,r] of [[602,168,6],[599,191,7],[593,214,7],[586,236,6],[578,255,5]]) {
      circle(c,x,y,r,"#dfe697");
    }
    text(c,"PHASEOLUS",571,331,16,paper,700,mono,"center");
    text(c,"COCCINEUS",571,352,16,paper,700,mono,"center");
  }

  function matinee(c, target) {
    const dark = "#222336", cream = "#f5dfae", cherry = "#a44047";
    rect(c,0,0,720,390,dark);
    text(c,"MARQUEE MATINEE",25,48,31,cream,800,sans);
    text(c,"CINEMA PROGRAM",693,44,14,cream,600,mono,"right");
    line(c,26,63,693,63,"#cd9c77",1.4);
    const pages = [
      {x:25,label:"OPENING PAGES",title:"Title page",folio:target?"i":"1"},
      {x:255,label:"OPENING PAGES",title:"Contents",folio:target?"ii":"2"},
      {x:485,label:"FEATURE SECTION",title:"Features",folio:"1"}
    ];
    pages.forEach(({x,label,title,folio},index) => {
      rect(c,x+3,87,208,259,"#090d1b");
      rect(c,x,84,208,259,cream);
      text(c,label,x+14,109,12,dark,700,mono);
      line(c,x+14,119,x+194,119,cherry,1.4);
      text(c,title,x+13,155,28,dark,700,serif);
      c.save();
      c.translate(x+14,168);
      rect(c,0,0,180,86,index===1?cherry:dark);
      c.beginPath(); c.rect(0,0,180,86); c.clip();
      if (index===0) {
        for (let dx=-100;dx<300;dx+=27) line(c,90,100,dx,-11,"#e5b572",2);
        path(c,"M59 89 L59 57 H66 V49 H74 V40 H81 V31 H98 V40 H106 V49 H114 V57 H121 V89 Z",cherry,cream,1.4);
        circle(c,90,24,5,cream);
      } else if (index===1) {
        for (const r of [24,39,54,69,84]) {
          c.beginPath(); c.arc(90,83,r,Math.PI,Math.PI*2);
          c.strokeStyle=r===24?dark:cream; c.lineWidth=r===24?7:2; c.stroke();
        }
        for (const dx of [14,28,42,138,152,166]) circle(c,dx,68,2.5,cream);
      } else {
        for (let dx=5;dx<180;dx+=14) {rect(c,dx,4,8,5,cream);rect(c,dx,77,8,5,cream);}
        for (const [j,dx] of [6,64,122].entries()) {
          rect(c,dx,16,51,54,"#d7a47c");
          circle(c,dx+14+j*4,32,6,cream);
          path(c,`M${dx} 70 L${dx+15} 50 L${dx+24} 58 L${dx+38} 39 L${dx+51} 54 V70 Z`,cherry);
        }
      }
      c.restore();
      line(c,x+14,277,x+194,277,cherry,1);
      text(c,["PROGRAM","SCREENINGS","FIRST FEATURE"][index],x+14,310,11,dark,700,mono);
      text(c,folio,x+190,323,34,dark,700,serif,"right");
    });
    text(c,"FRONT MATTER",26,370,12,cream,700,mono);
    line(c,132,366,461,366,"#b78f77",1);
    text(c,"MAIN PROGRAM",485,370,12,cream,700,mono);
  }

  function press(c, target) {
    const navy = "#15354b", blue = "#244e61", gold = "#efb75d", paper = "#f6efda";
    rect(c,0,0,720,390,"#c69d64");
    for (let dx=-400;dx<750;dx+=24) line(c,dx,390,dx+390,0,"#b78d59",1.3);
    rect(c,34,32,656,333,"rgba(63,43,38,.25)");
    rect(c,29,27,656,333,paper);
    outline(c,29,27,656,333,navy,2);
    rect(c,29,27,656,56,navy);
    text(c,"PRESS PASS",48,66,31,paper,800,sans);
    text(c,"CREDENTIAL  /  027",666,60,14,paper,700,mono,"right");
    rect(c,45,99,212,229,blue);
    outline(c,53,107,196,213,"#75939a",1);
    text(c,"PHOTO UNIT",67,129,12,"#b6c8be",700,mono);
    path(c,"M68 185 H101 L112 168 H154 L166 181 H225 V263 H68 Z",gold,paper,2);
    rect(c,72,198,149,53,navy);
    rect(c,79,174,19,9,paper);
    circle(c,151,220,36,gold); circle(c,151,220,30,navy); circle(c,151,220,23,"#789697");
    circle(c,151,220,16,navy); circle(c,145,214,5,"#d0d6b8");
    rect(c,182,187,25,9,navy);
    text(c,"FIELD DESK",67,303,12,"#cdd2b5",700,mono);
    text(c,"NEWS ORGANIZATION",285,125,15,navy,700,mono);
    const x = 286, y = 139, w = 343, h = 98;
    if (target) {
      const mast = "#163d51";
      path(c,"M334 158 L327 165 H345 Z M330 166 H343 V176 H330 Z M331 176 H342 L348 202 L325 202 Z M321 203 H352 L355 208 H317Z",mast);
      rect(c,332,168,8,5,paper);
      path(c,"M309 165 L322 168 L322 172 L309 172 Z M349 168 L363 165 L363 172 L349 172Z","#b46d39");
      path(c,"M308 211 q7 -4 14 0 t14 0 t14 0 t14 0",null,mast,2);
      text(c,"Beacon",376,195,42,mast,700,serif);
      text(c,"DAILY NEWS",380,214,12,mast,700,mono);
    } else {
      line(c,x,y,x+w,y+h,"#8ba1ae",1.2);
      line(c,x+w,y,x,y+h,"#8ba1ae",1.2);
    }
    selection(c,x,y,w,h);
    line(c,285,256,647,256,"#9aa89a",1.3);
    text(c,"PRESS OPERATIONS",285,284,19,navy,700,sans);
    text(c,"FIELD ACCESS   /   DAY EDITION",286,308,13,navy,600,mono);
    for (let dx=0;dx<100;dx+=6) rect(c,542+dx,277,dx%4===0?3:1.5,28,navy);
    text(c,"EDITORIAL SERVICES",46,346,11,navy,700,mono);
    text(c,"ISSUED BY THE CITY DESK",665,346,11,navy,700,mono,"right");
  }

  const scenes = {
    "lantern-walk": lantern,
    "kitchen-garden": kitchen,
    "orbit-station": orbit,
    "tide-table": tide,
    "block-party": block,
    "seed-exchange": seed,
    "marquee-matinee": matinee,
    "press-pass": press
  };
  function draw(c, art, target) {
    scenes[art](c, target);
  }
  return {tasks, draw};
})();
