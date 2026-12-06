"use strict";

const ProjectPackA = (() => {
  const projects = [
    {
      id: "bayou-field-guide", file: "Bayou Field Guide",
      ai: {
        title: "Finish the heron’s wing contour.",
        brief: "Two separate strokes trace the wing. The two endpoints on either side of the gap are selected. Connect them with a straight segment to make one continuous, open path.",
        path: ["Object", "Path", "Join"],
        hint: "Look for the path command that connects selected endpoints.",
        why: "Join draws a segment between the two selected endpoints and merges their paths. The other ends of the contour stay open.",
        before: "A gap separates two selected endpoints on the heron’s wing.",
        target: "A new segment connects the two ends into one continuous wing contour."
      },
      ps: {
        title: "Make a monochrome heron plate.",
        brief: "The bird and marsh share one active RGB pixel layer. Convert that plate directly to grayscale tones, with separate controls for how light each original color becomes. Keep the green masthead in color.",
        path: ["Image", "Adjustments", "Black & White"],
        hint: "Look under the image’s direct tonal adjustments for a monochrome color mixer.",
        why: "Black & White lets you mix the original color ranges into gray tones on the active pixel layer. The document stays RGB and the masthead keeps its color.",
        before: "The plate shows a blue-gray heron, sage marsh grass, and a rust-colored sun.",
        target: "The plate is monochrome while the green masthead and page accents keep their color."
      }
    },
    {
      id: "roll-call", file: "Roll Call Skate Sticker",
      ai: {
        title: "Add room around the skate sticker.",
        brief: "Only the outer lime circle is selected. Create a second vector path 14 pt outside it for the sticker vendor. Leave the original circle and the board drawing at their current sizes.",
        path: ["Object", "Path", "Offset Path"],
        hint: "Use the object’s path commands to make a separate contour at a measured distance.",
        why: "A positive Offset Path creates a larger, separate path around the selected circle. The original circle and artwork stay in place.",
        before: "The four selected anchors sit on the original lime circle.",
        target: "Four anchors mark a larger outer path, with the original circle still inside it."
      },
      ps: {
        title: "Give the skate sticker a white rim.",
        brief: "The complete round badge sits on one layer with transparent corners. Add a 14 px white border outside its opaque edge. The team wants to reopen the layer effect and adjust its width later.",
        path: ["Layer", "Layer Style", "Stroke"],
        hint: "Find the outline effect in the active layer’s style choices.",
        why: "The Stroke layer style adds an editable border. Outside places its full width beyond the badge’s opaque edge.",
        before: "The lime sticker ends against the purple sheet.",
        target: "An even white rim surrounds the sticker while its artwork stays the same size."
      }
    },
    {
      id: "night-swim", file: "Night Swim Meet",
      ai: {
        title: "Turn the swim team’s mascot around.",
        brief: "Only the flying-fish group is selected. Mirror it left to right about its own center, replacing the original so there is still one mascot. Keep the meet lettering readable.",
        path: ["Object", "Transform", "Reflect"],
        hint: "Use the object transformation that mirrors the selected group about a vertical axis.",
        why: "Reflect with the Vertical axis swaps left and right around the selection’s center. Choosing OK transforms the existing group.",
        before: "The flying fish faces right between the two lane ropes.",
        target: "The fish faces left in the same spot and the meet details still read normally."
      },
      ps: {
        title: "Turn the swim team’s mascot around.",
        brief: "The flying fish is on its own active layer. Mirror just that layer left to right around its center so the fish swims toward the lettering. Keep everything else in place.",
        path: ["Edit", "Transform", "Flip Horizontal"],
        hint: "Choose the horizontal flip for the active layer under the editing transformations.",
        why: "Edit › Transform › Flip Horizontal mirrors the active layer. The meet lettering and lane ropes on other layers keep their orientation.",
        before: "The flying fish faces right between the two lane ropes.",
        target: "The fish faces left toward the meet name and the lettering stays readable."
      }
    },
    {
      id: "lantern-walk", file: "Lantern Walk",
      ai: {
        title: "Lift the lantern above the leaves.",
        brief: "The lantern group and the two leafy branches are on the same layer. The lantern is selected. Move it to the very front of that layer in one step so both branches pass behind it.",
        path: ["Object", "Arrange", "Bring to Front"],
        hint: "Look among the object stacking commands for the one that moves a selection past every object on its layer.",
        why: "Bring to Front moves the selected lantern above all the other objects on its layer. Its shape, position, and colors stay the same.",
        before: "Two branches overlap the glowing paper lantern.",
        target: "The lantern covers both branches wherever their shapes overlap."
      },
      ps: {
        title: "Soften the park behind the lantern.",
        brief: "The grove and distant lights are on the active background-art layer. Give that layer a smooth, even blur with a Radius control. Keep the lantern and the event lettering sharp.",
        path: ["Filter", "Blur", "Gaussian Blur"],
        hint: "Look for the adjustable, nondirectional softening filter in the Blur submenu.",
        why: "Gaussian Blur softens transitions on the active layer using the chosen radius. The separate lantern and lettering layers stay sharp.",
        before: "The grove, small lights, lantern, and event lettering all have defined edges.",
        target: "The grove and distant lights are soft behind the sharply drawn lantern and lettering."
      }
    },
    {
      id: "kitchen-garden", file: "Kitchen Garden Recipe",
      ai: {
        title: "Turn two layout rules into guides.",
        brief: "Two vertical vector rules are selected on the recipe card. Convert those exact paths into nonprinting alignment guides at their current positions.",
        path: ["View", "Guides", "Make Guides"],
        hint: "Find the Guides submenu under the commands that control the document view.",
        why: "Make Guides converts the selected vector objects into guides. They retain their positions and lengths and stay off the printed card.",
        before: "Two selected violet rules have square endpoints above and below the recipe layout.",
        target: "Two cyan guides follow the exact lengths and positions of the original rules."
      },
      ps: {
        title: "Build the recipe card’s column grid.",
        brief: "The card has no guides yet. Create three equal columns with 18 px gutters and 36 px left and right margins in one dialog. The produce illustration and recipe type should stay in place.",
        path: ["View", "Guides", "New Guide Layout"],
        hint: "Find the guide command that accepts a column count, gutter, and margins together.",
        why: "New Guide Layout generates a set of guides from the column and gutter settings. Margins determine where the outer column edges fall.",
        before: "The recipe and produce illustration appear without alignment guides.",
        target: "Three equal columns are marked by cyan guides with a gutter between adjacent columns."
      }
    }
  ];

  const sans = '"Segoe UI",Arial,sans-serif';
  const serif = 'Georgia,"Times New Roman",serif';
  const {rect:box, line, path:shape} = ProjectInk;
  function oval(c,x,y,rx,ry,ink,angle=0) {
    c.beginPath(); c.ellipse(x,y,rx,ry,angle,0,Math.PI*2); c.fillStyle=ink; c.fill();
  }
  function label(c,str,x,y,size,ink,weight="600",family=sans,align="left") {
    c.font=weight+" "+size+"px "+family; c.fillStyle=ink; c.textAlign=align; c.fillText(str,x,y);
  }
  function spaced(c,str,x,y,size,ink,space=1.8) {
    c.font="700 "+size+"px "+sans; c.fillStyle=ink; c.textAlign="left";
    for (const ch of str) { c.fillText(ch,x,y); x+=c.measureText(ch).width+space; }
  }
  function anchor(c,x,y,selected=true) {
    box(c,x-3.5,y-3.5,7,7,selected?"#2269d9":"#ffffff");
    c.lineWidth=1.25; c.strokeStyle=selected?"#e9f1ff":"#2269d9"; c.strokeRect(x-3.5,y-3.5,7,7);
  }

  function bayou(c,edition,target) {
    const page="#f0e9d5", green="#26483c", muted="#536958";
    const palette=edition==="ps"&&target ?
      ["#c2c2c2","#d5d5d5","#7e7e7e","#a2a2a2","#686868","#565656","#b5b5b5","#8c8c8c","#333333","#dfdfdf","#999999"] :
      ["#baced0","#d8debe","#c9794f","#8fa68c","#567e71","#4f6a58","#abc1c7","#708f9b","#293d41","#e9e8d6","#cba96e"];
    const [sky,haze,sun,marsh,reed,leaf,feather,wing,ink,pale,beak]=palette;
    box(c,0,0,720,390,page);
    line(c,32,58,687,58,green,1.25);
    spaced(c,"GULF COAST NATURAL HISTORY",33,41,13,green,2.1);
    label(c,"FIELD RECORD  09",685,41,13,green,"600",sans,"right");
    box(c,258,76,430,265,sky);
    c.save(); c.beginPath(); c.rect(258,76,430,265); c.clip();
    oval(c,598,131,35,35,sun);
    shape(c,"M247 221Q352 179 445 205T713 177V350H247Z",haze);
    shape(c,"M243 241Q331 208 448 229T705 195V350H243Z",marsh);
    shape(c,"M244 278Q352 233 459 252T711 230V351H244Z",reed);
    for (let i=0;i<24;i++) {
      const x=265+i*19, y=291+Math.sin(i*1.23)*16;
      line(c,x,y,x-8,y-30-(i%3)*6,leaf,2);
      line(c,x-2,y-9,x+5,y-20,leaf,1.6);
    }
    shape(c,"M264 314Q369 267 503 289T715 267V350H257Z",marsh);
    for (let i=0;i<9;i++) line(c,267+(i*61)%384,313+(i*11)%22,292+(i*61)%384,313+(i*11)%22,haze,1.5);
    // Feet and legs sit behind the plumage.
    shape(c,"M459 220L454 282 445 296 430 299M447 294L457 297M483 220L484 259 495 275 491 302 479 305M491 301L504 304",null,ink,4.5);
    shape(c,"M354 225Q395 216 420 190C446 166 485 159 515 172C532 178 546 170 536 162C510 144 520 119 540 104C553 95 570 98 577 110L565 117C552 116 539 126 539 135C538 144 554 148 561 155C579 176 553 201 526 207C495 233 458 242 407 229L365 235L383 225Z",feather,ink,2.6);
    shape(c,"M416 202Q445 173 489 178Q512 179 522 189Q491 217 438 223L396 225Z",wing);
    shape(c,"M537 113Q550 96 568 102L575 108Q563 108 550 112L529 130Z",pale);
    shape(c,"M566 107L584 109L616 119L575 116L566 116Z",beak,ink,1.5);
    shape(c,"M540 106C529 107 523 115 514 118Q530 116 545 110Z",ink);
    oval(c,565,108,3.5,3.5,pale); oval(c,565.5,107.7,1.7,1.7,ink);
    shape(c,"M542 121Q521 143 545 156",null,pale,3.5);
    shape(c,"M471 225L478 239 483 226M489 219L493 234 497 219",feather,ink,1.3);
    const openContour="M390 222Q413 209 426 201Q434 196 443 194M497 187Q510 183 521 190Q507 203 491 209";
    shape(c,openContour,null,ink,3.7);
    if (edition==="ps" || target) line(c,443,194,497,187,ink,3.7);
    if (edition==="ai") {
      shape(c,openContour,null,"#286bce",1.35);
      if (target) line(c,443,194,497,187,"#286bce",1.35);
      anchor(c,390,222,false); anchor(c,443,194); anchor(c,497,187); anchor(c,491,209,false);
    }
    c.restore();
    box(c,32,76,207,265,green);
    spaced(c,"WETLAND ATLAS",48,109,12,"#c4d4ba",1.7);
    label(c,"Bayou",45,178,52,"#f6efdc","500",serif);
    label(c,"Field",46,226,51,"#f6efdc","italic 500",serif);
    label(c,"Guide",45,272,51,"#f6efdc","500",serif);
    line(c,49,295,215,295,"#a7b9a4",1);
    label(c,"Marsh birds",48,319,17,"#e2e9d4","500");
    label(c,"Great blue heron",33,369,18,green,"600"); label(c,"Ardea herodias",685,370,17,muted,"italic 500",serif,"right");
  }

  function rollCall(c,edition,target) {
    const purple="#392340", lav="#cbaae2", lime="#dbed70", dark="#2e2336", hot="#e96952";
    box(c,0,0,720,390,purple);
    // Slab stripes echo a screen-printed deck graphic.
    for (let i=0;i<8;i++) {
      const y=10+i*52;
      shape(c,`M365 ${y+32}L720 ${y-71}V${y-56}L365 ${y+48}Z`,"#47324e");
    }
    line(c,35,61,683,61,lav,1); line(c,35,334,683,334,lav,1);
    spaced(c,"CITY SKATE WORKSHOP",36,43,13,"#eee3ee",2.2);
    spaced(c,"DECK SERIES",35,361,12,lav,1.8);
    label(c,"SAT / 09:00",684,361,14,"#eee3ee","600",sans,"right");
    c.save(); c.translate(31,129); c.transform(1,0,-.09,1,0,0);
    label(c,"ROLL",11,49,80,"#f3e8ef","900");
    label(c,"CALL",11,121,80,lime,"900");
    c.restore();
    label(c,"COMMUNITY SKATE CLUB",37,307,16,lav,"700");
    const x=512,y=195,radius=104;
    const outer=target?radius+14:radius;
    if (edition==="ps" && target) oval(c,x,y,outer,outer,"#fff8ef");
    if (edition==="ai" && target) {
      oval(c,x,y,outer,outer,lime);
      c.beginPath(); c.arc(x,y,radius,0,Math.PI*2); c.strokeStyle=dark; c.lineWidth=2; c.stroke();
    }
    oval(c,x,y,radius,radius,lime);
    c.beginPath(); c.arc(x,y,radius-7,0,Math.PI*2); c.strokeStyle=dark; c.lineWidth=2.4; c.stroke();
    label(c,"R / C",x,y-51,21,dark,"800",sans,"center");
    c.save(); c.translate(x,y+2); c.rotate(-.30);
    shape(c,"M-77 -14Q-70 -26 -48 -26H48Q68 -26 77 -13Q85 -1 76 13Q68 26 48 26H-48Q-69 26 -77 14Q-85 0 -77 -14Z",hot,dark,3.5);
    shape(c,"M-60 -21Q-46 0 -60 21M60 -21Q46 0 60 21",null,dark,2);
    shape(c,"M-19 -22L-3 -22L-12 -2H7L-11 22H-26L-15 4H-31Z",dark);
    shape(c,"M14 -22H26L14 1H29L14 22H1L14 5H0Z",lime);
    for (const axle of [-44,44]) {
      box(c,axle-3,-13,6,26,"#605761");
      for (const end of [-1,1]) {
        c.beginPath(); c.roundRect(axle-7,end*17-6,14,12,4); c.fillStyle="#f5e8d3"; c.fill(); c.strokeStyle=dark; c.lineWidth=2; c.stroke();
      }
    }
    c.restore();
    spaced(c,"CREW 06",x-36,y+69,13,dark,2.4);
    if (edition==="ai") {
      c.beginPath(); c.arc(x,y,outer,0,Math.PI*2); c.strokeStyle="#2269d9"; c.lineWidth=1.6; c.stroke();
      for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) anchor(c,x+dx*outer,y+dy*outer);
    }
  }

  function fish(c) {
    const ivory="#f5edcc", aqua="#74dccf", blue="#164156", coral="#f38d70";
    shape(c,"M-75 -13L-109 -37L-100 -4L-112 24L-73 12Z",coral,blue,2.5);
    shape(c,"M-48 -16Q-34 -48 -6 -55L5 -25Z",aqua,blue,2.3);
    shape(c,"M-65 -11Q-18 -41 42 -25Q78 -17 95 -3Q79 20 35 26Q-24 35 -69 11L-85 0Z",ivory,blue,2.6);
    shape(c,"M-70 5Q0 27 75 8Q53 25 21 27Q-27 33 -69 11Z",aqua);
    shape(c,"M-9 1Q-28 -12 -56 -5Q-42 12 -18 16Z",aqua,blue,2.3);
    shape(c,"M44 -22Q30 -5 42 16M73 5L90 1",null,blue,2);
    oval(c,62,-9,7.5,7.5,blue); oval(c,64,-11,2,2,ivory);
    for (let i=0;i<4;i++) shape(c,`M${-26+i*12} -15q2 5 -4 8`,null,blue,1.2);
  }
  function nightSwim(c,edition,target) {
    const navy="#112f43", teal="#7fdfd8", cream="#f7efcd";
    box(c,0,0,720,390,navy);
    box(c,32,35,42,6,"#e48c6d"); spaced(c,"EVENING INVITATIONAL",32,65,13,teal,2.1);
    label(c,"Night",28,151,70,cream,"italic 600",serif);
    label(c,"Swim",28,223,75,cream,"italic 600",serif);
    line(c,36,251,258,251,"#527583",1.4);
    label(c,"AQUATICS CLUB",34,281,19,teal,"700");
    label(c,"Friday at 8 pm",35,313,17,cream,"500");
    c.save(); c.beginPath(); c.rect(285,34,402,297); c.clip();
    box(c,285,34,402,297,"#204654");
    for (let y=44;y<330;y+=14) {
      for (let k=0;k<14;k++) {
        const x=272+k*35+((y%28)?8:0);
        shape(c,`M${x} ${y}q5 -3 10 0t10 0`,null,"#345d65",1.15);
      }
    }
    for (const y of [88,263]) {
      line(c,283,y,689,y,"#d9e5cd",2.3);
      for (let x=285,i=0;x<688;x+=13,i++) {
        box(c,x,y-5,10,10,(i%7===2||i%7===3)?"#e79275":teal);
      }
    }
    c.save(); c.translate(504,180); c.scale(target?-1.27:1.27,1.27); fish(c); c.restore();
    label(c,"04",301,66,17,"#bddad5","700"); label(c,"05",301,304,17,"#bddad5","700");
    c.restore();
    line(c,32,347,687,347,"#537381",1.3); spaced(c,"COMMUNITY NATATORIUM",34,373,12,teal,1.8);
    label(c,"50 M FREESTYLE",686,374,13,cream,"600",sans,"right");
  }

  function grove(c) {
    const night="#342b42", wood="#49384e";
    box(c,0,0,720,390,night);
    for (let i=0;i<17;i++) {
      const x=236+i*31, crown=75+(i%4)*15;
      shape(c,`M${x-11} 390L${x+1} ${crown}L${x+8} ${crown-43}L${x+6} 250L${x+12} 390Z`,wood);
      shape(c,`M${x+3} ${crown+41}l-21 -52m22 43l22 -46`,null,wood,3);
    }
    shape(c,"M0 318Q125 285 227 301T444 290T720 276V390H0Z","#3d424c");
    shape(c,"M207 390Q349 311 464 318Q534 323 578 302Q545 326 478 329Q369 333 293 390Z","#62626a");
    for (let i=0;i<16;i++) {
      const x=240+(i*73)%471, y=58+(i*37)%193, r=2.3+(i%3)*1.7;
      oval(c,x,y,r+2,r+2,"#806155"); oval(c,x,y,r,r,"#e8c38f");
    }
    for (let i=0;i<18;i++) {
      const x=315+i*23, y=295+(i*19)%62;
      shape(c,`M${x} ${y+11}q1 -14 7 -20m-7 20q-2 -10 -9 -14`,null,"#35434a",2);
    }
  }
  function lantern(c) {
    const outline="#502f40", light="#f6c984";
    shape(c,"M493 102C490 63 554 46 573 98",null,"#eacfa2",5);
    shape(c,"M482 111Q487 102 498 99L568 94Q578 94 582 103L592 116L477 127Z","#763d43",outline,2.5);
    shape(c,"M482 121L587 112Q626 157 603 222Q595 245 581 254L502 261Q460 228 460 177Q459 145 482 121Z","#db8858",outline,3);
    shape(c,"M498 122Q468 182 518 259L566 254Q598 193 570 116Z",light);
    shape(c,"M506 120Q482 180 527 257M545 117Q567 186 553 256M575 116Q615 180 577 252",null,"#b56550",2.5);
    for (const d of ["M468 155Q527 163 599 141","M461 177Q523 189 605 163","M462 200Q526 210 606 186","M470 224Q533 230 601 210","M486 246Q540 250 589 232"]) {
      shape(c,d,null,"#b9664b",1.8);
    }
    shape(c,"M497 255L586 246L581 259L507 267Z","#803f46",outline,2);
    line(c,545,264,548,279,light,2.6);
    shape(c,"M548 277Q540 288 542 301L557 298Q559 287 548 277Z","#df8861",outline,1.8);
  }
  function branch(c,x,y,angle,scale) {
    c.save(); c.translate(x,y); c.rotate(angle); c.scale(scale,scale);
    shape(c,"M0 0Q58 -21 137 -8",null,"#223b3a",4.5);
    for (let i=0;i<6;i++) {
      const dx=16+i*20, yy=-6-Math.sin(i*.68)*6;
      c.save(); c.translate(dx,yy);
      shape(c,"M0 0Q-1 -21 -12 -31Q-21 -10 0 0Z","#3c6258","#263f3c",1.3);
      shape(c,"M6 0Q8 19 22 22Q24 6 6 0Z","#53766b","#263f3c",1.3);
      c.restore();
    }
    c.restore();
  }
  function lanternWalk(c,edition,target) {
    grove(c);
    if (edition==="ps" && target) {
      c.save();
      // Drawing the rendered background as one image softens its overlapping shapes as a single layer.
      c.filter="blur("+Math.max(4,c.canvas.width/720*6)+"px)";
      c.drawImage(c.canvas,0,0,c.canvas.width,c.canvas.height,0,0,720,390);
      c.restore();
    }
    function leaves() { branch(c,425,127,.29,1.03); branch(c,645,231,Math.PI+.18,.94); }
    if (edition==="ai" && !target) { lantern(c); leaves(); }
    else if (edition==="ai") { leaves(); lantern(c); }
    else lantern(c);
    // The event typography is on its own layer.
    spaced(c,"EVENING IN THE GROVE",33,52,13,"#edc693",2);
    line(c,34,68,270,68,"#987c7e",1);
    label(c,"Lantern",29,152,64,"#fae6bd","500",serif);
    label(c,"Walk",29,218,73,"#fae6bd","italic 500",serif);
    label(c,"An illuminated garden walk",35,258,18,"#e8cfc6","500");
    spaced(c,"DUSK TO NINE",35,316,13,"#eec693",2.1);
    box(c,0,354,720,36,"#342b42");
    line(c,34,355,686,355,"#9a7a7c",1);
    label(c,"Botanical Society",34,378,15,"#edd6bc","500");
    label(c,"WEST GATE",685,378,13,"#e9c99b","700",sans,"right");
  }

  function tomato(c,x,y,rx,ry,rot,red) {
    c.save(); c.translate(x,y); c.rotate(rot); c.scale(rx/43,ry/39);
    shape(c,"M0 -28C18 -45 43 -28 45 -7C49 17 24 41 2 39C-24 42 -46 22 -45 -1C-45 -28 -24 -42 -4 -30Z",red,"#773d37",1.8);
    shape(c,"M-17 -22Q-34 -14 -36 2M17 -24Q35 -14 35 5M33 13L29 20",null,"#f8ad7a",3);
    shape(c,"M0 -24L-17 -35L-9 -24L-22 -16L-4 -19L3 -11L7 -20L24 -21L11 -26L18 -35L4 -29L5 -42L0 -45Z","#376344");
    c.restore();
  }
  function kitchenGarden(c,edition,target) {
    const cream="#f7edcf", dark="#2f4b3c", orange="#b94939";
    box(c,0,0,720,390,cream);
    line(c,34,52,686,52,dark,1.5);
    spaced(c,"KITCHEN GARDEN",35,36,17,dark,2.8);
    label(c,"HARVEST RECIPE  /  SUMMER",685,35,13,dark,"600",sans,"right");
    box(c,35,74,295,240,"#dcdfb9");
    c.save(); c.beginPath(); c.rect(35,74,295,240); c.clip();
    for(let y=83;y<316;y+=16) for(let x=43;x<330;x+=16) oval(c,x+(y%32===3?3:0),y,.85,.85,"#a6b789");
    shape(c,"M30 307Q152 270 221 188T314 90",null,"#586e46",4.5);
    tomato(c,144,208,56,49,-.24,"#bd4c39"); tomato(c,225,180,46,42,.21,"#db6c46"); tomato(c,207,253,37,33,-.12,"#d85c3d");
    c.save(); c.translate(106,135); c.rotate(-.35);
    shape(c,"M0 0Q-29 -33 -58 -11Q-43 12 -12 16Z","#4d7752");
    shape(c,"M5 4Q23 -34 57 -32Q59 1 20 13Z","#3e684a");
    shape(c,"M-50 -8L39 -21",null,"#98a965",1.8); c.restore();
    c.restore();
    spaced(c,"FROM THE PATCH",354,101,12,orange,2);
    label(c,"Tomato",348,160,53,dark,"500",serif);
    label(c,"toast",350,213,57,dark,"italic 500",serif);
    line(c,353,234,685,234,"#9a9e7b",1.2);
    label(c,"Ripe tomatoes, torn basil,",355,261,18,dark,"500");
    label(c,"olive oil & sourdough.",355,287,18,dark,"500");
    line(c,34,332,686,332,dark,1.4);
    label(c,"Farm kitchen",35,363,18,dark,"italic 500",serif); spaced(c,"MAKES 4 TOASTS",517,362,12,orange,1.9);
    if(edition==="ai") {
      for(const x of [272,489]) {
        line(c,x,59,x,325,target?"#00b9d2":"#7c49b1",target?2:2.6);
        if(!target) { anchor(c,x,59); anchor(c,x,325); }
      }
    } else if(target) {
      for(const x of [36,240,258,462,480,684]) line(c,x,0,x,390,"#02b8d0",1.8);
    }
  }
  const scenes = {"bayou-field-guide":bayou,"roll-call":rollCall,"night-swim":nightSwim,"lantern-walk":lanternWalk,"kitchen-garden":kitchenGarden};
  function draw(c,id,edition,target) { scenes[id](c,edition,target); }
  return {projects,draw};
})();
