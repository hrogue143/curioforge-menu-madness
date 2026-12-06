"use strict";

// Five independent documents for the round of goal-only design briefs.
const TransferArtwork = (() => {
  const sans = '"Segoe UI", Arial, "Liberation Sans", sans-serif';
  const serif = 'Georgia, "Times New Roman", "Liberation Serif", serif';

  function fill(c, d, color) {
    c.fillStyle = color;
    c.fill(typeof d === "string" ? new Path2D(d) : d, "evenodd");
  }
  function stroke(c, d, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke(typeof d === "string" ? new Path2D(d) : d);
  }
  function rectangle(c, x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function circle(c, x, y, radius, color) {
    c.beginPath();
    c.arc(x, y, radius, 0, 2 * Math.PI);
    c.fillStyle = color;
    c.fill();
  }
  function label(c, value, x, y, size, color, weight = "600", family = sans) {
    c.font = weight + " " + size + "px " + family;
    c.fillStyle = color;
    c.fillText(value, x, y);
  }
  function tracked(c, value, x, y, size, spacing, color) {
    c.font = "700 " + size + "px " + sans;
    c.fillStyle = color;
    for (const char of value) {
      c.fillText(char, x, y);
      x += c.measureText(char).width + spacing;
    }
  }
  function anchors(c, points, size = 5) {
    c.fillStyle = "#f8fbff";
    c.strokeStyle = "#2259b5";
    c.lineWidth = 1;
    for (const [x,y] of points) {
      c.fillRect(x-size/2,y-size/2,size,size);
      c.strokeRect(x-size/2,y-size/2,size,size);
    }
  }
  function checkedArea(c, x, y, w, h) {
    rectangle(c,x,y,w,h,"#f5f6f6");
    c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip();
    c.fillStyle="#ced3d5";
    const cell = 12;
    for (let row=0; row*cell<h; row++) {
      for (let col=row%2; col*cell<w; col+=2) c.fillRect(x+col*cell,y+row*cell,cell,cell);
    }
    c.restore();
  }

  // A fictional yearbook portrait. The illustration is identical in both crops.
  function portrait(c) {
    const back = c.createLinearGradient(0,0,280,280);
    back.addColorStop(0,"#f8bd85"); back.addColorStop(1,"#d88c82");
    rectangle(c,0,0,280,280,back);
    circle(c,216,47,82,"#fbd19a");
    for (let i=0;i<7;i++) {
      stroke(c,"M"+(-35+i*12)+" 224Q50 166 49 72","#efb086",1);
    }
    const skin="#b76d51", light="#d98a66", shade="#965343", hair="#352e38";
    // Collar, shoulders, and neck.
    fill(c,"M24 281Q27 248 53 233Q68 224 103 216L116 204H165L179 215Q207 220 232 234Q253 247 261 281Z","#29454d");
    fill(c,"M107 212Q121 199 118 174L159 168Q155 196 170 211L161 230Q147 244 118 226Z",skin);
    fill(c,"M118 181Q137 202 159 183L161 174L118 166Z",shade);
    fill(c,"M103 211Q120 225 138 229Q155 227 171 209L181 215Q166 238 148 261L135 274L100 226Z","#f1d9ad");
    fill(c,"M100 210L116 218L138 269L110 250L98 231L86 233Z","#477076");
    fill(c,"M174 208L164 218L137 272L175 245L180 228L190 231Z","#476a70");
    stroke(c,"M59 242Q74 249 77 281M203 241Q192 257 190 281M111 238l18 28m38 -32 -16 26","#729296",1.4);
    // Hair mass, ears, facial planes.
    fill(c,"M77 110Q69 92 78 76Q73 63 84 54Q88 38 104 36Q110 26 126 26Q135 17 152 24Q166 18 181 28Q198 28 207 42Q221 49 221 67Q231 83 220 99Q225 116 205 129L190 155L86 151Z",hair);
    fill(c,"M91 123Q82 113 80 124Q78 139 91 149L103 151L102 130Z",skin);
    fill(c,"M187 121Q200 110 204 121Q205 139 189 149L178 147L180 128Z",light);
    fill(c,"M92 103Q103 78 124 72Q139 79 159 72Q176 84 187 103Q196 125 190 145Q184 166 168 178Q153 190 139 190Q121 188 106 173Q91 155 87 135Q84 120 92 103Z",skin);
    fill(c,"M138 82Q155 81 164 79Q177 91 185 103Q190 117 187 132Q183 151 172 163Q159 173 144 173Q130 168 127 153Q124 142 129 127Q135 113 132 99Z","#c47a58");
    fill(c,"M100 116Q105 108 116 109Q121 110 126 114Q117 111 109 114Z","#ce8663");
    fill(c,"M150 110Q164 101 177 109Q169 105 158 110Z",light);
    // Soft waves frame the face; fine strands follow the same curved locks.
    fill(c,"M82 115Q75 102 79 85Q83 62 104 51Q125 40 151 41Q185 40 202 64Q213 78 211 98L197 121L188 128L185 108Q180 92 172 81Q153 96 134 94Q148 87 153 80Q133 92 109 92Q100 99 95 114L92 135L86 128Z",hair);
    for (const d of [
      "M82 84Q85 60 110 52","M90 72Q103 51 122 49","M104 65Q115 43 138 41",
      "M120 60Q145 37 168 47","M137 62Q166 39 184 57","M156 63Q178 46 193 66",
      "M172 67Q190 61 200 80","M190 79Q204 89 199 106","M97 88Q112 86 124 76",
      "M128 83Q145 79 155 67","M89 98Q89 90 96 84","M80 63Q88 48 101 47"
    ]) stroke(c,d,"#55414a",2.4);
    // Brows, lids, irises, nose, and smile.
    stroke(c,"M100 120Q110 114 121 119M151 116Q163 108 175 115","#4d3434",3.4);
    fill(c,"M100 126Q110 120 121 125Q111 130 102 128Z","#e8c8a4");
    fill(c,"M151 122Q164 115 175 121Q163 128 153 124Z","#eed2ad");
    circle(c,111,125.2,2.75,"#362c2e"); circle(c,163.2,121.4,2.9,"#362c2e");
    stroke(c,"M100 126Q111 120 121 125M151 122Q163 115 175 121","#493334",1.65);
    stroke(c,"M137 123Q136 135 132 140Q133 144 140 144M141 145q4 -2 7 -1","#975444",1.8);
    fill(c,"M122 158Q130 154 138 155Q143 153 153 154Q145 165 135 166Q127 164 122 158Z","#935048");
    stroke(c,"M122 157Q136 161 153 154","#673c3b",1.45);
    stroke(c,"M130 169Q138 173 146 168","#d18868",1.4);
    circle(c,190,149,3.1,"#f6ce79");
    stroke(c,"M85 127q1 9 7 12M198 125q-1 8 -7 12","#8c5143",1.5);
  }
  function yearbook(c, edition, target) {
    const ink="#193940", green="#447e76";
    rectangle(c,0,0,720,390,"#f6efdf");
    tracked(c,"THE ANNUAL",43,39,14,2.6,ink);
    tracked(c,"CLASS OF 2027",512,39,12,1.8,ink);
    stroke(c,"M43 52H677M43 338H677",ink,1.3);
    rectangle(c,45,89,43,3,"#ce624b");
    label(c,"Senior",40,169,77,ink,"italic 500",serif);
    label(c,"Spotlight",40,237,74,ink,"600",serif);
    label(c,"Jordan Reyes",46,287,27,green,"700",sans);
    tracked(c,"YEARBOOK STAFF",47,311,11,2.1,ink);
    label(c,"Features",44,362,14,ink,"600");
    label(c,"44",655,362,14,ink,"700");
    const x=389, y=59, width=274, scale=width/280;
    c.save(); c.translate(x,y); c.scale(scale,scale);
    c.save(); c.beginPath();
    if (target) c.arc(140,140,132,0,2*Math.PI); else c.rect(0,0,280,280);
    c.clip(); portrait(c); c.restore();
    if (edition==="ai" && !target) {
      c.beginPath(); c.arc(140,140,132,0,2*Math.PI); c.strokeStyle="#2864b6"; c.lineWidth=1.3; c.stroke();
      anchors(c,[[8,140],[140,8],[272,140],[140,272]],5);
    }
    c.restore();
  }

  // Each path segment ends at a real type-outline anchor. The original letter
  // silhouettes and counters stay identical when the vector paths are revealed.
  const theatreLetters = {
    B:[60,"M 0 0 L 32 0 C 48 0 56 8 56 21 C 56 30 51 35 46 38 C 54 41 60 47 60 58 C 60 72 49 80 32 80 L 0 80 Z M 16 14 L 16 32 L 31 32 C 38 32 41 29 41 23 C 41 17 38 14 31 14 Z M 16 46 L 16 65 L 32 65 C 40 65 44 62 44 55 C 44 49 40 46 32 46 Z"],
    R:[64,"M 0 0 L 35 0 C 50 0 59 11 59 25 C 59 36 53 45 43 48 L 64 80 L 45 80 L 28 51 L 16 51 L 16 80 L 0 80 Z M 16 14 L 16 37 L 32 37 C 39 37 43 33 43 26 C 43 18 39 14 32 14 Z"],
    A:[68,"M 0 80 L 25 0 L 43 0 L 68 80 L 51 80 L 46 63 L 22 63 L 17 80 Z M 26 49 L 42 49 L 34 21 Z"],
    V:[66,"M 0 0 L 17 0 L 33 56 L 49 0 L 66 0 L 42 80 L 24 80 Z"],
    O:[66,"M 33 -1 C 53 -1 66 13 66 37 L 66 44 C 66 67 53 81 33 81 C 13 81 0 67 0 44 L 0 37 C 0 13 13 -1 33 -1 Z M 33 14 C 21 14 16 23 16 37 L 16 44 C 16 57 21 66 33 66 C 45 66 50 57 50 44 L 50 37 C 50 23 45 14 33 14 Z"]
  };
  const letters = Object.fromEntries(Object.entries(theatreLetters).map(([name,[width,d]]) => {
    const nodes=[];
    for(const segment of d.match(/[MLC][^MLCZ]*/g)) {
      const numbers=segment.slice(1).trim().split(/\s+/).map(Number);
      nodes.push(numbers.slice(-2));
    }
    return [name,{width,path:new Path2D(d),nodes}];
  }));
  function fourPoint(c,x,y,r,color) {
    c.save(); c.translate(x,y); c.scale(r,r);
    fill(c,"M0 -1Q.12 -.14 1 0Q.12 .14 0 1Q-.12 .14 -1 0Q-.12 -.14 0 -1Z",color);
    c.restore();
  }
  function theatre(c, edition, target) {
    const cream="#ffedc7", brass="#e8b16e", cherry="#922a43";
    rectangle(c,0,0,720,390,"#361d32");
    fill(c,"M15 17H705V373H15Z",cherry);
    // Cut-ticket framing and folded curtain edges.
    for (let y=45;y<367;y+=19) {
      circle(c,15,y,2.7,"#361d32"); circle(c,705,y,2.7,"#361d32");
    }
    fill(c,"M16 17H163Q136 64 108 95Q68 136 16 149Z M704 17H557Q582 64 612 95Q650 136 704 149Z","#722940");
    for (const d of ["M28 23Q39 68 22 106","M55 22Q60 65 37 117","M90 21Q85 64 61 106","M123 22Q113 63 90 89","M692 23Q681 68 698 106","M665 22Q660 65 683 117","M630 21Q635 64 659 106","M597 22Q607 63 630 89"]) stroke(c,d,"#a94351",2);
    stroke(c,"M32 32H688V358H32Z M39 39H681V351H39Z",brass,1);
    tracked(c,"STUDIO STAGE",264,91,19,3.9,cream);
    stroke(c,"M147 86H236M484 86H573",brass,1.3);
    fourPoint(c,248,85,5,brass); fourPoint(c,472,85,5,brass);
    c.save(); c.translate(90,126); c.scale(1.58,1.58);
    for (const key of "BRAVO") {
      const glyph=letters[key];
      fill(c,glyph.path,cream);
      if (target) { stroke(c,glyph.path,"#3162af",.87); anchors(c,glyph.nodes,2.9); }
      c.translate(glyph.width+4.5,0);
    }
    c.restore();
    if (!target) {
      stroke(c,"M89 256H633M636 127V255M632 127h8m-8 128h8","#9ac7ff",1.6);
    }
    stroke(c,"M98 286H622",brass,1);
    tracked(c,"A STUDENT REVUE",103,317,14,2,cream);
    tracked(c,"ADMIT ONE",514,317,13,1.9,cream);
  }

  // Price and item name are printed outside the flat color so the exact pixel
  // selection includes the same punched-hole shapes as the vector selection.
  const marketTags = [
    {name:"Zines",price:"$6",color:"red"}, {name:"Mugs",price:"$12",color:"blue"},
    {name:"Prints",price:"$8",color:"red"}, {name:"Pins",price:"$3",color:"gold"},
    {name:"Patches",price:"$5",color:"red"}, {name:"Cards",price:"$4",color:"blue"}
  ];
  const tagContour=new Path2D("M-60 -14L-44 -30H59V30H-44L-60 14Z");
  const tagCutout=new Path2D(tagContour);
  tagCutout.moveTo(-32,0);
  tagCutout.arc(-37,0,5,0,2*Math.PI);
  tagCutout.closePath();
  function market(c,edition,target) {
    const ink="#223b35",colors={red:"#cf5342",blue:"#398585",gold:"#d6a537"};
    rectangle(c,0,0,720,390,"#f6e8c4");
    rectangle(c,0,0,720,81,"#20493e");
    label(c,"Makers’ Market",32,54,42,"#f9e9ba","700",serif);
    tracked(c,"STUDENT SHOP",513,49,14,1.9,"#f9e9ba");
    const xs=[130,360,590], ys=[143,273];
    for(let row=0;row<2;row++) for(let col=0;col<3;col++) {
      const index=row*3+col, t=marketTags[index], x=xs[col], y=ys[row];
      c.save(); c.translate(x,y); fill(c,tagCutout,colors[t.color]);
      const selected=t.color==="red" && (target || (edition==="ai" && index===0));
      if (selected) {
        if (edition==="ai") {
          c.strokeStyle="#285ca9"; c.lineWidth=1.25; c.strokeRect(-60,-30,119,60);
          anchors(c,[[-60,-30],[59,-30],[59,30],[-60,30]],4.8);
        } else {
          stroke(c,tagCutout,"#fff",2.4); c.setLineDash([4,3]); stroke(c,tagCutout,"#202127",1.6); c.setLineDash([]);
        }
      }
      label(c,t.name,-61,58,18,ink,"700");
      c.textAlign="right"; label(c,t.price,59,58,17,ink,"600"); c.restore();
    }
    for (const d of ["M244 98V342","M475 98V342","M30 223H690","M30 349H690"]) stroke(c,d,"#b9ad85",.8);
    tracked(c,"SPRING EDITION",32,372,11,2,ink);
    label(c,"Handmade on campus",536,372,14,ink,"italic 500",serif);
  }

  const day = {paper:"#efa883",dark:"#1d493f",type:"#1d493f",record:"#286059",ring:"#56897a",gold:"#f5c95c",pale:"#ffe7b7",shade:"#a2653e",accent:"#b65145"};
  const dusk = {paper:"#b7a0cd",dark:"#292846",type:"#302948",record:"#484065",ring:"#79658d",gold:"#ef9b92",pale:"#f9d9aa",shade:"#9e6686",accent:"#724a83"};
  function trumpet(c,p) {
    c.save(); c.translate(355,204); c.rotate(-.16);
    // Leadpipe leads through the valves to a simple flaring bell.
    stroke(c,"M17 2H179Q199 2 221 -9",p.shade,15);
    stroke(c,"M17 0H179Q199 0 221 -11",p.gold,11);
    fill(c,"M177 -6Q223 -10 252 -48Q253 -23 260 -1Q265 19 272 31Q229 4 177 6Z",p.gold);
    fill(c,"M179 2Q234 -2 256 -26Q258 -11 263 3Q231 -4 211 3L179 7Z",p.shade);
    fill(c,"M250 -47Q252 -53 256 -47Q262 -26 269 -5Q277 19 274 30Q264 22 255 -9Q247 -36 250 -47Z",p.pale);
    stroke(c,"M18 -2H7L0 -7M4 -6L0 6M5 3H18",p.pale,3);
    // Draw the characteristic tubing loops, valve bodies, slides, and pinky hook.
    stroke(c,"M44 2H133Q150 2 150 17Q150 34 131 34H79Q60 34 60 19Q60 7 76 7H101",p.shade,9);
    stroke(c,"M44 1H133Q149 1 149 16Q149 31 131 31H79Q63 31 63 18Q63 8 76 8H101",p.gold,5);
    stroke(c,"M51 -5Q56 -19 64 -18",p.pale,3);
    for (const x of [79,98,117]) {
      rectangle(c,x-4,-18,9,38,p.shade);
      rectangle(c,x-3,-16,5.5,35,p.gold);
      stroke(c,"M"+x+" -18v-8",p.pale,2.2);
      rectangle(c,x-7,-29,14,4,p.pale);
      stroke(c,"M"+(x-4)+" 18h8",p.pale,2);
    }
    c.restore();
  }
  function jazzPoster(c,p) {
    rectangle(c,0,0,720,390,p.paper);
    // An LP catches the horn silhouette in the right half of the print.
    circle(c,518,159,139,p.record);
    c.save(); c.beginPath(); c.arc(518,159,139,0,Math.PI*2); c.clip();
    for(let r=48;r<142;r+=7) {
      c.beginPath(); c.arc(518,159,r,-1.57,.52); c.strokeStyle=p.ring; c.lineWidth=1.5; c.stroke();
      c.beginPath(); c.arc(518,159,r,1.7,2.74); c.stroke();
    }
    circle(c,518,159,43,p.accent); circle(c,518,159,5,p.paper); c.restore();
    for (const [x,y,r] of [[663,66,10],[357,119,6],[643,242,7]]) fourPoint(c,x,y,r,p.dark);
    trumpet(c,p);
    tracked(c,"CAMPUS JAZZ ENSEMBLE",37,43,14,2.6,p.type);
    stroke(c,"M36 57H302",p.type,1.3);
    label(c,"AFTER",32,152,73,p.type,"800");
    label(c,"HOURS",32,228,76,p.type,"800");
    tracked(c,"JAZZ NIGHT",40,268,17,3.8,p.type);
    rectangle(c,0,302,720,88,p.dark);
    label(c,"Friday at 7",38,350,32,p.pale,"italic 500",serif);
    tracked(c,"THE MUSIC HALL",419,340,16,2.3,p.pale);
    label(c,"Student concert series",420,365,14,p.pale,"500");
    stroke(c,"M383 322V369",p.ring,1.2);
  }
  function concert(c,edition,target) {
    if (edition==="ai") {
      jazzPoster(c,target ? dusk : day);
      return;
    }
    rectangle(c,0,0,720,390,"#313b45");
    const w=547.2,h=296.4,x=(720-w)/2,y=(390-h)/2,margin=26;
    if(target) checkedArea(c,x-margin,y-margin,w+margin*2,h+margin*2);
    c.save(); c.translate(x,y); c.scale(w/720,h/390); jazzPoster(c,day); c.restore();
  }

  const galleryNavy="#182b46", gallerySky="#b5d9f4", galleryWhite="#f3eddc";
  function galleryEmblem(c,x,y,scale) {
    c.save(); c.translate(x,y); c.scale(scale,scale);
    // Interlocking shutter blades surround a genuine transparent central opening.
    const bladeColors=["#4874ba","#79a4d0","#d6a144","#ffd28b","#527bb5","#334b81"];
    function polar(r,a) { return [Math.cos(a*Math.PI/180)*r,Math.sin(a*Math.PI/180)*r]; }
    for(let i=0;i<6;i++) {
      const a=-90+i*60;
      const points=[polar(74,a),polar(74,a+60),polar(24,a+113),polar(24,a+53)];
      c.beginPath(); c.moveTo(...points[0]);
      for(const point of points.slice(1)) c.lineTo(...point);
      c.closePath(); c.fillStyle=bladeColors[i]; c.fill();
    }
    stroke(c,"M-88 -46V-80H-52M52 -80H88V-46M88 46V80H52M-52 80H-88V46","#7699c5",4.6);
    c.restore();
  }
  function galleryCard(c) {
    rectangle(c,0,0,720,390,galleryNavy);
    stroke(c,"M23 23H697V367H23Z","#607698",1.4);
    tracked(c,"COMMUNITY ARTS",48,66,15,3,gallerySky);
    stroke(c,"M49 84H672",gallerySky,.9);
    label(c,"Open",45,181,77,galleryWhite,"500",serif);
    label(c,"Frame",45,256,77,galleryWhite,"500",serif);
    tracked(c,"PHOTO GALLERY",51,301,15,2.8,gallerySky);
    galleryEmblem(c,536,211,1.22);
    stroke(c,"M50 329H671","#607698",1.1);
    circle(c,54,345,2,"#e7b75d"); circle(c,63,345,2,"#e7b75d"); circle(c,72,345,2,"#e7b75d");
  }
  function cardAt(c,x,y,w) {
    c.save(); c.translate(x,y); c.scale(w/720,w/720); galleryCard(c); c.restore();
  }
  function gallery(c,edition,target) {
    if(edition==="ps") {
      rectangle(c,0,0,720,390,"#304052");
      label(c,target?"Open Frame.png":"Open Frame.psd",84,43,25,"#f3ede0","600");
      checkedArea(c,84,61,552,265);
      galleryEmblem(c,360,193,1.19);
      label(c,target?"PNG preview":"Gallery emblem",84,360,18,"#dfeaf1","500");
      c.textAlign="right"; label(c,"Transparency",636,360,16,"#c6d5e2","500"); c.textAlign="left";
      return;
    }
    rectangle(c,0,0,720,390,"#e4e7e7");
    if(!target) {
      label(c,"Open Frame",56,39,22,galleryNavy,"700");
      c.textAlign="right"; label(c,"Artboard 1",664,39,16,galleryNavy,"500"); c.textAlign="left";
      cardAt(c,61,58,598);
      return;
    }
    label(c,"Open Frame",38,44,25,galleryNavy,"700");
    c.textAlign="right"; label(c,"PNG exports",682,44,17,galleryNavy,"500"); c.textAlign="left";
    stroke(c,"M38 60H682","#9cabac",1.2);
    const small=200, large=400;
    cardAt(c,39,181,small);
    cardAt(c,281,181-small*390/720,large);
    label(c,"1× PNG",39,322,20,galleryNavy,"700");
    label(c,"2× PNG",281,322,20,galleryNavy,"700");
    label(c,"Open Frame.png",39,348,15,"#455665","500");
    label(c,"Open Frame@2x.png",281,348,15,"#455665","500");
  }

  const scenes={yearbook,theatre,market,concert,gallery};
  function draw(canvas,scene,edition,target) {
    if(!Object.hasOwn(scenes,scene)) return false;
    const c=canvas.getContext("2d");
    c.save();
    c.setTransform(canvas.width/720,0,0,canvas.height/390,0,0);
    c.clearRect(0,0,720,390);
    c.lineCap="round"; c.lineJoin="round"; c.textAlign="left"; c.textBaseline="alphabetic";
    scenes[scene](c,edition,Boolean(target));
    c.restore();
    return true;
  }
  return {draw};
})();
