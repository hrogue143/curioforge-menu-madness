"use strict";

const ProjectPackC = (() => {
  const projects = [
    {
      id: "press-pass", file: "Press Pass",
      ai: {
        title: "Add the newsroom mark to the press pass.",
        brief: "The badge is ready for the supplied Dispatch Mark.ai file. Add it to the empty mark area and keep it linked so a future revision of the source can update this badge.",
        path: ["File","Place"], hint: "Look for the file command that brings another document into the open artwork. Its dialog has a Link option.",
        why: "File › Place lets you choose Dispatch Mark.ai, enable Link, and position the artwork on the badge.",
        before: "The four registration corners on the right mark an empty space.", target: "The Dispatch sun-and-nib emblem fills the marked space."
      },
      ps: {
        title: "Give the press pass a self-contained newsroom mark.",
        brief: "Bring Dispatch Mark.ai from disk into the open badge as a Smart Object. This PSD needs to keep its own copy of the logo when the source file is moved.",
        path: ["File","Place Embedded"], hint: "Find the file command that stores the placed artwork inside the Photoshop document.",
        why: "Place Embedded adds the logo as an embedded Smart Object. Position it between the registration corners and commit the placement.",
        before: "The badge has an empty space for the newsroom mark.", target: "The placed Dispatch emblem appears at the right of the badge."
      }
    },
    {
      id: "eastbound-transit", file: "Eastbound Transit",
      ai: {
        title: "Inspect the transit line’s stroke settings.",
        brief: "The blue route on the map is selected. Open the panel that puts its weight, cap style, and dash spacing together so the map editor can inspect them.",
        path: ["Window","Stroke"], hint: "Look among the workspace panels for the one that controls the appearance of a path’s line.",
        why: "The Stroke panel exposes weight, caps, corners, and dash controls. The panel opens beside the unchanged map.",
        before: "The route map is open with the blue line selected.", target: "The Stroke panel shows the line controls beside the same map."
      },
      ps: {
        title: "Check the tonal range of the transit map.",
        brief: "The print editor wants a graph of how often each brightness level occurs across the open map. Bring up the dedicated workspace panel to inspect it.",
        path: ["Window","Histogram"], hint: "Find the panel that plots the number of pixels at each level from shadows to highlights.",
        why: "The Histogram panel displays the distribution of tones. In Expanded View, its Channel menu can display Luminosity.",
        before: "The Eastbound route map is open on its own.", target: "A luminosity histogram appears beside the unchanged map."
      }
    },
    {
      id: "cut-paper", file: "Cut Paper Workshop",
      ai: {
        title: "Punch a window through the paper disc.",
        brief: "Two concentric vector circles are selected above the striped paper. Their paths run in opposite directions. Combine them into one editable shape so the actual stripes show through its center.",
        path: ["Object","Compound Path","Make"], hint: "Look for the object command that makes a single path object from several component paths.",
        why: "Making a compound path turns the inner component into a hole. The striped paper beneath shows through the opening.",
        before: "An ivory circle covers the middle of a golden disc.", target: "The paper stripes show through the center of the golden ring."
      },
      ps: {
        title: "Isolate a narrow band around the paper disc.",
        brief: "The whole golden disc is selected on a pixel layer. Change the selection to a 16-pixel-wide band centered on its existing edge, ready for the next edit.",
        path: ["Select","Modify","Border"], hint: "Find the selection modification that creates a band on both sides of the current boundary.",
        why: "Border replaces the existing selection with a band centered on its edge. The two selection boundaries mark the band’s inner and outer limits.",
        before: "One selection boundary encloses the entire golden disc.", target: "Two selection boundaries enclose a narrow band around the disc’s original edge."
      }
    },
    {
      id: "whistle-stop", file: "Whistle Stop",
      ai: {
        title: "Gather the depot signs with matching line weights.",
        brief: "The Tickets outline is selected. Add every sign outline with its exact stroke thickness to the selection, including the ones printed in different colors.",
        path: ["Select","Same","Stroke Weight"], hint: "Use the selected outline as a sample. Match the thickness of its stroke.",
        why: "Select › Same › Stroke Weight finds objects whose stroke weight matches the sample, regardless of their stroke color.",
        before: "Only the navy Tickets outline is selected.", target: "Tickets, Express, and Depot are selected. Their stroke weights match."
      },
      ps: {
        title: "Protect the sign and work on the station wall.",
        brief: "The depot sign is already selected. Switch the selection to everything around the sign in one step so the wall can be edited.",
        path: ["Select","Inverse"], hint: "Look for the selection command that exchanges the selected and unselected areas.",
        why: "Inverse selects the surrounding pixels. The outer canvas boundary and the edge of the excluded sign both appear as selection edges.",
        before: "The selection follows only the outer edge of the station sign.", target: "The sign is excluded. A second selection edge runs around the whole image."
      }
    },
    {
      id: "ink-bloom", file: "Ink Bloom",
      ai: {
        title: "Give the botanical press seal a scalloped rim.",
        brief: "The circular printer’s seal is selected. Give it an evenly rippled edge with smooth peaks and valleys. The designer needs to adjust the ridge size and count later.",
        path: ["Effect","Distort & Transform","Zig Zag"], hint: "Find the live distortion that offers ridges per segment and a choice of Smooth or Corner points.",
        why: "Zig Zag with Smooth points creates an adjustable wave along the original circular path.",
        before: "The rose-colored printer’s seal has a plain circular edge.", target: "Smooth, evenly spaced scallops run around that same seal."
      },
      ps: {
        title: "Make a contour study of the botanical illustration.",
        brief: "The flat-color botanical plate is on its own active pixel layer. Use the one-step stylizing filter that detects strong color transitions and emphasizes their edges on a light ground.",
        path: ["Filter","Stylize","Find Edges"], hint: "Look among the stylizing filters for an edge detector with no settings dialog.",
        why: "Find Edges emphasizes transitions between neighboring colors. Flat regions become light while boundaries form the contour study.",
        before: "The botanical plate shows solid green leaves and coral petals.", target: "The plate shows colored contours on a pale ground. The print title and seal keep their original colors."
      }
    }
  ];

  const {rect, circle, line, path, text} = ProjectInk;
  const sans = 'Arial, "Liberation Sans", sans-serif';
  const serif = 'Georgia, "Times New Roman", serif';
  const mono = 'Consolas, "Liberation Mono", monospace';
  const tau = Math.PI * 2;

  function createShape(draw) {
    const p = new Path2D();
    draw(p);
    return p;
  }
  function roundPath(x, y, w, h, radius) {
    return createShape(p => p.roundRect(x, y, w, h, radius));
  }
  function paint(c, p, fill, stroke, width = 1) {
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p); }
  }
  function diskPath(x, y, radius) {
    return createShape(p => p.arc(x, y, radius, 0, tau));
  }
  function poly(points) {
    return createShape(p => {
      p.moveTo(...points[0]);
      points.slice(1).forEach(pt => p.lineTo(...pt));
      p.closePath();
    });
  }
  function type(c, value, x, y, size, color, weight = 600, family = sans, align = "left") {
    const fontWeight = typeof weight === "number" ? Math.round(weight / 100) * 100 : weight;
    text(c, value, x, y, size, color, fontWeight, family, align);
  }
  function spaced(c, value, x, y, size, color, tracking = 2) {
    c.save();
    c.font = '700 ' + size + 'px ' + sans;
    c.textAlign = "left"; c.fillStyle = color;
    for (const ch of value) {
      c.fillText(ch, x, y);
      x += c.measureText(ch).width + tracking;
    }
    c.restore();
  }
  function strokeDashed(c, p, color, width, dash, offset = 0) {
    c.save(); c.setLineDash(dash); c.lineDashOffset = offset;
    paint(c, p, null, color, width); c.restore();
  }
  function marchingAnts(c, p) {
    paint(c, p, null, "#1c2226", 2.3);
    strokeDashed(c, p, "#fffaf3", 1.9, [5,5]);
  }
  function selectionSquare(c, x, y, size = 4.6) {
    rect(c,x-size/2,y-size/2,size,size,"#f8fcff");
    c.strokeStyle="#155cba"; c.lineWidth=1; c.strokeRect(x-size/2,y-size/2,size,size);
  }
  function selectRing(c,x,y,r) {
    paint(c,diskPath(x,y,r),null,"#326ed1",1.2);
    for (const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]) selectionSquare(c,x+dx*r,y+dy*r);
  }

  function pressPortrait(c,x,y) {
    c.save(); c.translate(x,y);
    rect(c,0,0,126,139,"#83b7b1");
    c.save(); c.beginPath(); c.rect(0,0,126,139); c.clip();
    for (let i=-100;i<225;i+=18) line(c,i,0,i+112,139,"#98c5bc",1.9);
    path(c,"M8 143C10 116 29 110 47 106L79 106C100 112 118 114 122 142Z","#28494c");
    path(c,"M47 106L55 130L66 123L76 131L84 108L73 102L55 103Z","#ece0bc");
    path(c,"M54 91L72 89L75 108Q66 119 55 108Z","#ab6e55");
    path(c,"M37 60Q37 32 61 28Q86 26 94 56L90 76Q88 99 67 105Q49 99 43 86Z","#d7916e");
    path(c,"M36 66Q29 52 35 43Q29 31 38 26Q38 15 52 17Q59 6 72 14Q88 9 92 24Q107 27 99 43L95 68L88 66L84 45Q71 48 60 35Q53 48 41 50L41 66Z","#343539");
    paint(c,roundPath(43,61,19,11,4),null,"#394046",2);
    paint(c,roundPath(69,61,18,11,4),null,"#394046",2);
    line(c,62,65,69,65,"#394046",1.9);
    path(c,"M64 67L61 79L67 79M56 86Q64 90 73 85",null,"#945844",1.7);
    c.restore(); c.restore();
  }
  function dispatchEmblem(c,x,y) {
    c.save(); c.translate(x,y);
    const navy="#174955", red="#cc533d";
    for (let i=0;i<16;i++) {
      const a=tau*i/16;
      line(c,Math.cos(a)*36,Math.sin(a)*36,Math.cos(a)*45,Math.sin(a)*45,navy,i%2?1.7:3.1);
    }
    paint(c,diskPath(0,0,31),null,navy,2.5);
    c.rotate(.28);
    path(c,"M0 -25L15 1L4 18L0 24L-4 18L-15 1Z",red);
    circle(c,0,3,3,"#faf1d4"); line(c,0,5,0,24,"#faf1d4",2);
    c.restore();
  }
  function press(c,edition,target) {
    const blue="#12444d", paper="#f8efd7", teal="#a4c5b9";
    rect(c,0,0,720,390,blue);
    c.save(); c.setLineDash([2,7]);
    for (let i=-350;i<770;i+=14) line(c,i,0,i+280,390,"#26616a",1.1);
    c.restore();
    paint(c,roundPath(39,33,645,330,10),"#062e38");
    paint(c,roundPath(35,28,645,330,10),paper);
    c.save(); c.clip(roundPath(35,28,645,330,10));
    rect(c,35,28,645,48,"#c34f39"); rect(c,35,28,13,330,"#ddaa52");
    type(c,"The Parish Dispatch",62,62,30,"#ffefd5",700,serif);
    type(c,"FIELD CREDENTIAL",652,60,16,"#ffe9bf",700,mono,"right");
    rect(c,326,31,66,6,"#1c484c"); rect(c,331,32,56,2,"#0a3339");
    pressPortrait(c,73,110);
    type(c,"FIELD STAFF",73,276,16,blue,700,mono);
    line(c,220,102,220,279,"#c4b993",1.4);
    spaced(c,"NEWSROOM ACCESS",243,120,13,blue,2);
    type(c,"PRESS",239,183,71,blue,800);
    line(c,243,197,459,197,"#c7553b",3);
    type(c,"Alex Morgan",242,233,31,blue,700,serif);
    type(c,"Photo desk",244,260,20,blue,500);
    const x=569,y=181,w=55,g=13;
    for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
      const cx=x+sx*w,cy=y+sy*w;
      line(c,cx,cy,cx-sx*g,cy,"#75958c",1.8); line(c,cx,cy,cx,cy-sy*g,"#75958c",1.8);
    }
    if(target) dispatchEmblem(c,x,y);
    type(c,"PRESS OFFICE",x,258,13,blue,700,mono,"center");
    rect(c,48,296,632,62,teal);
    spaced(c,"THE PARISH DISPATCH",73,331,13,blue,1.7);
    type(c,"P–1048",366,331,18,blue,700,mono);
    const bars=[2,1,3,1,2,4,1,3,2,1,4,2,1,2,4,1,3,1,2,3,4,1,1,3,2,1,4,2];
    let bx=493; for(const width of bars){rect(c,bx,307,width*1.6,29,blue); bx+=width*1.6+1.8;}
    c.restore();
  }

  function mapArt(c,ai) {
    const ink="#18384a", blue="#2584a2", burnt="#c7583a";
    c.save(); c.translate(23,18);
    const stock=c.createLinearGradient(0,0,420,310);
    stock.addColorStop(0,"#f7efd9"); stock.addColorStop(.48,"#e4e4c9"); stock.addColorStop(1,"#b7cbbc");
    rect(c,0,0,466,353,stock);
    spaced(c,"CITY TRANSIT AUTHORITY",19,25,12,ink,1.5);
    type(c,"Eastbound",16,79,58,ink,750);
    type(c,"ROUTE MAP",447,73,14,ink,650,mono,"right");
    line(c,18,93,448,93,ink,2.3);
    c.save(); c.beginPath(); c.rect(17,102,431,201); c.clip();
    path(c,"M-10 238C67 191 85 260 150 239S276 181 305 134S397 111 486 125",null,"#b7d4cf",15);
    for(let i=-30;i<480;i+=30) line(c,i,106,i-49,312,"#ddd7c7",1.4);
    for(let i=112;i<315;i+=27) line(c,9,i,453,i+20,"#dfd8c7",1.3);
    c.lineJoin="round"; c.lineCap="round";
    const redRoute="M30 256H118L177 197H265L328 133H427";
    const mainRoute="M31 151H95L143 199H221L270 248H338L387 199H432";
    path(c,redRoute,null,"#fff9e7",10); path(c,redRoute,null,burnt,6);
    path(c,mainRoute,null,"#fff9e7",11); path(c,mainRoute,null,blue,7);
    for(const [x,y] of [[31,151],[95,151],[143,199],[221,199],[270,248],[338,248],[387,199],[432,199]]) {
      circle(c,x,y,5.5,blue);circle(c,x,y,3.2,"#f5f1df");
    }
    for (const [x,y] of [[30,256],[118,256],[265,197],[328,133],[427,133]]) {
      circle(c,x,y,5,burnt); circle(c,x,y,2.8,"#f5f1df");
    }
    for(const [v,x,y] of [["West End",29,137],["Exchange",155,224],["Union",256,278],["Park",322,116]]) type(c,v,x,y,13,ink,650);
    if(ai) {
      path(c,mainRoute,null,"#285fb3",.9);
      for(const [x,y] of [[31,151],[95,151],[143,199],[221,199],[270,248],[338,248],[387,199],[432,199]]) selectionSquare(c,x,y,4.2);
    }
    c.restore();
    line(c,18,306,448,306,ink,1.5);
    line(c,21,328,48,328,blue,6);type(c,"River line",56,333,15,ink,550);
    line(c,165,328,192,328,burnt,6);type(c,"Park line",200,333,15,ink,550);
    type(c,"EB / 02",446,333,14,ink,650,mono,"right"); c.restore();
  }
  function windowPanel(c,x,y,w,h,title) {
    rect(c,x+4,y+5,w,h,"#25292d"); rect(c,x,y,w,h,"#505155");
    c.strokeStyle="#222428"; c.lineWidth=1.4; c.strokeRect(x,y,w,h);
    rect(c,x+1,y+1,w-2,34,"#38393c");
    type(c,title,x+12,y+23,16,"#f5f5f5",650);
    for(let j=0;j<3;j++) line(c,x+w-23,y+12+j*4,x+w-11,y+12+j*4,"#d6d6d8",1.2);
  }
  function strokePanel(c) {
    const x=500,y=67,w=203;
    windowPanel(c,x,y,w,241,"Stroke");
    const light="#eeeeef", input="#343538", lineColor="#77787c";
    function field(xx,yy,ww,value) {
      rect(c,xx,yy,ww,23,input); c.strokeStyle=lineColor; c.lineWidth=.8; c.strokeRect(xx,yy,ww,23);
      type(c,value,xx+6,yy+16,13,light,450);
    }
    type(c,"Weight",x+10,y+61,14,light,500); field(x+66,y+43,67,"6 pt");
    for(const [row,name] of [[0,"Cap"],[1,"Corner"]]) {
      const yy=y+86+row*32; type(c,name,x+11,yy+5,14,light,500);
      for(let n=0;n<3;n++) {
        const xx=x+66+n*33;
        rect(c,xx,yy-12,28,22,(row===0?n===1:n===0)?"#292a2e":"#626367");
        if(row===0){c.save();c.lineCap=["butt","round","square"][n];line(c,xx+5,yy-1,xx+19,yy-1,light,3.6);c.restore();}
        else {c.save();c.lineJoin=["miter","round","bevel"][n];path(c,'M'+(xx+5)+' '+(yy+5)+'l9 -11l9 11',null,light,3);c.restore();}
      }
    }
    line(c,x+10,y+138,x+w-10,y+138,lineColor,1);
    c.strokeStyle="#c8c8ca"; c.lineWidth=1.1; c.strokeRect(x+13,y+153,13,13);
    type(c,"Dashed Line",x+35,y+165,14,light,500);
    for(const [i,t] of ["dash","gap","dash"].entries()) {
      const xx=x+13+i*57; rect(c,xx,y+178,48,20,"#45464a"); c.strokeStyle="#626367"; c.strokeRect(xx,y+178,48,20);
      type(c,t,xx+24,y+214,12,"#c1c1c4",400,sans,"center");
    }
  }
  function histogram(c) {
    // Sample the map artboard, excluding the gray pasteboard and the panel.
    const m=c.getTransform(), w=Math.round(466*m.a), h=Math.round(353*m.d);
    const data=c.getImageData(Math.round(23*m.a+m.e),Math.round(18*m.d+m.f),w,h).data;
    const bins=new Uint32Array(128);
    for(let i=0;i<data.length;i+=16) {
      const lum=Math.round(.299*data[i]+.587*data[i+1]+.114*data[i+2]);
      bins[lum>>1]++;
    }
    const x=500,y=78;
    windowPanel(c,x,y,203,211,"Histogram");
    type(c,"Channel",x+10,y+60,14,"#eeeeef",500);
    rect(c,x+71,y+43,121,23,"#343538"); type(c,"Luminosity",x+78,y+59,13,"#f0f0f0",450);
    path(c,'M'+(x+178)+' '+(y+52)+'l4 4 4 -4',null,"#dedee0",1.4);
    const gx=x+12, gy=y+77, gw=180, gh=94;
    rect(c,gx,gy,gw,gh,"#e8e8e9");
    const max=Math.max(...bins);
    for(let b=0;b<bins.length;b++) {
      if(!bins[b]) continue;
      const height=Math.max(1,Math.round(gh*bins[b]/max));
      rect(c,gx+b*gw/bins.length,gy+gh-height,gw/bins.length+.15,height,"#303033");
    }
    const grad=c.createLinearGradient(gx,0,gx+gw,0);grad.addColorStop(0,"#141414");grad.addColorStop(1,"#f0f0f0");
    rect(c,gx,gy+gh+4,gw,6,grad);
    type(c,"Source",x+12,y+199,13,"#ededee",450);
    type(c,"Entire Image",x+76,y+199,13,"#eeeeef",450);
  }
  function transit(c,edition,target) {
    rect(c,0,0,720,390,"#41454a");
    rect(c,27,23,466,353,"#292d31");
    mapArt(c,edition==="ai");
    if(target) { if(edition==="ai") strokePanel(c); else histogram(c); }
  }

  function cutPaper(c,edition,target) {
    const paper="#f6e9d6",ink="#213c3a",gold="#f1b34c";
    rect(c,0,0,720,390,paper);
    spaced(c,"THE MAKING ROOM",30,38,13,ink,2);
    type(c,"Cut",23,121,87,ink,700,serif);
    type(c,"Paper",23,193,75,ink,700,serif);
    line(c,32,219,199,219,"#c15841",3);
    type(c,"A collage",31,261,29,ink,500,serif);
    type(c,"workshop",31,295,29,ink,500,serif);
    type(c,"SATURDAY / 2 PM",32,348,15,ink,650,mono);
    c.save(); c.beginPath(); c.rect(259,24,432,340); c.clip();
    rect(c,259,24,432,340,"#c96b5b");
    for(let n=-8;n<12;n++) {
      const y=n*45;
      paint(c,poly([[240,y],[701,y+151],[701,y+171],[240,y+20]]),n%2?"#245752":"#d98c65");
    }
    const cx=475,cy=193,r=104,inner=48;
    if(edition==="ai") {
      if(target) {
        const ring=createShape(p=>{p.arc(cx,cy,r,0,tau); p.moveTo(cx+inner,cy); p.arc(cx,cy,inner,0,tau,true);});
        c.fillStyle=gold; c.fill(ring,"evenodd");
      } else {circle(c,cx,cy,r,gold);circle(c,cx,cy,inner,"#f8e6b8");}
      selectRing(c,cx,cy,r); selectRing(c,cx,cy,inner);
    } else {
      circle(c,cx,cy,r,gold);
      if(target) {marchingAnts(c,diskPath(cx,cy,r-8));marchingAnts(c,diskPath(cx,cy,r+8));}
      else marchingAnts(c,diskPath(cx,cy,r));
    }
    c.restore();
    type(c,"PAPER STUDIES",270,346,12,"#fff3d3",700,mono);
  }

  function signOutline(x,y,w,h,cut=9) {
    return poly([[x+cut,y],[x+w-cut,y],[x+w,y+cut],[x+w,y+h-cut],[x+w-cut,y+h],[x+cut,y+h],[x,y+h-cut],[x,y+cut]]);
  }
  function depotSigns(c,target) {
    const ink="#253e47";
    rect(c,0,0,720,390,"#efe8d6");
    rect(c,0,0,720,77,"#243f48");
    type(c,"Whistle Stop",26,51,39,"#ffedca",700,serif);
    type(c,"ENAMEL SIGN ARCHIVE",689,47,15,"#e2bf84",600,mono,"right");
    const signs=[
      ["TICKETS","#254d67",6],["BAGGAGE","#945348",2],["EXPRESS","#396853",6],
      ["PLATFORM","#254d67",10],["WAITING","#54705d",2],["DEPOT","#a0513e",6]
    ];
    signs.forEach(([name,color,weight],i)=>{
      const x=27+i%3*230,y=105+Math.floor(i/3)*119,w=205,h=88;
      paint(c,signOutline(x+2,y+3,w,h),"#cfc4aa");
      paint(c,signOutline(x,y,w,h),"#faf2d8",color,weight);
      for(const xx of [x+12,x+w-12]) {circle(c,xx,y+h/2,3.4,color);circle(c,xx-.65,y+h/2-.8,1,"#fff5d9");}
      type(c,name,x+w/2,y+h/2+9,27,ink,700,serif,"center");
      if(i===0 || target && weight===6) {
        c.save();c.strokeStyle="#2868be";c.lineWidth=1.6;c.strokeRect(x-5,y-5,w+10,h+10);c.restore();
        for(const xx of [x-5,x+w+5])for(const yy of [y-5,y+h+5])selectionSquare(c,xx,yy,6.4);
      }
    });
    line(c,26,335,692,335,"#ac9976",1.5);
    type(c,"LOUISIANA RAIL COLLECTION",28,361,13,ink,650,mono);
    type(c,"SHEET 04",690,361,13,ink,650,mono,"right");
  }
  function depotWall(c,target) {
    const x=17,y=16,w=686,h=357,dark="#213b42";
    rect(c,0,0,720,390,"#333b3e");
    c.save(); c.beginPath();c.rect(x,y,w,h);c.clip();
    rect(c,x,y,w,h,"#9db4a5");
    for(let row=0;row<9;row++) {
      const yy=y+row*44;
      rect(c,x,yy,w,42,row%2?"#91ab9c":"#a6b7a6");rect(c,x,yy+40,w,3,"#677f75");
      line(c,x,yy+1,x+w,yy+1,"#c3cdb6",1.5);
      const seam=x+((row%3)*211+111)%w;
      line(c,seam,yy+1,seam,yy+40,"#82978a",1);
      for(const xx of [x+30,x+w-35])circle(c,xx,yy+30,1.4,"#637569");
    }
    const sx=96,sy=83,sw=527,sh=216;
    paint(c,signOutline(sx+4,sy+7,sw,sh,18),"#61766b");
    const outer=signOutline(sx,sy,sw,sh,18);
    paint(c,outer,dark);
    paint(c,signOutline(sx+9,sy+9,sw-18,sh-18,14),null,"#e3bc7e",2);
    for(const xx of [sx+22,sx+sw-22])for(const yy of [sy+21,sy+sh-21]){
      circle(c,xx,yy,4,"#c8a477");line(c,xx-2,yy+1,xx+2,yy-1,"#685e51",1);
    }
    type(c,"PARISH RAILWAY",360,135,17,"#e7c089",650,mono,"center");
    type(c,"Whistle Stop",359,209,66,"#f9e9c6",700,serif,"center");
    line(c,205,229,513,229,"#d2a574",1.6);
    type(c,"DEPOT  •  EST. 1908",360,263,16,"#edc891",600,mono,"center");
    marchingAnts(c,outer);
    if(target) marchingAnts(c,createShape(p=>p.rect(x+1.4,y+1.4,w-2.8,h-2.8)));
    c.restore();
  }

  function flower(c,x,y,scale,rotation) {
    c.save(); c.translate(x,y);c.scale(scale,scale);c.rotate(rotation);
    for(let i=0;i<5;i++) {
      c.save();c.rotate(tau*i/5);
      path(c,"M0 3C-14 -3 -29 -20 -24 -34C-21 -44 -11 -45 -4 -38C2 -50 21 -46 24 -33C29 -19 13 -4 0 3Z",i%2?"#d56c62":"#ef8970");
      path(c,"M-1 -3Q-6 -18 -13 -28M2 -5Q7 -16 14 -27",null,"#b65a59",1.3);
      c.restore();
    }
    circle(c,0,0,10,"#d9a845");circle(c,0,0,5,"#703f43");
    c.restore();
  }
  function leaf(c,x,y,scale,rotation) {
    c.save();c.translate(x,y);c.rotate(rotation);c.scale(scale,scale);
    path(c,"M0 0C-7 -11 -18 -13 -28 -10C-45 -8 -57 -17 -62 -27C-81 -19 -77 -3 -69 5C-80 20 -71 33 -56 31C-49 45 -33 40 -27 32C-12 37 -1 24 0 0Z","#3f8469");
    for(const [tx,ty] of [[-55,-18],[-66,0],[-58,23],[-37,30],[-20,24]])line(c,-1,1,tx,ty,"#b0c79a",1.35);
    c.restore();
  }
  function botanicalPlate(c) {
    rect(c,318,35,369,320,"#efe7ca");
    c.save();c.beginPath();c.rect(318,35,369,320);c.clip();
    path(c,"M476 362C479 304 551 266 537 199C536 157 516 119 553 73M504 287C471 264 438 238 431 177M532 232Q584 210 616 160M536 180Q499 157 473 118",null,"#42664e",4);
    leaf(c,465,252,.82,-.22);leaf(c,532,190,.74,.20);leaf(c,575,204,.69,2.68);
    leaf(c,490,306,.63,-.63);leaf(c,538,122,.55,2.66);
    flower(c,432,164,.95,.13);flower(c,618,152,.75,-.22);flower(c,558,80,.67,.43);
    path(c,"M472 120Q452 114 454 106Q465 93 474 116Z","#d98569");
    c.restore();
  }
  function edgePrint(c) {
    const m=c.getTransform(), x=Math.round(318*m.a+m.e), y=Math.round(35*m.d+m.f);
    const w=Math.round(369*m.a),h=Math.round(320*m.d), k=Math.max(1,Math.round(m.a*1.2));
    const frame=c.getImageData(x,y,w,h), src=new Uint8ClampedArray(frame.data), out=frame.data;
    for(let j=0;j<h;j++) {
      const top=Math.max(0,j-k)*w, bottom=Math.min(h-1,j+k)*w;
      for(let i=0;i<w;i++) {
        const idx=(j*w+i)*4, left=(j*w+Math.max(0,i-k))*4, right=(j*w+Math.min(w-1,i+k))*4;
        const up=(top+i)*4, down=(bottom+i)*4;
        for(let channel=0;channel<3;channel++) {
          const transition=Math.abs(src[right+channel]-src[left+channel])+Math.abs(src[down+channel]-src[up+channel]);
          out[idx+channel]=255-Math.min(255,transition*1.65);
        }
      }
    }
    c.putImageData(frame,x,y);
  }
  function seal(c,target) {
    const sealPath=createShape(p=>{
      for(let i=0;i<=216;i++) {
        const angle=tau*i/216, radius=47+(target?5.1*Math.cos(angle*12):0);
        const x=77+Math.cos(angle)*radius,y=289+Math.sin(angle)*radius;
        if(i===0)p.moveTo(x,y);else p.lineTo(x,y);
      }
      p.closePath();
    });
    paint(c,sealPath,"#d27d79");
    paint(c,diskPath(77,289,32),null,"#563f4a",1.5);
    type(c,"ib",77,301,37,"#4c3c47",700,serif,"center");
  }
  function bloom(c,edition,target) {
    const paper="#f4ebde", ink="#3e4041";
    rect(c,0,0,720,390,paper);
    spaced(c,"INK BLOOM PRESS",30,45,13,ink,2);
    type(c,"Field",26,130,69,ink,500,serif);
    type(c,"Flowers",26,194,67,ink,500,serif);
    type(c,"Nasturtium",32,234,24,"#815b62","italic",serif);
    seal(c,edition==="ai"&&target);
    type(c,"BOTANICAL",137,286,14,ink,700,mono);
    type(c,"PLATE 03",137,307,14,ink,700,mono);
    line(c,30,347,276,347,"#bcaca0",1.3);
    botanicalPlate(c);
    if(edition==="ps"&&target) edgePrint(c);
    c.strokeStyle="#b8aa91";c.lineWidth=1;c.strokeRect(318,35,369,320);
    type(c,"Tropaeolum majus",686,377,14,ink,500,serif,"right");
  }
  function draw(c,id,edition,target) {
    switch(id) {
      case "press-pass": press(c,edition,target); break;
      case "eastbound-transit": transit(c,edition,target); break;
      case "cut-paper": cutPaper(c,edition,target); break;
      case "whistle-stop": if(edition==="ai")depotSigns(c,target);else depotWall(c,target); break;
      case "ink-bloom": bloom(c,edition,target); break;
    }
  }
  return {projects,draw};
})();
