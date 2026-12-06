"use strict";

const ProjectPackD = (() => {
  const projects = [
    {
      id: "moon-phase", file: "Moon Phase",
      ai: {
        title: "Inspect the lunar chart’s construction.",
        brief: "The observatory’s field card looks finished. Temporarily show every vector edge, including the paths hidden beneath the moon shapes, so you can inspect how the artwork was built.",
        path: ["View", "Outline"],
        hint: "Look for a document viewing command that toggles between painted artwork and its bare paths.",
        why: "Outline displays vector paths without their fills or stroke appearances. Use the same viewing command again to return to the colored artwork.",
        before: "Dark blue and amber fills form the seven moon diagrams.",
        target: "Fine outlines reveal the circles and the curved phase boundaries across the field card."
      },
      ps: {
        title: "Make a photographic negative of the moon strip.",
        brief: "The blue-and-gold strip sits on its own active RGB pixel layer. Reverse each of its channel values directly. Keep the surrounding cream card and its lettering as they are.",
        path: ["Image", "Adjustments", "Invert"],
        hint: "Look among the direct image adjustments for the command that exchanges each channel value with its opposite.",
        why: "Invert replaces each 8-bit RGB channel value with 255 minus that value. With the strip’s pixel layer active, the other layers keep their original colors.",
        before: "Seven amber moons cross a dark blue strip on a cream field card.",
        target: "The strip becomes pale and its moon highlights turn blue. The card around it keeps its original colors."
      }
    },
    {
      id: "river-run", file: "River Run",
      ai: {
        title: "Curve the race title across the shirt.",
        brief: "RIVER RUN is straight live type. Bend both its top and baseline into an upward arc across the chest. The organizer wants to reopen the effect in Appearance and edit the race name later.",
        path: ["Effect", "Warp", "Arc"],
        hint: "Look in the live effects for a warp style that bends the entire line into an arc.",
        why: "Arc adds a live warp to the selected type. A horizontal arc with positive Bend lifts the middle of the title. The lettering and the effect remain editable.",
        before: "The title runs in a straight line above the river graphic.",
        target: "The title follows an upward curve. The river graphic stays in place."
      },
      ps: {
        title: "Arch the event name over the river.",
        brief: "The shirt’s RIVER RUN type layer is active. Bend the entire line up over the wave. The printer still needs to be able to change its wording with the Type tool.",
        path: ["Type", "Warp Text"],
        hint: "The active layer is editable text. Look in its menu for a dialog with a style and a Bend control.",
        why: "Warp Text applies a warp style to live type. Choosing Arc and a positive horizontal bend gives the event name its upward curve.",
        before: "RIVER RUN has a level baseline above the wave.",
        target: "The middle of the event name rises above its ends. The wave and shirt keep their positions."
      }
    },
    {
      id: "local-frequencies", file: "Local Frequencies",
      ai: {
        title: "Lift the ON AIR badge off the poster.",
        brief: "The entire ON AIR badge is selected. Give it a soft dark shadow offset down and to the right, with a blur and offset that can be revised in Appearance.",
        path: ["Effect", "Stylize", "Drop Shadow"],
        hint: "Look under the Illustrator Effects heading for a live stylizing effect with blur and offset settings.",
        why: "Drop Shadow adds an editable shadow to the badge. Its blur and X/Y offsets can be revised from the Appearance panel.",
        before: "The ON AIR badge sits flat against the broadcast graphic.",
        target: "A soft dark shadow falls below and to the right of the badge."
      },
      ps: {
        title: "Create an editable alternate colorway.",
        brief: "The entire radio poster needs an alternate ink palette. Add a separate adjustment above all the artwork so the producer can change the master hue later or switch the adjustment off.",
        path: ["Layer", "New Adjustment Layer", "Hue/Saturation"],
        hint: "Start in the Layer menu and look for a new adjustment with a master Hue slider.",
        why: "A Hue/Saturation adjustment layer shifts the colors of the layers beneath it. The original poster pixels stay available for another colorway.",
        before: "Warm yellow, orange, and magenta inks carry the radio poster.",
        target: "The same printed forms use a new set of hues. The black type and light neutral lettering retain their colors."
      }
    },
    {
      id: "heritage-stamp", file: "Heritage Stamp",
      ai: {
        title: "Prepare the arch for the stamp cutter.",
        brief: "The arch is one open path with a thick, even stroke. Keep its printed silhouette and replace the centerline stroke with a filled shape whose inside and outside edges can be edited independently.",
        path: ["Object", "Path", "Outline Stroke"],
        hint: "Use the Object menu’s path commands to convert the weight of the stroke into actual geometry.",
        why: "Outline Stroke converts the stroke’s painted thickness into filled vector geometry. Direct Selection can then move the edges that used to be controlled by a single centerline.",
        before: "Selection anchors lie along a single path through the middle of the arch.",
        target: "The printed arch looks the same, but anchor points now trace its inside and outside edges."
      },
      ps: {
        title: "Allow ten extra pixels around the seal.",
        brief: "A circular pixel selection follows the edge of the seal. Move its boundary ten pixels outward all the way around to allow room for the cut. Keep the seal itself at its current size.",
        path: ["Select", "Modify", "Expand"],
        hint: "Modify the existing selection by a set pixel distance.",
        why: "Expand moves the selection boundary outward by the number of pixels you enter. It does not resize the art inside the selection.",
        before: "The selection boundary follows the circular seal.",
        target: "The boundary sits ten pixels outside the seal, leaving a narrow ring of paper inside the selection."
      }
    },
    {
      id: "flight-plan", file: "Flight Plan",
      ai: {
        title: "Build a formation from one paper plane.",
        brief: "The top paper plane is selected. Create eight evenly spaced instances around one center, turning each with the circle. Keep them linked so revising the original updates the formation.",
        path: ["Object", "Repeat", "Radial"],
        hint: "Look for a repeat object that distributes its instances around a central point.",
        why: "Radial Repeat places linked instances around a center. You can change the instance count, radius, and the plane artwork later.",
        before: "One paper plane sits at the top of the formation ring.",
        target: "Eight matching planes turn around the same circular flight path."
      },
      ps: {
        title: "Deliver the flight graphic at half size.",
        brief: "The open working copy measures 500 × 280 pixels. Resample the entire graphic to 250 × 140 pixels for the web, keeping its proportions and all of the artwork.",
        path: ["Image", "Image Size"],
        hint: "Find the command that changes the document’s pixel dimensions and offers a Resample option.",
        why: "Image Size changes the pixel dimensions when Resample is on. Linking width and height keeps the 500 × 280 image in proportion at 250 × 140.",
        before: "At 100% zoom the image measures 500 × 280 pixels.",
        target: "At the same 100% zoom, the whole design measures 250 × 140 pixels."
      }
    }
  ];

  const sans = 'Arial, "Liberation Sans", sans-serif';
  const serif = 'Georgia, "Liberation Serif", serif';
  const mono = 'Consolas, "Liberation Mono", monospace';
  const tau = 2 * Math.PI;

  const {rect, line, path:shape} = ProjectInk;
  function box(c, x, y, w, h, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.strokeRect(x, y, w, h);
  }
  function circle(c, x, y, r, fill, border, weight = 1) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (border) { c.strokeStyle = border; c.lineWidth = weight; c.stroke(); }
  }
  function text(c, value, x, y, size, color, weight = "600", family = sans, align = "left", outline = false) {
    c.font = weight + " " + size + "px " + family;
    c.textAlign = align;
    if (outline) { c.strokeStyle = color; c.lineWidth = .8; c.strokeText(value, x, y); }
    else { c.fillStyle = color; c.fillText(value, x, y); }
  }
  function negate(hex) {
    return "#" + (0xffffff - parseInt(hex.slice(1), 16)).toString(16).padStart(6, "0");
  }

  function moon(c, id, target) {
    const outline = id === "ai" && target;
    const negative = id === "ps" && target;
    const pen = "#222221", navy = "#132b48", cream = "#f5efdc";
    const ink = color => negative ? negate(color) : color;
    rect(c, 0, 0, 720, 390, outline ? "#ffffff" : cream);
    box(c, 12, 12, 696, 366, outline ? pen : "#667278", 1);
    const type = (s,x,y,w,color,weight,family,align) => text(c,s,x,y,w,outline ? pen : color,weight,family,align,outline);
    type("METEOR HOUSE  /  OBSERVATORY", 33, 41, 16, navy, "700", mono);
    type("FIELD CARD  04", 686, 41, 15, navy, "600", mono, "right");
    line(c,33,54,686,54,outline ? pen : navy);
    type("Lunar phases",30,123,66,navy,"500",serif);
    const stripLeft = 33, stripTop = 150, stripWidth = 654, stripHeight = 138;
    if (outline) box(c,stripLeft,stripTop,stripWidth,stripHeight,pen);
    else rect(c,stripLeft,stripTop,stripWidth,stripHeight,ink(navy));

    const stops = [0, .66, 0, -1.32, 0, .66, 0];
    const labels = ["NEW", "WAXING", "FIRST Q.", "FULL", "LAST Q.", "WANING", "NEW"];
    for (let i = 0; i < labels.length; i++) {
      const x = 89 + i * 90, y = 214, r = 29;
      circle(c,x,y,r,outline ? null : ink("#273a62"),outline ? pen : ink("#8c9ab0"),1.2);
      if (i > 0 && i < 6) {
        c.save();
        c.translate(x,y);
        if (i > 3) c.scale(-1,1);
        const k = stops[i] * r;
        const curve = "M0 " + (-r) + " A" + r + " " + r + " 0 0 1 0 " + r +
          " C" + k + " " + r + " " + k + " " + (-r) + " 0 " + (-r) + "Z";
        shape(c,curve,outline ? null : ink("#f3c779"),outline ? pen : null,.85);
        c.restore();
      }
      const markInk = outline ? pen : ink("#90a0b6");
      line(c,x,258,x,267,markInk,1.3);
      type(labels[i],x,312,13,navy,"700",mono,"center");
    }
    line(c,34,328,686,328,outline ? pen : navy);
    type("Observation series",34,357,20,navy,"500",serif);
    type("SYNODIC MONTH   /   29.5 DAYS",686,355,13,navy,"600",mono,"right");
  }

  function riverTitle(c, curved) {
    const phrase = "RIVER RUN", cx = 459, half = 125;
    c.font = "900 41px " + sans;
    const chars = [...phrase], widths = chars.map(ch => c.measureText(ch).width);
    const all = widths.reduce((a,b) => a + b, 0);
    let advance = -all / 2;
    for (let i = 0; i < chars.length; i++) {
      const mid = advance + widths[i] / 2, x = mid * (half * 2 / all);
      const fraction = x / half, rise = curved ? 30 : 0;
      c.save();
      c.translate(cx + x, 171 - rise * (1 - fraction * fraction));
      c.rotate(Math.atan2(2 * rise * x, half * half));
      c.scale(half * 2 / all,1);
      text(c,chars[i],0,0,41,"#fff1b9","900",sans,"center");
      c.restore();
      advance += widths[i];
    }
  }
  function river(c, id, target) {
    const cream = "#f3e9cf", dark = "#183f3d", thread = "#9bd0b4", aqua = "#68ab99";
    rect(c,0,0,720,390,cream);
    rect(c,0,0,190,390,"#e1d6af");
    line(c,189,0,189,390,"#aa9d78");
    text(c,"R A C E   K I T",23,42,15,dark,"700",sans);
    line(c,24,61,163,61,"#7b886f");
    text(c,"5K",18,145,76,dark,"800",sans);
    text(c,"Sunday",23,176,25,dark,"500",serif);
    text(c,"at the bend",23,203,23,dark,"500",serif);
    shape(c,"M24 233C63 216 79 251 113 232C131 222 144 219 163 225",null,"#618472",2);
    shape(c,"M24 242C63 225 79 260 113 241C131 231 144 228 163 234",null,"#618472",2);
    text(c,"PARTICIPANT",23,341,14,dark,"700",mono);
    text(c,"RACE SHIRT",23,360,14,dark,"700",mono);
    const shirt = "M382 30Q404 47 414 48Q459 88 504 48Q525 41 539 29L605 48L684 112L641 167L601 143L606 361Q469 377 314 361L318 143L278 166L235 112L313 48Z";
    shape(c,shirt,"#226b61","#26574e",2.5);
    shape(c,"M414 48Q451 69 504 48Q459 107 414 48Z",dark);
    shape(c,"M411 50Q459 112 508 50",null,thread,2.2);
    shape(c,"M311 49Q336 84 317 140M603 49Q583 89 601 140",null,"#468979",2);
    shape(c,"M239 109L281 158M680 109L638 158M317 351Q463 365 603 351",null,thread,1.6);
    riverTitle(c,target);
    shape(c,"M374 216C399 215 407 191 433 191C455 191 464 212 483 212C502 212 510 201 523 191C506 218 493 230 477 230C457 230 446 212 426 212C405 212 398 226 374 227Z",aqua);
    shape(c,"M390 238C412 237 425 220 441 222C459 225 464 238 480 238C494 237 503 229 507 225C501 242 493 249 478 249C461 250 450 235 436 235C420 235 411 247 390 247Z","#eabf68");
    text(c,"5K  /  CLUB MEET",459,279,16,"#eff0c9","700",mono,"center");
    line(c,398,292,520,292,"#b3d3ac",1);
  }

  function frequencies(c, id, target) {
    const shift = id === "ps" && target ? 122 : 0;
    const ink = (h,s,l) => "hsl(" + ((h+shift)%360) + ", " + s + "%, " + l + "%)";
    const black = "#252126", light = "#fff7e6", yellow = ink(42,93,70), coral = ink(12,85,60), pink = ink(333,66,46);
    rect(c,0,0,720,390,yellow);
    rect(c,16,15,688,39,black);
    text(c,"COMMUNITY RADIO",32,40,17,light,"700",mono);
    text(c,"88.3 FM",686,41,19,light,"700",mono,"right");
    const art = new Path2D("M369 67H703V322H369Z");
    c.save(); c.clip(art);
    rect(c,369,67,334,255,coral);
    circle(c,563,201,116,pink);
    for (let r = 18; r <= 124; r += 16) circle(c,563,201,r,null,yellow,r % 3 === 0 ? 3 : 1.2);
    const bars = [29,43,71,48,94,128,72,36,64,94,48,31,61,23,44,29];
    for (let i=0; i<bars.length; i++) {
      rect(c,375+i*21,200-bars[i]/2,5,bars[i],black);
    }
    c.restore();
    text(c,"Local",27,144,72,black,"700",serif);
    text(c,"Frequencies",27,203,58,black,"700",serif);
    line(c,30,222,342,222,black,2);
    text(c,"After-school sessions",31,251,22,black,"600",sans);
    text(c,"FRI  /  4–6 P.M.",31,284,17,black,"700",mono);
    c.save();
    c.translate(549,273); c.rotate(-.08);
    const outline = "M-80 -28H64L82 -10V14L69 28H-80Z";
    if (id === "ai" && target) {
      c.save();
      const deviceScale = Math.hypot(c.getTransform().a,c.getTransform().b);
      c.shadowOffsetX=12*deviceScale; c.shadowOffsetY=14*deviceScale;
      c.shadowBlur=10*deviceScale; c.shadowColor="rgba(33,19,40,.82)";
      shape(c,outline,light); c.restore();
    }
    shape(c,outline,light,black,3);
    circle(c,-59,0,5.5,pink);
    text(c,"ON AIR",1,10,31,black,"800",sans,"center");
    c.restore();
    line(c,25,329,697,329,black,2);
    text(c,"Records, requests & live takes",27,364,27,black,"500",serif);
    text(c,"STUDIO B",695,359,16,black,"700",mono,"right");
  }

  function anchors(c, coords) {
    for (const [x,y] of coords) {
      rect(c,x-3,y-3,6,6,"#f5f8ff");
      box(c,x-3,y-3,6,6,"#1559bd",1.6);
    }
  }
  function archMark(c, edit) {
    const cx=508, cy=208, r=55, end=255, w=9;
    const center = "M453 255V208A55 55 0 0 1 563 208V255";
    c.save(); c.lineCap="butt";
    shape(c,center,null,"#743f34",w*2);
    if (edit === "center") {
      shape(c,center,null,"#1f64cb",1.4);
      anchors(c,[[cx-r,end],[cx-r,cy],[cx,cy-r],[cx+r,cy],[cx+r,end]]);
    }
    if (edit === "contour") {
      const edge = "M444 255V208A64 64 0 0 1 572 208V255H554V208A46 46 0 0 0 462 208V255Z";
      shape(c,edge,null,"#1f64cb",1.5);
      const outer=r+w, inner=r-w;
      anchors(c,[[cx-outer,end],[cx-outer,cy],[cx,cy-outer],[cx+outer,cy],[cx+outer,end],
        [cx+inner,end],[cx+inner,cy],[cx,cy-inner],[cx-inner,cy],[cx-inner,end]]);
    }
    c.restore();
  }
  function heritage(c, id, target) {
    const paper="#f1e5cb", pine="#2c554d", brick="#743f34";
    rect(c,0,0,720,390,paper);
    for (let y=10; y<390; y+=17) {
      for (let x=9+(y%7); x<718; x+=23) rect(c,x,y,.9,.9,"#c6b899");
    }
    box(c,14,14,692,362,"#948d73");
    line(c,36,62,683,62,pine,1.6);
    text(c,"FLOODPLAIN PRINT SHOP",36,46,16,pine,"700",mono);
    text(c,"POSTAL SERIES",681,44,15,pine,"600",mono,"right");
    text(c,"River",36,161,59,brick,"600",serif);
    text(c,"Heritage",36,219,59,brick,"600",serif);
    text(c,"Commemorative seal",40,266,21,pine,"500",serif);
    line(c,40,281,285,281,"#9e9271");
    text(c,"FIRST ISSUE   /   IX",40,310,14,pine,"700",mono);
    circle(c,508,213,119,"#ddc794",pine,3);
    circle(c,508,213,109,null,pine,2);
    circle(c,508,213,102,null,pine,1.3);
    for (let i=0;i<48;i++) {
      const a=i*tau/48;
      line(c,508+113*Math.cos(a),213+113*Math.sin(a),508+116*Math.cos(a),213+116*Math.sin(a),pine,1.25);
    }
    text(c,"RIVER POST",508,133,13,pine,"700",mono,"center");
    shape(c,"M484 228Q498 212 505 194Q512 216 523 228Z",pine);
    shape(c,"M497 239Q511 227 525 213Q531 229 539 239Z","#739373");
    line(c,506,197,506,241,pine,2);
    shape(c,"M477 268Q490 260 508 268T540 268M487 278Q503 270 517 276T532 277",null,pine,2);
    archMark(c,id==="ai" ? (target ? "contour" : "center") : "");
    if (id==="ps") {
      c.save(); c.setLineDash([5,5]);
      const radius=119+(target ? 10 : 0);
      circle(c,508,213,radius,null,"#fff",2);
      c.lineDashOffset=5; circle(c,508,213,radius,null,"#171717",2); c.restore();
    }
    line(c,36,341,684,341,pine);
    text(c,"BAYOU HERITAGE COLLECTION",36,363,13,pine,"600",mono);
  }

  function paperPlane(c, x,y,angle,scale) {
    c.save(); c.translate(x,y); c.rotate(angle); c.scale(scale,scale);
    shape(c,"M-30 20L34 -24L9 27L-1 9Z","#f6d992","#183e4b",1.4);
    shape(c,"M-30 20L34 -24L-1 9Z","#f4f2df","#183e4b",1.15);
    shape(c,"M-1 9L8 26L6 9L34 -24Z","#df7352","#183e4b",.9);
    c.restore();
  }
  function flightFormation(c, target) {
    const deep="#183e4b", mint="#a5d7c7", cream="#f8e7bf", orange="#e8885c";
    rect(c,0,0,720,390,deep);
    c.save();
    const field=new Path2D("M295 30H692V360H295Z"); c.clip(field);
    for (let x=290;x<701;x+=20) line(c,x,28,x,362,"#315666",.75);
    for (let y=30;y<362;y+=20) line(c,292,y,696,y,"#315666",.75);
    const cx=500,cy=195,r=104;
    c.setLineDash([3,5]); circle(c,cx,cy,r,null,mint,1.4); c.setLineDash([]);
    line(c,cx-9,cy,cx+9,cy,mint,1); line(c,cx,cy-9,cx,cy+9,mint,1);
    const n=target ? 8 : 1;
    for(let i=0;i<n;i++) {
      const a=i*tau/8;
      paperPlane(c,cx+r*Math.sin(a),cy-r*Math.cos(a),a,.86);
    }
    c.restore();
    box(c,295,30,397,330,"#7eaaab");
    text(c,"AIR STUDIES",28,59,18,mint,"700",mono);
    line(c,28,77,259,77,mint);
    text(c,"Flight",24,157,67,cream,"500",serif);
    text(c,"Plan",24,218,67,cream,"500",serif);
    text(c,"Paper aeronautics",29,253,22,mint,"500",sans);
    circle(c,39,330,8,orange);
    line(c,53,330,96,330,orange,2);
    text(c,"CLUB EDITION",29,356,15,mint,"700",mono);
  }
  function flightGraphic(c) {
    rect(c,0,0,500,280,"#b3ddd0");
    const planeBox = new Path2D("M0 0H500V280H0Z");
    c.save(); c.clip(planeBox);
    for(let x=-10;x<540;x+=24)line(c,x,0,x-140,280,"#8abfb3",1);
    for(let y=0;y<290;y+=24)line(c,0,y,500,y,"#8abfb3",1);
    c.setLineDash([6,5]);
    shape(c,"M-23 220C64 146 95 240 176 214S276 102 357 115",null,"#366a6c",2);
    c.setLineDash([]);
    paperPlane(c,365,122,-.05,2.2); c.restore();
    text(c,"PAPER AERONAUTICS",21,32,14,"#235159","700",mono);
    line(c,21,43,477,43,"#548d86");
    text(c,"Flight",17,108,54,"#1b424e","600",serif);
    text(c,"Plan",17,159,54,"#1b424e","600",serif);
    rect(c,0,239,500,41,"#1b424e");
    text(c,"MODEL AIRCRAFT CLUB",21,265,16,"#ecdfb9","700",mono);
    text(c,"FIELD TEST",477,264,13,"#a6d4c6","600",mono,"right");
  }
  function flight(c, id, target) {
    if (id==="ai") { flightFormation(c,target); return; }
    rect(c,0,0,720,390,"#4b5054");
    const scale=target ? .5 : 1, w=500*scale, h=280*scale;
    const x=(720-w)/2, y=(356-h)/2;
    rect(c,x+2,y+3,w,h,"#383c3f");
    c.save(); c.translate(x,y); c.scale(scale,scale); flightGraphic(c); c.restore();
    rect(c,0,356,720,34,"#303437");
    text(c,"100%",19,378,17,"#e7e9e9","600",mono);
    line(c,85,363,85,383,"#677074");
    text(c,w+" × "+h+" px",101,378,16,"#e1e4e3","500",mono);
  }

  const scenes = {"moon-phase":moon, "river-run":river, "local-frequencies":frequencies, "heritage-stamp":heritage, "flight-plan":flight};
  function draw(c,id,edition,target) { scenes[id](c,edition,target); }
  return {projects,draw};
})();
