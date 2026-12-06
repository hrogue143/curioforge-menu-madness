"use strict";

// All briefs use the same original postcard. Its editable parts are drawn separately.
const AlpineArtwork = (() => {
  const day = { paper: "#fff1d5", ink: "#163f40", coral: "#cb583b", sky: "#ee835f", haze: "#ffc789", sun: "#ffe6a1", far: "#bf7c76", farShade: "#a06570", rock: "#527675", shade: "#345d61", peak: "#f6d3a0", foothill: "#437d79", pine: "#245a57", dark: "#173f40", water: "#7eb3a0", light: "#f1cc8c" };
  const dusk = { paper: "#f0e8fa", ink: "#392b55", coral: "#b04f80", sky: "#9686c4", haze: "#ffc39e", sun: "#ffe3bf", far: "#ac86a1", farShade: "#896187", rock: "#78658b", shade: "#584668", peak: "#eed2d4", foothill: "#745879", pine: "#503d64", dark: "#382e50", water: "#a597bc", light: "#f1c3b2" };
  const glyphs = {
    A: [26, "M0 36 9 0H17L26 36H19L17.2 28H8.8L7 36Z M10.5 22H15.5L13 10Z", [[0,36],[9,0],[17,0],[26,36],[19,36],[17.2,28],[8.8,28],[7,36],[10.5,22],[15.5,22],[13,10]]],
    L: [22, "M0 0H7V29H22V36H0Z", [[0,0],[7,0],[7,29],[22,29],[22,36],[0,36]]],
    P: [24, "M0 0H15Q24 0 24 10V13Q24 23 15 23H7V36H0Z M7 6V17H14Q17 17 17 13V10Q17 6 14 6Z", [[0,0],[15,0],[24,10],[24,13],[15,23],[7,23],[7,36],[0,36],[7,6],[7,17],[14,17],[17,13],[17,10],[14,6]]],
    I: [8, "M0 0H8V36H0Z", [[0,0],[8,0],[8,36],[0,36]]],
    N: [25, "M0 36V0H7L18 21V0H25V36H18L7 15V36Z", [[0,36],[0,0],[7,0],[18,21],[18,0],[25,0],[25,36],[18,36],[7,15],[7,36]]],
    E: [23, "M0 0H23V7H7V14H20V21H7V29H23V36H0Z", [[0,0],[23,0],[23,7],[7,7],[7,14],[20,14],[20,21],[7,21],[7,29],[23,29],[23,36],[0,36]]],
    S: [23, "M22 4 19 10Q16 6 11 6Q7 6 7 10Q7 13 13 15Q23 18 23 26Q23 36 11 36Q4 36 0 32L3 26Q7 30 11 30Q16 30 16 26Q16 23 10 21Q0 18 0 10Q0 0 11 0Q18 0 22 4Z", [[22,4],[19,10],[11,6],[7,10],[13,15],[23,26],[11,36],[0,32],[3,26],[11,30],[16,26],[10,21],[0,10],[11,0]]]
  };
  for (const glyph of Object.values(glyphs)) glyph[1] = new Path2D(glyph[1]);
  let grainTile;

  function seeded(seed) {
    return () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function path(c, shape, color, wire = false, width = .9) {
    const p = new Path2D(shape);
    if (wire) {
      c.strokeStyle = "#314543"; c.lineWidth = width; c.stroke(p);
    } else { c.fillStyle = color; c.fill(p); }
  }
  function line(c, shape, color, width = 1) {
    c.strokeStyle = color; c.lineWidth = width; c.stroke(new Path2D(shape));
  }
  function disk(c, x, y, radius, color, wire = false) {
    c.beginPath(); c.arc(x, y, radius, 0, Math.PI * 2);
    if (wire) { c.strokeStyle = "#314543"; c.lineWidth = .9; c.stroke(); }
    else { c.fillStyle = color; c.fill(); }
  }
  function text(c, value, x, y, size, color, weight = 650) {
    c.fillStyle = color;
    c.font = weight + " " + size + "px 'Segoe UI', Arial, sans-serif";
    c.fillText(value, x, y);
  }
  function spaced(c, value, x, y, size, space, color, wire = false) {
    c.font = "700 " + size + "px 'Segoe UI', Arial, sans-serif"; c.fillStyle = color;
    c.strokeStyle = color; c.lineWidth = .6;
    for (const char of value) {
      if (wire) c.strokeText(char,x,y); else c.fillText(char,x,y);
      x += c.measureText(char).width + space;
    }
  }
  function grain(c, x, y, w, h) {
    if (!grainTile) {
      grainTile = document.createElement("canvas");
      grainTile.width = grainTile.height = 88;
      const g = grainTile.getContext("2d"), rand = seeded(79);
      for (let n = 0; n < 690; n++) {
        g.fillStyle = rand() > .45 ? "rgba(67,42,32,.095)" : "rgba(255,245,214,.16)";
        g.fillRect(rand()*88, rand()*88, .45+rand()*1.1, .4+rand());
      }
    }
    c.fillStyle = c.createPattern(grainTile, "repeat"); c.fillRect(x,y,w,h);
  }
  function pine(c, x, y, h, color, wire) {
    c.save(); c.translate(x,y); c.scale(h/42,h/42);
    path(c,"M0 -42 -3.2 -34 -1.9 -34 -5.8 -27 -3.8 -27 -8.1 -20 -5.5 -20 -10.2 -12 -7 -13 -12 -5 -1.5 -6 -1.5 0 1.5 0 1.5 -6 11.5 -5 6.8 -13 10 -12 5.6 -20 8.2 -19 3.8 -27 5.8 -26 1.8 -34 3.2 -33Z",color,wire,1);
    c.restore();
  }
  function landscape(c,p,wire = false) {
    c.save();
    c.beginPath(); c.rect(0,0,340,340); c.clip();
    const sky = c.createLinearGradient(0,0,0,245);
    sky.addColorStop(0,p.sky); sky.addColorStop(1,p.haze);
    c.fillStyle = wire ? "#faf8f2" : sky; c.fillRect(0,0,340,340);
    disk(c,208,85,39,p.sun,wire);
    const skyLine = wire ? "#667a70" : p.haze;
    line(c,"M36 80q15 -12 27 -6q13 -15 28 -5q11 -3 22 5M238 59q7 -6 16 -6q11 -11 23 -4q10 -3 19 4",skyLine,2);
    line(c,"M49 83h42m150 -23h29",skyLine,1.4);
    path(c,"M-10 173 26 147 42 149 69 129 84 136 109 111 126 121 150 99 177 128 199 108 218 126 243 98 259 110 286 85 314 115 345 100V240H-10Z",p.far,wire);
    path(c,"M226 141 285 85 275 109 291 107 313 129 345 109V187Z",p.farShade,wire);
    path(c,"M-4 201 18 177 39 184 64 158 85 160 106 127 116 130 139 94 152 118 164 111 187 149 201 137 226 163 244 160 266 182 284 168 299 174 319 156 345 177V252H-4Z",p.rock,wire);
    path(c,"M68 172 104 132 115 136 139 94 130 129 118 146 116 158 101 172 95 189Z",p.shade,wire);
    path(c,"M140 95 152 118 163 111 188 149 204 140 222 163 211 159 197 167 179 151 173 153 160 135 150 134Z",p.shade,wire);
    path(c,"M120 124 139 94 153 119 163 111 177 134 163 122 155 129 145 118 139 115 134 124 134 118 128 124Z",p.peak,wire);
    path(c,"M-3 192Q43 172 79 194Q96 198 126 188Q157 178 182 188Q223 205 246 193Q282 170 311 181L343 162V267H-3Z",p.foothill,wire);
    for (const detail of ["M71 171l15 -9 9 -12","M109 174l11 -19 6 -4","M152 154l14 14 9 1","M182 170l10 6","M246 178l14 9","M277 125l8 -8"]) line(c,detail,wire?"#55655e":p.peak,1);
    path(c,"M-4 211Q32 197 58 199Q87 202 111 212Q141 222 171 218Q201 210 221 215Q259 222 291 200Q314 190 345 194V266H-4Z",p.pine,wire);
    const rand = seeded(481);
    for (let i=0;i<75;i++) {
      const x=i*4.8-5, y=209+Math.sin((x-74)/56)*7+Math.sin(x/32)*4;
      pine(c,x,y,5+rand()*10,p.pine,wire);
    }
    path(c,"M-4 216Q60 210 107 222Q152 232 204 222Q241 218 292 207L344 202V345H-4Z",p.water,wire);
    for (let i=0;i<46;i++) {
      const y=223+rand()*111, x=12+rand()*295;
      line(c,"M"+x+" "+y+"h"+(4+rand()*(8+(y-223)*.16)),wire?"#75847d":(i%3?p.light:p.pine),i%3?1.2:.75);
    }
    path(c,"M-4 186Q32 207 58 218Q74 227 104 231L129 236Q106 236 83 232Q61 228 45 229Q15 232 -4 242Z",p.dark,wire);
    path(c,"M345 185Q321 193 298 210Q289 217 270 221L238 229Q268 224 287 226Q313 226 346 216Z",p.pine,wire);
    for (let i=0;i<15;i++) {
      const x=rand()*92, y=198+x*.36;
      pine(c,x,y,10+rand()*24,p.dark,wire);
    }
    path(c,"M-5 269Q21 255 48 260Q63 261 79 267Q66 270 48 272Q26 276 -5 289Z",p.pine,wire);
    path(c,"M347 245Q323 232 299 242Q281 255 258 262Q274 263 286 261Q269 270 245 278Q281 276 304 266Q326 257 347 260Z",p.dark,wire);
    for (let i=0;i<10;i++) {
      const x=285+rand()*60, y=250-(x-285)*.19; pine(c,x,y,14+rand()*37,p.dark,wire);
    }
    path(c,"M-6 285Q21 271 48 275Q72 278 91 292Q107 302 146 301Q120 306 91 313Q57 321 47 343H-6Z",p.dark,wire);
    pine(c,20,283,91,p.dark,wire); pine(c,45,283,64,p.dark,wire); pine(c,70,291,42,p.dark,wire);
    path(c,"M346 278Q311 283 291 297Q267 315 223 324Q208 326 184 343H346Z",p.dark,wire);
    pine(c,302,300,66,p.dark,wire); pine(c,323,295,89,p.dark,wire);
    line(c,"M89 75q4 -2 8 3q3 -5 8 -5m-39 12q3 -2 6 2q2 -4 6 -4m188 4q3 -2 6 2q3 -4 6 -3",p.dark,1.5);
    if (!wire) grain(c,0,0,340,340);
    c.restore();
  }
  function anchors(c, points, size) {
    c.fillStyle = "#eef4ff"; c.strokeStyle = "#235dc3"; c.lineWidth = .8;
    for (const [x,y] of points) {
      c.fillRect(x-size/2,y-size/2,size,size); c.strokeRect(x-size/2,y-size/2,size,size);
    }
  }
  function word(c,value,x,y,scale,color,outlined,wire = false) {
    c.save(); c.translate(x,y); c.scale(scale,scale);
    for (const letter of value) {
      const [advance, shape, points] = glyphs[letter];
      if (wire) { c.strokeStyle=color; c.lineWidth=.53; c.stroke(shape); }
      else { c.fillStyle=color; c.fill(shape,"evenodd"); }
      if (outlined) {
        c.strokeStyle="#4680d4"; c.lineWidth=.7; c.stroke(shape); anchors(c,points,2.6);
      }
      c.translate(advance+3.4,0);
    }
    c.restore();
  }
  function compass(c,x,y,p,wire = false) {
    c.save(); c.translate(x,y);
    line(c,"M-14 0h28M0 -15v30",p.ink,.8);
    path(c,"M0 -19 4 -4 0 0 -4 -4Z M19 0 4 4 0 0 4 -4Z M0 19 -4 4 0 0 4 4Z M-19 0 -4 -4 0 0 -4 4Z",p.coral,wire);
    disk(c,0,0,2.2,p.ink,wire); c.restore();
  }
  function patch(c,p,mode,app,target) {
    const wire = mode === "outline" && target;
    const rectangular = mode === "clip" && !target;
    c.save(); c.translate(28,25);
    if (mode === "transform" && target) { c.translate(170,170); c.rotate(-.25); c.scale(.74,.74); c.translate(-170,-170); }
    if (mode === "shadow" && target) {
      c.save(); c.shadowColor="rgba(25,40,37,.6)"; c.shadowBlur=19; c.shadowOffsetX=12; c.shadowOffsetY=13;
      disk(c,170,170,154,p.paper); c.restore();
    }
    c.save();
    if (!rectangular) { c.beginPath(); c.arc(170,170,154,0,Math.PI*2); c.clip(); }
    if (mode === "blur" && target) {
      c.filter="blur(6px)"; c.translate(-7,-7); c.scale(1.042,1.042);
    }
    landscape(c,p,wire); c.restore();
    if (rectangular && app === "ai") {
      c.lineWidth=1.4; c.strokeStyle="#4464d0"; c.strokeRect(0,0,340,340);
      anchors(c,[[0,0],[340,0],[340,340],[0,340]],5);
      c.lineWidth=2; c.strokeStyle="#4464d0"; c.beginPath(); c.arc(170,170,154,0,Math.PI*2); c.stroke();
      anchors(c,[[16,170],[170,16],[324,170],[170,324]],5);
    }
    if (mode === "transform" && target) {
      c.lineWidth=1.7; c.strokeStyle="#387bba"; c.strokeRect(16,16,308,308);
      anchors(c,[[16,16],[170,16],[324,16],[324,170],[324,324],[170,324],[16,324],[16,170]],6);
    }
    c.restore();
  }
  function postcard(c,mode,app,target) {
    const p = mode === "recolor" && target ? dusk : day;
    const wire = mode === "outline" && target;
    c.fillStyle=wire?"#fbfaf6":p.paper; c.fillRect(0,0,720,390);
    if (!wire) grain(c,0,0,720,390);
    patch(c,p,mode,app,target);
    if (wire) {
      c.save(); c.strokeStyle="#334942"; c.lineWidth=1; c.strokeRect(399,96,48,3); c.restore();
    } else { c.fillStyle=p.coral; c.fillRect(399,96,48,3); }
    spaced(c,"TRAIL CLUB",399,76,13,3,p.ink,wire);
    compass(c,653,72,p,wire);
    const vectors = mode === "letters" && target;
    word(c,"ALPINE",397,121,1.73,p.ink,vectors,wire);
    word(c,"PASS",397,196,1.73,p.ink,vectors,wire);
    if (mode === "letters" && !target) {
      line(c,"M395 187h256m-256 76h181","#3b69bd",1.1);
      line(c,"M582 195v67m-4 -67h8m-8 67h8","#2c62b5",1.5);
    }
    line(c,"M399 287h260",p.ink,1.1);
    spaced(c,"SIERRA NEVADA",399,317,12,2.9,p.ink,wire);
    path(c,"M632 318l9 -13 7 9 4 -5 7 9Z",p.coral,wire);
  }
  function checker(c,x,y,w,h) {
    c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip();
    c.fillStyle="#f7f7f5"; c.fillRect(x,y,w,h); c.fillStyle="#dbdcd8";
    for(let row=0;row<h/12;row++) for(let col=row%2;col<w/12;col+=2) c.fillRect(x+col*12,y+row*12,12,12);
    c.restore();
  }
  function markers(c,app,target) {
    c.fillStyle=day.paper; c.fillRect(0,0,720,390); grain(c,0,0,720,390);
    spaced(c,"ALPINE PASS",38,49,15,3,day.ink);
    line(c,"M38 65h644",day.ink,1); spaced(c,"TRAIL MARKERS",478,49,13,2,day.ink);
    const colors=[day.coral,"#2b6965","#dfa442","#2b6965",day.coral,"#dfa442",day.coral,"#2b6965"];
    const shapes=["M0 -36 29 -17 29 16 0 35 -29 16 -29 -17Z","M0 -35 32 25H-32Z","M0 -38 34 0 0 38 -34 0Z"];
    colors.forEach((color,i) => {
      const x=112+(i%4)*163, y=148+Math.floor(i/4)*132;
      c.save(); c.translate(x,y);
      const shape=new Path2D(shapes[i%shapes.length]);
      c.fillStyle=color; c.fill(shape);
      line(c,"M-13 10 0 -12 13 10M-5 0l5 2 4 -3",day.paper,2.4);
      if (color===day.coral && (target || (app==="ai" && i===0))) {
        if (app==="ai") {
          c.strokeStyle="#2f63b8"; c.lineWidth=1.5; c.strokeRect(-37,-42,74,84);
          anchors(c,[[-37,-42],[37,-42],[37,42],[-37,42]],5);
        } else {
          c.lineWidth=3; c.strokeStyle="#fff"; c.stroke(shape); c.setLineDash([5,4]); c.strokeStyle="#211e29"; c.stroke(shape);
          c.setLineDash([]);
        }
      }
      c.restore();
    });
  }
  function smallPoster(c,x,y,w) {
    c.save(); c.translate(x,y); c.scale(w/720,w/720); postcard(c,"base","ai",true); c.restore();
  }
  function panel(c,title,rows) {
    const x=407,y=72,w=255,h=41+rows.length*37;
    c.save(); c.shadowColor="#19122344"; c.shadowBlur=15; c.shadowOffsetY=6; c.fillStyle="#333039"; c.fillRect(x,y,w,h); c.restore();
    c.fillStyle="#25232a"; c.fillRect(x,y,w,38); text(c,title,x+14,y+25,16,"#f6f5f9",680);
    rows.forEach((row,i)=>{
      const by=y+39+i*37; c.fillStyle=i===rows.length-1?"#51495b":"#3b3741"; c.fillRect(x+1,by,w-2,35);
      text(c,row,x+14,by+23,15,"#edeaf1",500);
    });
  }
  function panelArt(c,mode,target) {
    if (mode === "history") {
      postcard(c,"base","ps",true);
      if (target) panel(c,"History",["Open","Create Clipping Mask","Gaussian Blur"]);
      return;
    }
    c.fillStyle=day.paper; c.fillRect(0,0,720,390); grain(c,0,0,720,390);
    spaced(c,"TRAIL MARKER",45,58,17,3,day.ink);
    disk(c,165,183,76,day.coral); path(c,"M164 88 284 288H47Z",day.pine);
    c.strokeStyle="#396ac1"; c.lineWidth=1.4; c.strokeRect(46,87,239,202);
    anchors(c,[[46,87],[285,87],[285,289],[46,289]],6);
    if (target) {
      c.fillStyle="#34313a"; c.fillRect(407,75,252,170); c.fillStyle="#27242c"; c.fillRect(407,75,252,38);
      text(c,"Pathfinder",422,101,17,"#faf7fe",670); text(c,"Shape Modes",422,145,14,"#ded9e5",580);
      for(let i=0;i<4;i++) {
        const x=424+i*54; c.fillStyle=i===0?"#5c5169":"#3e3945"; c.fillRect(x,158,43,39);
        c.fillStyle="#e4deeb"; c.fillRect(x+8,168,13,13); c.strokeStyle="#b3aabd"; c.lineWidth=2; c.strokeRect(x+16,175,13,13);
      }
      text(c,"Unite",425,223,14,"#f5effc",610);
    }
  }
  function draw(canvas,task,edition,target) {
    const c=canvas.getContext("2d");
    c.setTransform(canvas.width/720,0,0,canvas.height/390,0,0);
    c.clearRect(0,0,720,390); c.save(); c.lineJoin="round"; c.lineCap="round";
    switch (task.art) {
      case "markers": markers(c,edition,target); break;
      case "history":
      case "pathfinder": panelArt(c,task.art,target); break;
      case "canvas":
        c.fillStyle="#494650"; c.fillRect(0,0,720,390);
        if (target) checker(c,54,11,612,368);
        smallPoster(c,94,51,532);
        break;
      case "scales":
        if (!target) { postcard(c,"base",edition,true); break; }
        c.fillStyle="#e7e5ed"; c.fillRect(0,0,720,390);
        smallPoster(c,24,150,200); smallPoster(c,270,96,400);
        text(c,"1× PNG",24,294,18,day.ink); text(c,"2× PNG",270,350,18,day.ink);
        break;
      case "png":
        checker(c,0,0,720,390);
        c.save(); c.translate(167,5); patch(c,day,"base",edition,true); c.restore();
        c.fillStyle="#32313a"; c.fillRect(0,352,720,38);
        text(c,target?"Alpine Pass.png":"Alpine Pass.psd",20,377,16,"#faf8fd");
        break;
      default: postcard(c,task.art,edition,target);
    }
    c.restore();
  }
  return { draw };
})();
