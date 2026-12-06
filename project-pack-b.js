"use strict";

const ProjectPackB = (() => {
  const projects = [
    {
      id: "orbit-station", file: "Orbit Station",
      ai: {
        title: "Fill the gap between the two moons.",
        brief: "The two end circles are selected. Five intermediate steps are already set for this artwork. Build an editable transition in size and color between the two originals.",
        path: ["Object", "Blend", "Make"],
        hint: "Find the object operation that generates intermediate shapes from two endpoints.",
        why: "Make creates a live blend. Five specified steps add five intermediate circles between the two original circles.",
        before: "Only the small gold moon and the large violet moon occupy the orbit line.",
        target: "Five intermediate moons gradually change from small and gold to large and violet."
      },
      ps: {
        title: "Stretch the stars into diagonal trails.",
        brief: "The stars are on the active pixel layer. Give them a directional streak with an angle and distance you control. The ringed planet and the lettering are on other layers.",
        path: ["Filter", "Blur", "Motion Blur"],
        hint: "Look among the blur filters for one that takes an angle and distance.",
        why: "Motion Blur spreads pixels along the selected angle. Running it on the stars layer keeps the planet and title sharp.",
        before: "Individual stars appear as points of light behind the planet.",
        target: "The stars make diagonal trails behind the sharp planet and lettering."
      }
    },
    {
      id: "tide-table", file: "Tide Table",
      ai: {
        title: "Capitalize the cover heading.",
        brief: "Both words in the editable heading are selected. Capitalize the first letter of each word in one operation and keep the other letters lowercase.",
        path: ["Type", "Change Case", "Title Case"],
        hint: "Look in the type menu for the group that changes capitalization.",
        why: "Title Case changes the initials of the selected words. The heading stays editable as text.",
        before: "The cover heading reads “tide table” in lowercase.",
        target: "The heading reads “Tide Table.” The lettering elsewhere on the cover stays the same."
      },
      ps: {
        title: "Turn the zine cover upright.",
        brief: "The layered cover is sideways with its top edge at the left. Turn the entire document a quarter turn to the right so every layer and the canvas turn together.",
        path: ["Image", "Image Rotation", "90° Clockwise"],
        hint: "Find rotation commands for the whole image, including the canvas.",
        why: "Image Rotation turns the document and all of its layers clockwise. Its width and height exchange places.",
        before: "The whole cover is sideways on a landscape canvas, with its top toward the left.",
        target: "The same cover reads upright on a portrait canvas."
      }
    },
    {
      id: "block-party", file: "Block Party",
      ai: {
        title: "Soften the city blocks on the map.",
        brief: "The colored block shapes are selected. Give their corners an editable radius as a live appearance effect. Keep the street layout and the original path points.",
        path: ["Effect", "Stylize", "Round Corners"],
        hint: "Look in the first Stylize group under Illustrator Effects.",
        why: "Round Corners rounds the selected objects’ appearance. Its radius remains editable in the Appearance panel.",
        before: "Sharp corners meet at the edges of the colored city blocks.",
        target: "The blocks have rounded corners along the same street layout."
      },
      ps: {
        title: "Make the map a square-tile print.",
        brief: "The colored map is on its own pixel layer. Turn it into a grid of equal square color cells with a cell size you can set. The stage marker and event type should stay crisp.",
        path: ["Filter", "Pixelate", "Mosaic"],
        hint: "Among the pixelation filters, find the one with a Cell Size setting.",
        why: "Mosaic groups neighboring pixels into equal square cells. The filter affects the active map layer.",
        before: "The map shows clean diagonal streets and small angular buildings.",
        target: "The same streets and blocks appear as square color tiles beneath the sharp stage marker."
      }
    },
    {
      id: "seed-exchange", file: "Seed Exchange",
      ai: {
        title: "Prepare the bean illustration for grayscale printing.",
        brief: "Only the botanical illustration is selected. Replace its green and ochre vector colors with gray values while keeping light, middle, and dark tones. Leave the packet lettering and border in color.",
        path: ["Edit", "Edit Colors", "Convert to Grayscale"],
        hint: "Look for a color conversion that applies to the selected vector artwork.",
        why: "Convert to Grayscale changes the selected objects’ colors to their grayscale equivalents. The other packet artwork keeps its color.",
        before: "The climbing bean illustration has green leaves, golden blossoms, and dark stems.",
        target: "The bean illustration uses a range of gray tones inside the original colored packet."
      },
      ps: {
        title: "Separate the bean print into black and white.",
        brief: "Work directly on the isolated botanical pixel layer. Set a brightness cutoff so lighter pixels become white and darker pixels become black. The colored packet design is on separate layers.",
        path: ["Image", "Adjustments", "Threshold"],
        hint: "Find the direct image adjustment that separates pixels at one luminance cutoff.",
        why: "Threshold converts the active pixel layer to black and white at the chosen level. It leaves the packet’s other layers alone.",
        before: "The scanned bean illustration contains green, ochre, and several values of each.",
        target: "The print contains only black ink and white inside the original colored packet."
      }
    },
    {
      id: "marquee-matinee", file: "Marquee Matinee",
      ai: {
        title: "Divide the filmstrip into four frames.",
        brief: "One long rectangle is selected inside the filmstrip. Replace it with one row of four equal, independent rectangular paths, with an even gutter between neighboring frames.",
        path: ["Object", "Path", "Split Into Grid"],
        hint: "Look for the path operation with row, column, and gutter controls.",
        why: "Split Into Grid can divide the selected rectangle into one row and four columns. A column gutter creates the spaces between frames.",
        before: "The filmstrip contains one uninterrupted gold rectangle.",
        target: "Four equal gold frames are separated by three matching dark gutters."
      },
      ps: {
        title: "Remove the empty margin around the ticket.",
        brief: "The ticket is surrounded by transparent pixels. Have Photoshop automatically remove transparent space from all four edges, keeping every printed ticket pixel at its existing size.",
        path: ["Image", "Trim"],
        hint: "Look for the image command that can use transparent edge pixels as its boundary.",
        why: "Trim with Transparent Pixels and all four sides selected brings the document edges up to the printed ticket.",
        before: "A wide transparent checkerboard surrounds the ticket on all four sides.",
        target: "The canvas ends at the edges of the same-size ticket."
      }
    }
  ];

  const sans = '"Segoe UI", Arial, sans-serif';
  const serif = 'Georgia, "Times New Roman", serif';
  const mono = '"Courier New", monospace';

  const {rect, circle, line, path} = ProjectInk;
  function text(c, value, x, y, size, color, weight = 600, family = sans, align = "left") {
    const style = typeof weight === "number" ? (weight >= 600 ? "bold" : "normal") : "italic";
    c.font = style + " " + size + "px " + family;
    c.textAlign = align;
    c.textBaseline = "alphabetic";
    c.fillStyle = color;
    c.fillText(value, x, y);
  }
  function outline(c, x, y, w, h, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.strokeRect(x, y, w, h);
  }
  function anchor(c, x, y) {
    rect(c, x - 2.5, y - 2.5, 5, 5, "#fff");
    outline(c, x - 2.5, y - 2.5, 5, 5, "#436aca", 1);
  }
  function ellipse(c, x, y, rx, ry, rotation, color, width = 1) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function orbitStars(c, trails) {
    // A fixed star field gives each before/target pair identical source positions.
    let state = 53029;
    const random = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
    for (let i = 0; i < 128; i++) {
      const x = 18 + random() * 684, y = 51 + random() * 278;
      const radius = (i % 9 ? .9 : 2) + random() * .75;
      if (!trails) circle(c, x, y, radius, i % 4 ? "#a9bed7" : "#f7e4ad");
      else {
        const dx = 8 + radius * 2, dy = dx * .55;
        const g = c.createLinearGradient(x - dx, y + dy, x + dx, y - dy);
        g.addColorStop(0, "rgba(191,213,246,0)");
        g.addColorStop(.42, "rgba(191,213,246,.64)");
        g.addColorStop(.62, "rgba(225,227,219,.67)");
        g.addColorStop(1, "rgba(225,227,219,0)");
        line(c, x - dx, y + dy, x + dx, y - dy, g, radius * 1.3);
      }
    }
  }
  function orbit(c, edition, target) {
    const sky = c.createLinearGradient(0, 0, 700, 365);
    sky.addColorStop(0, "#152333"); sky.addColorStop(.6, "#1d2647"); sky.addColorStop(1, "#35324b");
    rect(c, 0, 0, 720, 390, sky);
    orbitStars(c, edition === "ps" && target);
    text(c, "EASTBANK PLANETARIUM", 38, 38, 16, "#d6ece4", 700, mono);
    text(c, "DOME SERIES   /   04", 683, 38, 15, "#d6ece4", 600, mono, "right");
    line(c, 37, 48, 682, 48, "#718992");
    text(c, "Orbit", 34, 134, 83, "#f6eedf", 700, serif);
    text(c, "Station", 38, 196, 71, "#f6eedf", 500, serif);
    text(c, "An evening under the dome", 40, 221, 18, "#b6d6dc", 500);

    if (edition === "ai") {
      ellipse(c, 551, 134, 96, 55, -.45, "#53687b", 1);
      ellipse(c, 551, 134, 68, 36, -.45, "#53687b", 1);
      circle(c, 551, 134, 12, "#c9b4de");
      circle(c, 600, 91, 5, "#e0a977");
      line(c, 64, 284, 654, 284, "#69788a");
      const colors = ["#ffd36c","#f2bc83","#e5a697","#d991ac","#cc7fc0","#bf72cf","#ae6cdd"];
      for (const i of target ? [0,1,2,3,4,5,6] : [0,6]) {
        const x = 75 + i * 94, radius = 13 + i * 3.7;
        circle(c, x, 284, radius, colors[i]);
        if (i === 0 || i === 6) for (const [dx, dy] of [[-1,0],[0,-1],[1,0],[0,1]]) anchor(c, x + radius * dx, 284 + radius * dy);
      }
    } else {
      c.save();
      c.translate(523, 188);
      c.rotate(-.34);
      ellipse(c, 0, 0, 133, 28, 0, "#b1a2ca", 3);
      c.beginPath(); c.arc(0, 0, 78, 0, Math.PI * 2); c.clip();
      const planet = c.createLinearGradient(-40, -75, 33, 79);
      planet.addColorStop(0, "#f9c588"); planet.addColorStop(.53, "#deb0b0"); planet.addColorStop(1, "#986895");
      rect(c, -80, -80, 160, 160, planet);
      path(c, "M-95 -26Q-18 -8 89 -24M-95 -18Q-12 1 90 -15M-92 27Q-1 49 95 29", null, "#f4c6ac", 5);
      path(c, "M-90 47Q-6 68 88 52", null, "#ac7796", 8);
      c.restore();
      c.save(); c.translate(523,188); c.rotate(-.34);
      c.beginPath(); c.ellipse(0,0,133,28,0,0,Math.PI); c.strokeStyle="#efcfac"; c.lineWidth=6; c.stroke();
      c.restore();
    }

    rect(c, 0, 340, 720, 50, "#19262f");
    line(c, 36, 340, 684, 340, "#82939e");
    text(c, "NIGHT SKY PROGRAM", 39, 371, 15, "#c9dbdc", 700, mono);
    text(c, "DOORS  7:30 PM", 682, 371, 15, "#f1cf9d", 600, mono, "right");
  }

  function waves(c, w, start, h) {
    const layers = [
      {color:"#8ec4be", dip:.18, lift:.12, land:0},
      {color:"#4a9cad", dip:.34, lift:.04, land:.15},
      {color:"#247388", dip:.4, lift:.10, land:.31},
      {color:"#12485e", dip:.39, lift:.17, land:.48},
      {color:"#112f47", dip:.32, lift:.15, land:.65}
    ];
    for (const v of layers) {
      const y = start + h * v.land;
      c.beginPath(); c.moveTo(0, y + h * v.dip);
      c.bezierCurveTo(w*.21, y + h * .04, w*.30, y - h*v.lift, w*.53, y+h*.10);
      c.bezierCurveTo(w*.77, y+h*.39, w*.88, y-h*.18, w, y-h*.05);
      c.lineTo(w, start+h+3); c.lineTo(0, start+h+3); c.closePath();
      c.fillStyle=v.color; c.fill();
    }
  }
  function tidePortrait(c) {
    rect(c, 0, 0, 274, 348, "#f2eacb");
    text(c,"COASTAL FIELD NOTES",18,27,12,"#1b4954",700,mono);
    line(c,19,36,254,36,"#548b8c");
    circle(c, 216, 126, 37, "#de7b53");
    text(c,"Tide",17,95,51,"#163d49",700,serif);
    text(c,"Table",17,142,51,"#163d49",700,serif);
    text(c,"notes from the estuary",20,166,14,"#214e56",500);
    waves(c, 274, 183, 121);
    rect(c,0,303,274,45,"#112f47");
    text(c,"COASTAL SERIES",17,331,12,"#d9e7d8",600,mono);
    text(c,"06",253,331,15,"#f4c68a",700,mono,"right");
  }
  function tide(c, edition, target) {
    if (edition === "ps") {
      rect(c, 0, 0, 720, 390, "#394549");
      c.save(); c.translate(360,195);
      if (!target) c.rotate(-Math.PI/2);
      c.translate(-137,-174);
      tidePortrait(c); c.restore();
      return;
    }
    rect(c,0,0,720,390,"#f2eacb");
    text(c,"COASTAL FIELD NOTES",33,32,15,"#305e63",700,mono);
    text(c,"ESTUARY EDITION   /   06",684,32,15,"#305e63",600,mono,"right");
    line(c,33,43,685,43,"#66918b");
    circle(c,584,130,55,"#de815b");
    text(c,target ? "Tide Table" : "tide table",31,138,79,"#143d4a",650,serif);
    text(c,"notes from the estuary",38,172,22,"#325d62",450);
    waves(c,720,191,158);
    rect(c,0,347,720,43,"#112f47");
    text(c,"A COASTAL ALMANAC",36,374,15,"#c4dfd8",650,mono);
    text(c,"FIELD SERIES",684,374,14,"#ded9b9",600,mono,"right");
  }

  // The pixel map and vector map share these exact regions, roads, and building footprints.
  const cityRegions = [
    ["#dc7155", [[0,0],[76,0],[69,54],[0,69]]],
    ["#e9b456", [[88,0],[158,0],[159,44],[81,52]]],
    ["#80aba4", [[169,0],[246,0],[240,55],[171,45]]],
    ["#a99dca", [[257,0],[345,0],[345,77],[323,74],[253,56]]],
    ["#81aba0", [[0,81],[66,66],[57,129],[0,141]]],
    ["#afa4c9", [[78,65],[158,56],[159,116],[69,128]]],
    ["#dc7155", [[172,58],[237,70],[234,128],[173,117]]],
    ["#e8b053", [[251,71],[345,92],[345,149],[248,131]]],
    ["#d5a1a8", [[0,154],[56,142],[47,223],[0,223]]],
    ["#e8b053", [[69,142],[160,130],[161,223],[60,223]]],
    ["#86ab99", [[173,131],[233,142],[231,223],[174,223]]],
    ["#b2a5cf", [[248,145],[345,163],[345,223],[244,223]]]
  ];
  const buildings = [
    ["#ab4f40",[[13,14],[50,14],[47,27],[13,31]]],
    ["#f2cd94",[[109,11],[139,10],[139,28],[108,31]]],
    ["#547e7c",[[187,11],[222,12],[219,29],[188,25]]],
    ["#796c9e",[[274,17],[326,19],[326,43],[268,32]]],
    ["#587e71",[[13,94],[43,87],[39,111],[11,118]]],
    ["#8c81ae",[[95,78],[136,72],[137,93],[92,101]]],
    ["#a95245",[[185,76],[218,83],[217,106],[186,101]]],
    ["#f6cf8c",[[269,92],[326,104],[326,123],[269,114]]],
    ["#ae7888",[[10,173],[33,167],[30,199],[12,199]]],
    ["#f3cf87",[[87,159],[137,151],[140,176],[83,184]]],
    ["#527b6e",[[185,151],[216,158],[214,192],[183,191]]],
    ["#81759f",[[268,169],[327,178],[327,202],[267,194]]]
  ];
  function polygon(c, points, color, radius = 0) {
    c.beginPath();
    if (!radius) {
      c.moveTo(...points[0]);
      for (let i=1;i<points.length;i++) c.lineTo(...points[i]);
    } else {
      for (let i=0;i<points.length;i++) {
        const a=points[(i+points.length-1)%points.length], b=points[i], d=points[(i+1)%points.length];
        const al=Math.hypot(a[0]-b[0],a[1]-b[1]), dl=Math.hypot(d[0]-b[0],d[1]-b[1]);
        const offset=Math.min(radius,al*.43,dl*.43);
        const x=b[0]+(a[0]-b[0])*offset/al, y=b[1]+(a[1]-b[1])*offset/al;
        if (!i) c.moveTo(x,y); else c.lineTo(x,y);
        c.quadraticCurveTo(b[0],b[1],b[0]+(d[0]-b[0])*offset/dl,b[1]+(d[1]-b[1])*offset/dl);
      }
    }
    c.closePath(); c.fillStyle=color; c.fill();
  }
  const streetColor = "#f3e8cd";
  const mapWidth = 345, mapHeight = 223, tileSize = 14;
  let cityTiles;
  function colorAt(x,y) {
    function contains(points) {
      let inside=false;
      for(let i=0, j=points.length-1; i<points.length; j=i++) {
        const [xi,yi]=points[i], [xj,yj]=points[j];
        if ((yi>y)!==(yj>y) && x < (xj-xi)*(y-yi)/(yj-yi)+xi) inside=!inside;
      }
      return inside;
    }
    for (const [color,points] of buildings) if(contains(points)) return color;
    for (const [color,points] of cityRegions) if(contains(points)) return color;
    return streetColor;
  }
  function makeMosaic() {
    const tiles=[], colors=new Map();
    for (let y=0;y<mapHeight;y+=tileSize) for (let x=0;x<mapWidth;x+=tileSize) {
      const w=Math.min(tileSize,mapWidth-x), h=Math.min(tileSize,mapHeight-y), rgb=[0,0,0];
      for (let iy=0;iy<5;iy++) for (let ix=0;ix<5;ix++) {
        const hex=colorAt(x+(ix+.5)*w/5,y+(iy+.5)*h/5);
        if (!colors.has(hex)) colors.set(hex,[1,3,5].map(start=>parseInt(hex.slice(start,start+2),16)));
        const sample=colors.get(hex);
        for(let ch=0;ch<3;ch++) rgb[ch]+=sample[ch];
      }
      tiles.push([x,y,w,h,"rgb("+rgb.map(channel=>Math.round(channel/25)).join(",")+")"]);
    }
    return tiles;
  }
  function blockParty(c, edition, target) {
    rect(c,0,0,720,390,"#f5ebcf");
    rect(c,0,0,720,52,"#ce5943");
    text(c,"NEIGHBORHOOD ARTS COUNCIL",30,33,16,"#fff5da",700,mono);
    text(c,"SATURDAY  /  3–8",689,33,16,"#fff5da",700,mono,"right");
    text(c,"Block",25,149,78,"#212f35",760);
    text(c,"Party",25,220,78,"#212f35",760);
    text(c,"MUSIC + MAKERS",30,258,19,"#b24d36",720,mono);
    line(c,31,273,245,273,"#22353a",2);
    text(c,"Meet at the stage",30,304,21,"#253b3c",550,serif);

    c.save();
    c.translate(297,80); c.scale(1.12,1.06);
    rect(c,0,0,mapWidth,mapHeight,streetColor);
    if (edition === "ps" && target) {
      if (!cityTiles) cityTiles=makeMosaic();
      for (const [x,y,w,h,color] of cityTiles) rect(c,x,y,w+.05,h+.05,color);
    } else {
      for (const [color,points] of cityRegions) polygon(c,points,color,edition==="ai"&&target ? 17:0);
      for (const [color,points] of buildings) polygon(c,points,color);
    }
    outline(c,0,0,mapWidth,mapHeight,"#28383b",2);
    path(c,"M195 141C195 129 205 121 215 121C226 121 235 129 235 141C235 153 220 165 215 170C209 164 195 153 195 141Z","#263d42");
    path(c,"M215 130L218 137L226 138L220 143L222 151L215 147L208 151L210 143L204 138L212 137Z","#fff2d9");
    c.restore();
    rect(c,0,346,720,44,"#263d42");
    text(c,"FESTIVAL MAP",30,374,15,"#f7eed3",700,mono);
    text(c,"RIVER DISTRICT",688,374,15,"#f7eed3",600,mono,"right");
  }

  const seedColors = {
    paper:"#efe2ae", soft:"#a4b17b", shade:"#719064", leaf:"#62845b", vein:"#3a6241",
    deep:"#375640", stalk:"#496e45", pod:"#c6aa61", gold:"#d7a74a", petal:"#edd28b"
  };
  function seedInk(key, process) {
    const color=seedColors[key];
    if (!process) return color;
    const [r,g,b]=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
    const tonal=Math.round(.299*r+.587*g+.114*b);
    return "rgb("+tonal+","+tonal+","+tonal+")";
  }
  function beanLeaf(c, x, y, rotation, scale, light, ink) {
    c.save(); c.translate(x,y); c.rotate(rotation); c.scale(scale,scale);
    path(c,"M0 0C5 -22 30 -32 65 -21C61 3 29 22 0 0Z",ink(light?"soft":"leaf"),ink("deep"),1.7);
    path(c,"M0 0Q28 -7 62 -20M13 -3L20 -18M24 -7L35 -22M33 -10L47 -22M14 -3L29 6M26 -7L42 -1M40 -12L51 -10",null,ink("vein"),1.1);
    c.restore();
  }
  function beanFlower(c,x,y,scale,ink) {
    c.save(); c.translate(x,y); c.scale(scale,scale);
    path(c,"M0 2C-7 -2 -14 -7 -12 -14C-9 -21 -1 -18 3 -12C6 -21 14 -20 15 -14C17 -7 9 -2 4 2Z",ink("petal"),ink("stalk"),1.5);
    path(c,"M0 2C-9 0 -11 5 -7 8C-2 12 6 4 6 1C7 -2 2 -3 0 2Z",ink("gold"),ink("stalk"),1.2);
    c.restore();
  }
  function beanStudy(c, process) {
    const ink=key=>seedInk(key,process);
    rect(c,0,0,307,296,ink("paper"));
    path(c,"M119 281C122 230 161 201 166 157C175 121 144 100 167 42M149 193C122 181 107 152 83 145M160 165C188 140 203 129 228 115M163 120C133 108 123 91 109 76M159 88C184 71 198 57 207 42",null,ink("stalk"),4.3);
    path(c,"M169 44C172 24 190 22 188 36C186 46 176 40 181 35M84 146C58 140 51 150 59 157C63 160 70 154 64 153",null,ink("stalk"),1.8);
    beanLeaf(c,123,232,2.8,.91,true,ink);
    beanLeaf(c,143,203,.30,1.04,false,ink);
    beanLeaf(c,134,184,3.52,.82,false,ink);
    beanLeaf(c,108,161,3.25,.83,true,ink);
    beanLeaf(c,91,148,4.64,.74,true,ink);
    beanLeaf(c,172,155,-.19,.88,true,ink);
    beanLeaf(c,195,138,.26,.76,false,ink);
    beanLeaf(c,225,117,-.70,.73,true,ink);
    beanLeaf(c,154,115,3.54,.86,false,ink);
    beanLeaf(c,127,98,4.22,.69,true,ink);
    beanLeaf(c,163,86,-.72,.65,false,ink);
    path(c,"M146 197C169 202 196 229 188 273C180 259 156 253 148 227C144 217 143 205 146 197Z",ink("pod"),ink("deep"),2.2);
    path(c,"M147 198Q163 232 187 269M152 215Q161 214 165 223M159 231Q171 227 176 240M170 245Q178 244 183 254",null,ink("vein"),1.4);
    beanFlower(c,207,48,.9,ink);
    beanFlower(c,216,58,.62,ink);
    beanFlower(c,108,80,.74,ink);
    beanFlower(c,81,144,.60,ink);
  }
  function thresholdPrint(c, width, height) {
    // A direct Threshold adjustment produces two pixel values, including along the ink edges.
    const matrix = c.getTransform();
    const x = Math.round(matrix.e), y = Math.round(matrix.f);
    const pixels = c.getImageData(x, y, Math.round(width * matrix.a), Math.round(height * matrix.d));
    const rgba = pixels.data;
    for (let i = 0; i < rgba.length; i += 4) {
      const brightness = .299 * rgba[i] + .587 * rgba[i + 1] + .114 * rgba[i + 2];
      const tone = brightness >= 140 ? 255 : 0;
      rgba[i] = rgba[i + 1] = rgba[i + 2] = tone;
    }
    c.putImageData(pixels, x, y);
  }
  function seed(c, edition, target) {
    rect(c,0,0,720,390,"#244a3b");
    rect(c,17,17,686,356,"#f4e8bf");
    outline(c,25,25,670,340,"#618063",1.5);
    text(c,"COMMUNITY SEED LIBRARY",44,57,14,"#486847",700,mono);
    line(c,44,70,318,70,"#83936e");
    text(c,"Seed",42,139,58,"#264c3b",700,serif);
    text(c,"Exchange",42,194,56,"#264c3b",700,serif);
    text(c,"Climbing bean",45,237,25,"#975c32","italic 500",serif);
    text(c,"Phaseolus vulgaris",46,261,16,"#3d614b",450);
    line(c,45,290,309,290,"#83936e");
    text(c,"SOW IN SPRING",45,318,15,"#466846",700,mono);
    text(c,"OPEN-POLLINATED",45,340,13,"#647a55",600,mono);
    c.save(); c.translate(356,47);
    beanStudy(c, target && edition === "ai" ? "gray" : "");
    if (target && edition === "ps") thresholdPrint(c, 307, 296);
    outline(c,0,0,307,296,"#64805e",1.5);
    c.restore();
  }

  function ticket(c,w,h,edition,target) {
    c.save(); c.scale(w/600,h/255);
    rect(c,0,0,600,255,"#d46d4e");
    outline(c,9,9,582,237,"#f1c889",2);
    rect(c,17,16,566,31,"#263d40");
    text(c,"STUDENT CINEMA SOCIETY",32,37,14,"#f4d8a5",700,mono);
    text(c,"ADMIT ONE",569,37,14,"#f4d8a5",650,mono,"right");
    for(let i=0;i<23;i++){
      const x=23+i*25.1;
      circle(c,x,58,2.4,"#ffe3ae"); circle(c,x,141,2.4,"#ffe3ae");
    }
    text(c,"Marquee Matinee",299,113,50,"#372d2a",700,serif,"center");
    text(c,"A FILM CLUB FUNDRAISER",300,132,13,"#3e352e",700,mono,"center");
    rect(c,25,153,550,76,"#26383a");
    for(let i=0;i<27;i++){
      const x=33+i*20;
      rect(c,x,158,10,6,"#e6b78c"); rect(c,x,216,10,6,"#e6b78c");
    }
    const cols=edition==="ai"&&!target?1:4;
    const start=36, gutter=10, frame=(528-(cols-1)*gutter)/cols;
    for(let i=0;i<cols;i++){
      const x=start+i*(frame+gutter);
      rect(c,x,171,frame,39,"#efd18b");
      if(edition==="ai"){
        outline(c,x,171,frame,39,"#487bd0",1);
        for(const y of [171,210]) for(const xx of [x,x+frame]) anchor(c,xx,y);
      }
    }
    c.restore();
  }
  function matinee(c,edition,target) {
    if(edition==="ai") {
      rect(c,0,0,720,390,"#463934");
      ticketOnBoard(c,20,44,680,302,edition,target);
      return;
    }
    rect(c,0,0,720,390,"#3e4546");
    if(!target) {
      const gridX=31, gridY=37, width=658, height=316, step=14;
      rect(c,gridX,gridY,width,height,"#edf0ee");
      for(let y=0;y<height;y+=step) for(let x=0;x<width;x+=step) {
        if((x/step+y/step)%2===0) rect(c,gridX+x,gridY+y,Math.min(step,width-x),Math.min(step,height-y),"#cbd3d0");
      }
    }
    ticketOnBoard(c,79,75,562,240,edition,target);
  }
  function ticketOnBoard(c,x,y,w,h,edition,target) {
    c.save(); c.translate(x,y); ticket(c,w,h,edition,target); c.restore();
  }
  const scenes = {
    "orbit-station":orbit, "tide-table":tide, "block-party":blockParty,
    "seed-exchange":seed, "marquee-matinee":matinee
  };
  function draw(c,id,edition,target) {
    scenes[id](c,edition,target);
  }
  return {projects, draw};
})();
