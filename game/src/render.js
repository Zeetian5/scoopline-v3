// SCOOPLINE renderer — layout matched to reference structure (RIMELINE #42
// album): thin depth strip, title inside scene, rear-view hero under ring,
// dense small edge panels, instrument strip. Identity/verb differentiated:
// water-bomber scoop, stall 52 -> 68 kt. v2-polish (21 Dec, R3 candidate,
// NOT submitted): scene density/palette only — saturated dawn, visible fire
// front + smoke, dense forest/fields/villages, lake wake/spray. Panels,
// layout, numbers, world.js identical to v1 (diff-verified).
const NAVY='#131e33',PANEL='rgba(17,28,48,0.93)',CREAM='#f3e9d2',GOLD='#f5a623',
ORANGE='#ff7a2f',RED='#e8483f',GREEN='#3ddc84',CYAN='#7fc4d8',WHITE='#ffffff',MUT='#aebbd2';
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function panel(c,x,y,w,h,fill=PANEL){rr(c,x,y,w,h,8);c.fillStyle=fill;c.fill();c.strokeStyle='rgba(140,165,205,0.35)';c.lineWidth=1.2;c.stroke();}
function txt(c,s,x,y,size=13,color=WHITE,weight=700,align='left'){c.fillStyle=color;c.font=`${weight} ${size}px Arial, sans-serif`;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);}
function bar(c,x,y,w,h,frac,color){rr(c,x,y,w,h,h/2);c.fillStyle='rgba(255,255,255,0.16)';c.fill();rr(c,x,y,Math.max(h,w*Math.min(1,frac)),h,h/2);c.fillStyle=color;c.fill();}
function pill(c,s,x,y,color=GOLD,fg='#181818'){c.font='800 11.5px Arial';const w=c.measureText(s).width+20;rr(c,x-w/2,y-12,w,24,12);c.fillStyle=color;c.fill();txt(c,s,x,y+1,11.5,fg,800,'center');return w;}
function poly(c,pts,fill){c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=fill;c.fill();}
function vgrad(c,x0,y0,x1,y1,stops){const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g;}

function depthStrip(c){
  c.fillStyle='#0d1626';c.fillRect(0,0,1280,23);
  txt(c,'16 SORTIES × 4 AIRFRAMES × 3 LAKES × 5 WINDS = 960 FLIGHTS',14,12,11.5,WHITE,800);
  txt(c,'9 LAKES · 6 STRIPS · 14 VILLAGES · 24 REFITS · 48 MEDALS · 28 FAULTS',1266,12,11.5,WHITE,800,'right');
}
function rng(seed){let a=seed>>>0;return()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296;};}
function cloudBand(c,x,y,w,tone){
  const r=rng(Math.round(x*3+y));
  c.save();c.globalAlpha=0.82;
  for(let i=0;i<16;i++){const cx=x+(r()-0.5)*w,cy=y+(r()-0.5)*22,rx=w*(0.10+r()*0.13),ry=10+r()*13;
    c.beginPath();c.ellipse(cx,cy+6,rx,ry,0,0,7);c.fillStyle='rgba(58,42,86,0.34)';c.fill();
    c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.fillStyle=tone;c.fill();
    c.beginPath();c.ellipse(cx-rx*0.28,cy-ry*0.5,rx*0.52,ry*0.52,0,0,7);c.fillStyle='rgba(255,205,165,0.42)';c.fill();}
  c.restore();
}
function sky(c){
  // saturated dawn: indigo zenith (title stays readable) -> violet -> coral -> gold horizon
  const g=c.createLinearGradient(0,23,0,672);
  g.addColorStop(0,'#24366b');g.addColorStop(0.3,'#55458a');g.addColorStop(0.52,'#a8567d');
  g.addColorStop(0.68,'#ef7c48');g.addColorStop(0.82,'#ffb84f');g.addColorStop(1,'#ffd98a');
  c.fillStyle=g;c.fillRect(0,23,1280,649);
  for(let i=0;i<46;i++){c.fillStyle=`rgba(255,255,255,${0.18+(i%5)*0.08})`;c.beginPath();c.arc((i*167)%1280,36+((i*53)%130),1.2,0,7);c.fill();}
  // low sun + glow in the gap left of the ring, behind the ridges
  const sg=c.createRadialGradient(470,338,8,470,338,150);
  sg.addColorStop(0,'rgba(255,214,140,0.95)');sg.addColorStop(0.35,'rgba(255,160,80,0.45)');sg.addColorStop(1,'rgba(255,140,70,0)');
  c.fillStyle=sg;c.fillRect(300,170,340,340);
  c.beginPath();c.arc(470,338,38,0,7);c.fillStyle='#fff0bc';c.fill();
  c.beginPath();c.arc(470,338,38,0,7);c.strokeStyle='rgba(255,180,90,0.9)';c.lineWidth=4;c.stroke();
  // layered painterly cloud bands (behind panels/ring, drawn first)
  cloudBand(c,640,152,460,'rgba(122,84,128,0.62)');
  cloudBand(c,350,204,340,'rgba(168,92,110,0.58)');
  cloudBand(c,940,190,380,'rgba(150,84,116,0.58)');
  cloudBand(c,330,282,300,'rgba(214,116,96,0.52)');
  cloudBand(c,1020,300,320,'rgba(226,130,92,0.5)');
  cloudBand(c,290,336,260,'rgba(232,140,96,0.48)');
}
function ridge(c,yBase,amp,color,snow=true,warm=0.5){
  const pts=[[0,0],[110,-amp*0.62],[215,-amp*0.2],[330,-amp],[455,-amp*0.42],[575,-amp*0.85],[700,-amp*0.3],[820,-amp*0.78],[945,-amp*0.28],[1060,-amp*0.66],[1175,-amp*0.24],[1280,-amp*0.5]];
  c.beginPath();c.moveTo(0,yBase);pts.forEach(p=>c.lineTo(p[0],yBase+p[1]));
  c.lineTo(1280,672);c.lineTo(0,672);c.closePath();c.fillStyle=color;c.fill();
  // facet shading: alternating lit/shadow faces + warm dawn rim on right slopes
  c.save();c.clip();
  for(let i=1;i<pts.length;i++){const [x0,d0]=pts[i-1],[x1,d1]=pts[i];
    poly(c,[[x0,yBase+d0],[x1,yBase+d1],[x1,672],[x0,672]],
      d1<d0?`rgba(255,170,110,${0.10*warm+0.05})`:'rgba(16,24,52,0.20)');}
  const r=rng(yBase*7+amp);
  for(let i=0;i<420;i++){const x=r()*1280,y=yBase-amp*0.55+r()*(672-yBase+amp*0.55);
    c.fillStyle=r()<0.5?'rgba(255,190,130,0.10)':'rgba(10,20,40,0.14)';
    c.beginPath();c.ellipse(x,y,4+r()*14,2+r()*5,0,0,7);c.fill();}
  c.restore();
  c.strokeStyle=`rgba(255,176,102,${warm})`;c.lineWidth=2.4;c.lineCap='round';
  for(let i=1;i<pts.length;i++){const [x0,d0]=pts[i-1],[x1,d1]=pts[i];
    if(d1>d0){c.beginPath();c.moveTo(x0,yBase+d0);c.lineTo(x1,yBase+d1);c.stroke();}}
  if(snow)for(const [x,dy] of pts.slice(1,-1))if(dy<-amp*0.55)
    poly(c,[[x,yBase+dy],[x+30,yBase+dy+30],[x+12,yBase+dy+22],[x-2,yBase+dy+32],[x-24,yBase+dy+24]],'rgba(255,242,223,0.95)');
}
const PINE=['#1d4630','#265c36','#2f7040','#3c8448','#17402c','#4a9048'];
function pines(c,y0,y1,n=220){
  const r=rng(y0*13+n);
  const trees=[];for(let i=0;i<n;i++)trees.push([r()*1280,y0+r()*(y1-y0)]);
  trees.sort((a,b)=>a[1]-b[1]);
  for(const [x,y] of trees){const t=(y-y0)/Math.max(1,y1-y0),h=11+t*30+r()*10,w=h*0.34;
    c.fillStyle='#4a3420';c.fillRect(x-1.4,y-3,2.8,6);
    poly(c,[[x,y-h],[x+w,y],[x-w,y]],PINE[Math.floor(r()*PINE.length)]);
    poly(c,[[x,y-h],[x+w*0.55,y-h*0.35],[x,y-h*0.3]],'rgba(255,190,120,0.28)');}
}
function house(c,x,y,s=1){
  c.fillStyle=['#f0e2c4','#e8cfa8','#d9a878'][Math.abs(Math.round(x))%3];
  c.fillRect(x,y,30*s,20*s);
  poly(c,[[x-3*s,y],[x+15*s,y-12*s],[x+33*s,y]],['#8a3a2a','#6e4630','#a34a30'][Math.abs(Math.round(y))%3]);
  c.fillStyle='#ffd98a';c.fillRect(x+6*s,y+7*s,6*s,7*s);c.fillRect(x+18*s,y+7*s,6*s,7*s);
  c.strokeStyle='rgba(70,45,25,0.5)';c.lineWidth=1;c.strokeRect(x,y,30*s,20*s);
}
function village(c,x0,y0,cols,rows,s=1,seed=5){
  const r=rng(seed);
  for(let i=0;i<cols*rows;i++){const gx=i%cols,gy=Math.floor(i/cols);
    house(c,x0+gx*40*s+(r()-0.5)*10,y0+gy*30*s+(r()-0.5)*6,s*(0.85+gy*0.16));}
}
function fields(c,yTop){
  // saturated patchwork valley floor with hedgerows, in perspective rows
  const cols=['#5d8a3c','#7aa844','#c9a83e','#4a7a44','#8fae4a','#b5793a','#6a9a4a','#d9b84e'];
  const r=rng(99);let y=yTop;
  for(let row=0;row<5&&y<672;row++){const h=16+row*13;let x=-40+r()*30;
    while(x<1280){const w=90+r()*150;
      poly(c,[[x,y],[x+w,y],[x+w+26,y+h],[x-14,y+h]],cols[Math.floor(r()*cols.length)]);
      c.strokeStyle='rgba(38,66,34,0.65)';c.lineWidth=2;
      c.beginPath();c.moveTo(x,y);c.lineTo(x-14,y+h);c.stroke();x+=w;}
    c.strokeStyle='rgba(38,66,34,0.55)';c.beginPath();c.moveTo(0,y);c.lineTo(1280,y);c.stroke();y+=h;}
}
function lakeBand(c){
  const g=c.createLinearGradient(0,535,0,672);
  g.addColorStop(0,'#5fb8c4');g.addColorStop(0.4,'#2e8aa0');g.addColorStop(1,'#1d5a78');
  c.beginPath();c.moveTo(215,672);c.bezierCurveTo(330,552,510,536,665,544);
  c.bezierCurveTo(835,552,965,588,1065,672);c.closePath();c.fillStyle=g;c.fill();
  c.strokeStyle='rgba(240,214,160,0.9)';c.lineWidth=4;c.stroke();
  // dawn reflection path + sparkle
  const rg=c.createLinearGradient(430,0,700,0);
  rg.addColorStop(0,'rgba(255,170,90,0)');rg.addColorStop(0.5,'rgba(255,190,110,0.5)');rg.addColorStop(1,'rgba(255,170,90,0)');
  c.save();c.clip();c.fillStyle=rg;c.fillRect(380,535,420,137);
  const r=rng(31);
  for(let i=0;i<70;i++){const y=552+r()*112,x=300+r()*680;
    c.strokeStyle=r()<0.45?'rgba(255,214,150,0.85)':'rgba(255,255,255,0.55)';c.lineWidth=2;
    c.beginPath();c.moveTo(x,y);c.lineTo(x+16+r()*44,y);c.stroke();}
  c.restore();
}
function scoopWake(c){
  // foam V trailing from both floats + churned water under the hull
  c.lineCap='round';
  [[522,430],[758,850]].forEach(([fx,tx])=>{
    for(let i=0;i<4;i++){c.strokeStyle=`rgba(255,255,255,${0.75-i*0.16})`;c.lineWidth=5-i;
      c.beginPath();c.moveTo(fx,588);c.quadraticCurveTo((fx+tx)/2+(i-1.5)*9,632,tx+(i-1.5)*16,674);c.stroke();}});
  c.beginPath();c.ellipse(640,596,150,15,0,0,7);c.fillStyle='rgba(255,255,255,0.5)';c.fill();
  c.beginPath();c.ellipse(640,592,95,10,0,0,7);c.fillStyle='rgba(255,255,255,0.65)';c.fill();
}
function scoopSpray(c){
  const r=rng(77);c.fillStyle='rgba(255,255,255,0.9)';
  [522,758].forEach(fx=>{for(let i=0;i<46;i++){const a=Math.PI*(0.08+r()*0.84),d=14+r()*58;
    c.beginPath();c.arc(fx+Math.cos(a)*d*(fx<640?-1:1),590-Math.sin(a)*d*0.72,1.4+r()*2.6,0,7);c.fill();}});
}
function fire(c,x,y,s=1){
  for(let i=0;i<8;i++){c.fillStyle=`rgba(66,58,64,${0.30-i*0.03})`;
    c.beginPath();c.ellipse(x+i*20*s,y-i*30*s,(26+i*12)*s,(17+i*7)*s,0,0,7);c.fill();}
  for(let i=0;i<15;i++){const fx=x-62*s+((i*43)%132)*s,fy=y+((i*19)%18)*s,h=(30+((i*29)%46))*s;
    c.fillStyle=i%3?'#e86a24':'#f5a623';
    c.beginPath();c.moveTo(fx-10*s,fy);c.quadraticCurveTo(fx,fy-h,fx+10*s,fy);c.closePath();c.fill();
    c.fillStyle='#ffe08a';c.beginPath();c.moveTo(fx-4.5*s,fy);c.quadraticCurveTo(fx,fy-h*0.55,fx+4.5*s,fy);c.closePath();c.fill();}
}
// The hook made visible: an orange fire front burning along the far ridge
// slope right of the ring, smoke columns rising behind the altitude card.
function fireFront(c){
  const r=rng(4242);
  const crest=x=>338+Math.max(0,x-812)*0.52; // far-ridge slope, x 812..985
  // glow on the slope
  const gg=c.createRadialGradient(900,392,10,900,392,190);
  gg.addColorStop(0,'rgba(255,140,50,0.72)');gg.addColorStop(1,'rgba(255,110,40,0)');
  c.fillStyle=gg;c.fillRect(700,190,400,400);
  // smoke columns (drawn before ring/cards so they pass behind them)
  [[792,348],[872,382],[946,416]].forEach(([sx,sy],ci)=>{
    for(let i=0;i<12;i++){const t=i/11,x=sx+t*40+Math.sin(i*1.3+ci)*11,y=sy-14-t*176;
      c.beginPath();c.ellipse(x,y,16+t*44,11+t*26,0,0,7);
      c.fillStyle=`rgba(${96-t*16},${82-t*10},${104-t*8},${0.52-t*0.3})`;c.fill();
      c.beginPath();c.ellipse(x-8-t*16,y-5,10+t*26,7+t*15,0,0,7);
      c.fillStyle=`rgba(255,178,128,${0.3-t*0.18})`;c.fill();}});
  // charred slope band under the flames
  c.beginPath();c.moveTo(796,crest(796)+16);
  for(let x=796;x<=992;x+=16)c.lineTo(x,crest(x)+14+r()*8);
  for(let x=992;x>=796;x-=16)c.lineTo(x,crest(x)+44+r()*14);
  c.closePath();c.fillStyle='rgba(46,30,26,0.82)';c.fill();
  // flame front: layered tongues along the crest
  for(let i=0;i<92;i++){const fx=796+r()*196,fy=crest(fx)+8+r()*34,h=38+r()*68,w=8+r()*11;
    c.fillStyle=['#d94f1e','#e86a24','#f58a2a'][i%3];
    c.beginPath();c.moveTo(fx-w,fy);c.quadraticCurveTo(fx-w*0.3,fy-h*0.6,fx+(r()-0.5)*8,fy-h);
    c.quadraticCurveTo(fx+w*0.4,fy-h*0.55,fx+w,fy);c.closePath();c.fill();
    c.fillStyle='#ffd76a';
    c.beginPath();c.moveTo(fx-w*0.45,fy);c.quadraticCurveTo(fx,fy-h*0.55,fx+w*0.45,fy);c.closePath();c.fill();}
  // embers drifting up-left toward the ring
  for(let i=0;i<70;i++){const ex=786+r()*208,ey=crest(ex)-r()*150;
    c.beginPath();c.arc(ex,ey,1.2+r()*2.2,0,7);c.fillStyle='rgba(255,190,90,0.95)';c.fill();}
  // burnt snags silhouetted in the front
  c.strokeStyle='rgba(30,20,18,0.9)';c.lineWidth=3;c.lineCap='round';
  for(let i=0;i<9;i++){const sx=812+r()*168,sy=crest(sx)+34;
    c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+(r()-0.5)*8,sy-24-r()*18);
    c.moveTo(sx,sy-16);c.lineTo(sx-10,sy-26);c.moveTo(sx,sy-20);c.lineTo(sx+11,sy-30);c.stroke();}
}
// Rear chase hero like reference: long horizontal wing, foreshortened
// fuselage centre, canopy, twin nacelles, floats below, fin toward viewer.
function planeRear(c,cx,cy,s=1,bank=0){
  c.save();c.translate(cx,cy);c.scale(s,s);c.rotate(bank*Math.PI/180);
  const CR='#f1e5cb',RD='#c8402e',TE='#1f7a78',DK='#2a2f38';
  c.fillStyle='rgba(10,30,40,0.25)';c.beginPath();c.ellipse(10,118,270,17,0,0,7);c.fill();
  // floats + struts (behind wing)
  [-1,1].forEach(sd=>{const fx=sd*118;
    c.strokeStyle='#3d2f1e';c.lineWidth=5;c.lineCap='round';
    c.beginPath();c.moveTo(sd*26,26);c.lineTo(fx,72);c.moveTo(sd*168,-14);c.lineTo(fx,62);c.stroke();
    c.beginPath();c.moveTo(fx-13,58);c.bezierCurveTo(fx-15,88,fx-9,112,fx,116);
    c.bezierCurveTo(fx+9,112,fx+15,88,fx+13,58);c.bezierCurveTo(fx+6,50,fx-6,50,fx-13,58);c.closePath();
    c.fillStyle=vgrad(c,fx-14,0,fx+14,0,[[0,'#8c2a20'],[0.45,'#e0d3ae'],[0.7,'#c94a30'],[1,'#7c241a']]);c.fill();
    c.strokeStyle='rgba(80,28,14,0.6)';c.lineWidth=1.8;c.stroke();
    c.fillStyle=TE;c.fillRect(fx-12,76,24,6);});
  // tailplane
  [-1,1].forEach(sd=>{
    poly(c,[[sd*8,58],[sd*128,42],[sd*132,52],[sd*10,70]],'#d9c69a');
    poly(c,[[sd*100,46],[sd*128,42],[sd*132,52],[sd*102,57]],RD);});
  // main wing: long, thin, slight dihedral, cream + orange tips
  [-1,1].forEach(sd=>{
    poly(c,[[sd*20,2],[sd*322,-22],[sd*330,-8],[sd*24,22]],'#8a6a3a');
    poly(c,[[sd*18,-12],[sd*318,-36],[sd*330,-10],[sd*22,10]],
      vgrad(c,0,-38,0,12,[[0,'#fdf6e0'],[0.5,CR],[1,'#d3b478']]));
    poly(c,[[sd*268,-31],[sd*318,-36],[sd*330,-10],[sd*276,-6]],'#e8762a');
    c.strokeStyle='rgba(255,255,255,0.85)';c.lineWidth=2.6;c.lineCap='round';
    c.beginPath();c.moveTo(sd*26,-11);c.lineTo(sd*312,-34);c.stroke();
    c.strokeStyle='rgba(110,70,25,0.45)';c.lineWidth=1.5;
    c.beginPath();c.moveTo(sd*90,-2);c.lineTo(sd*300,-16);c.stroke();
    txt(c,sd<0?'SCOOP RUNNER':'C-SCOOP',sd*228,-24,14,'rgba(140,50,20,0.8)',800,'center');
    c.beginPath();c.arc(sd*322,-20,4,0,7);c.fillStyle=sd<0?'#ff3b30':GREEN;c.fill();});
  // nacelles + prop blur on wing
  [-1,1].forEach(sd=>{const ex=sd*132;
    c.beginPath();c.ellipse(ex,-46,40,44,0,0,7);c.fillStyle='rgba(20,32,48,0.10)';c.fill();
    c.strokeStyle='rgba(20,32,48,0.30)';c.lineWidth=2;c.stroke();
    c.save();c.translate(ex,-46);c.rotate(sd*0.8);
    for(let i=0;i<3;i++){c.save();c.rotate(i*Math.PI*2/3);
      poly(c,[[-3.5,-6],[3.5,-6],[2,-40],[-2,-40]],'rgba(18,28,40,0.55)');c.restore();}
    c.restore();
    c.beginPath();c.moveTo(ex,-52);
    c.bezierCurveTo(ex+18,-48,ex+20,-16,ex+15,8);c.bezierCurveTo(ex+10,22,ex-10,22,ex-15,8);
    c.bezierCurveTo(ex-20,-16,ex-18,-48,ex,-52);c.closePath();
    c.fillStyle=vgrad(c,ex-20,0,ex+20,0,[[0,'#9a6a24'],[0.4,'#f6ead0'],[1,'#8a5c1c']]);c.fill();
    c.strokeStyle='rgba(90,55,15,0.55)';c.lineWidth=1.6;c.stroke();
    c.fillStyle=RD;c.fillRect(ex-17,-24,34,8);
    c.beginPath();c.arc(ex,-46,7,0,7);c.fillStyle=DK;c.fill();});
  // foreshortened fuselage: canopy far, hull widening toward viewer
  c.beginPath();c.moveTo(0,-92);
  c.bezierCurveTo(30,-88,44,-52,46,-8);c.bezierCurveTo(47,34,36,72,18,92);
  c.bezierCurveTo(8,102,-8,102,-18,92);c.bezierCurveTo(-36,72,-47,34,-46,-8);
  c.bezierCurveTo(-44,-52,-30,-88,0,-92);c.closePath();
  c.fillStyle=vgrad(c,-46,0,46,0,[[0,'#a87c34'],[0.3,'#f6ead0'],[0.55,'#fff8e6'],[0.8,'#e0bc76'],[1,'#8a5c1c']]);c.fill();
  c.strokeStyle='rgba(90,55,15,0.6)';c.lineWidth=2;c.stroke();
  c.save();c.clip();
  [-1,1].forEach(sd=>{c.strokeStyle=TE;c.lineWidth=8;c.beginPath();
    c.moveTo(sd*38,-40);c.bezierCurveTo(sd*46,10,sd*38,60,sd*22,96);c.stroke();
    c.strokeStyle=RD;c.lineWidth=3;c.beginPath();
    c.moveTo(sd*38,-28);c.bezierCurveTo(sd*46,18,sd*38,66,sd*22,100);c.stroke();});
  c.restore();
  // canopy glass
  c.beginPath();c.moveTo(0,-88);c.bezierCurveTo(20,-84,27,-58,24,-38);
  c.bezierCurveTo(20,-24,10,-18,0,-18);c.bezierCurveTo(-10,-18,-20,-24,-24,-38);
  c.bezierCurveTo(-27,-58,-20,-84,0,-88);c.closePath();
  c.fillStyle=vgrad(c,-24,-88,24,-18,[[0,'#cfeaf6'],[0.45,'#4a9ec4'],[1,'#143d5c']]);c.fill();
  c.strokeStyle='#5a3c14';c.lineWidth=2.4;c.stroke();
  c.beginPath();c.ellipse(-9,-66,5,13,-0.3,0,7);c.fillStyle='rgba(255,255,255,0.75)';c.fill();
  // tank doors rear hull + label
  rr(c,-25,26,50,48,7);c.fillStyle=vgrad(c,-25,0,25,0,[[0,'#a86414'],[0.5,'#e0a83e'],[1,'#8a5510']]);c.fill();
  c.strokeStyle='rgba(70,40,8,0.8)';c.lineWidth=2.2;c.stroke();
  c.beginPath();c.moveTo(0,26);c.lineTo(0,74);c.stroke();
  txt(c,'2,400 L',0,14,12,'#7a3c08',900,'center');
  // fin toward viewer, slim, below hull centre
  poly(c,[[-7,104],[-4,44],[8,36],[10,104]],RD);
  poly(c,[[10,104],[8,36],[16,42],[15,104]],'#93302a');
  txt(c,'42',3,76,14,WHITE,900,'center');
  c.restore();
}
function instruments(c,vals){
  c.fillStyle='#0d1626';c.fillRect(0,672,1280,128);
  const labels=['AIRSPEED','ATTITUDE','ALTIMETER','HEADING','VERT SPEED','TANK'];
  vals.forEach((v,i)=>{const x=58+i*104,y=726;
    txt(c,labels[i],x,684,10,MUT,800,'center');
    c.beginPath();c.arc(x,y,36,0,7);c.fillStyle='#16233c';c.fill();
    c.strokeStyle='rgba(140,165,205,0.6)';c.lineWidth=2;c.stroke();
    c.strokeStyle='rgba(255,255,255,0.55)';c.lineWidth=1.4;
    for(let t=0;t<11;t++){const a=-2.35+t*0.47;c.beginPath();
      c.moveTo(x+28*Math.cos(a),y+28*Math.sin(a));c.lineTo(x+32*Math.cos(a),y+32*Math.sin(a));c.stroke();}
    if(i===1){c.save();c.beginPath();c.arc(x,y,31,0,7);c.clip();
      c.fillStyle='#5b7fa6';c.fillRect(x-31,y-31,62,28);c.fillStyle='#8a6a3a';c.fillRect(x-31,y-3,62,34);
      c.strokeStyle=GOLD;c.lineWidth=3;c.beginPath();c.moveTo(x-20,y-3);c.lineTo(x+20,y-3);c.stroke();c.restore();}
    c.strokeStyle=WHITE;c.lineWidth=3;c.lineCap='round';c.beginPath();
    c.moveTo(x,y);c.lineTo(x+23*Math.cos(v[1]),y+23*Math.sin(v[1]));c.stroke();
    c.beginPath();c.arc(x,y,3.4,0,7);c.fillStyle=WHITE;c.fill();
    txt(c,v[0],x,y+20,12,WHITE,900,'center');});
  // annunciator grid
  panel(c,700,690,196,72,'rgba(17,28,48,0.95)');
  txt(c,'ANNUNCIATOR',798,702,9.5,MUT,800,'center');
  ['TANK FULL','STALL +16','HULL 82%','BINGO 96','SCOOP DRAG','FIRE 38%'].forEach((a,i)=>{
    const x=708+(i%2)*94,y=712+Math.floor(i/2)*17;
    rr(c,x,y,88,14,3);c.fillStyle=i<2?'rgba(245,166,35,0.9)':'rgba(120,90,40,0.55)';c.fill();
    txt(c,a,x+44,y+7,8.5,'#181818',900,'center');});
  // throttle + stick boxes
  panel(c,908,690,168,72,'rgba(17,28,48,0.95)');
  txt(c,'THROTTLE',1006,702,9.5,MUT,800,'center');
  c.strokeStyle=MUT;c.lineWidth=3;c.beginPath();c.moveTo(946,716);c.lineTo(946,752);c.stroke();
  rr(c,928,720,36,15,7);c.fillStyle=ORANGE;c.fill();
  txt(c,'FULL',946,708,8.5,MUT,800,'center');txt(c,'IDLE',946,758,8.5,MUT,800,'center');
  txt(c,'78%',1018,730,25,WHITE,900,'center');txt(c,'RPM 19×100',1018,752,9,MUT,700,'center');
  panel(c,1088,690,178,72,'rgba(17,28,48,0.95)');
  txt(c,'STICK',1177,702,9.5,MUT,800,'center');
  c.strokeStyle=MUT;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(1177,756);c.lineTo(1164,724);c.stroke();
  rr(c,1148,712,32,15,7);c.fillStyle=RED;c.fill();
  txt(c,'drag / WASD',1128,752,9,MUT,700);txt(c,'roll −14°',1256,752,9.5,MUT,800,'right');
  txt(c,'W/S pitch · A/D roll · S scoop · D dump · 1 dump · 2 climb · F flaps · G gear · C camera',640,788,11.5,MUT,700,'center');
}
function headingTape(c){
  panel(c,430,36,420,42);
  txt(c,'CRS 262°',448,57,11,MUT,800);txt(c,'EMBER LAKE',838,57,11,MUT,800,'right');
  [21,24,27].forEach((n,i)=>txt(c,n+'',560+i*80,48,10.5,MUT,800,'center'));
  c.strokeStyle=MUT;c.lineWidth=2;
  for(let i=0;i<13;i++){c.beginPath();c.moveTo(520+i*20,52);c.lineTo(520+i*20,i%4?58:64);c.stroke();}
  poly(c,[[634,40],[646,40],[640,52]],GOLD);
  rr(c,612,58,56,18,4);c.fillStyle=GOLD;c.fill();txt(c,'274°',640,67,12,'#181818',900,'center');
}
function cover(c,s){
  sky(c);
  ridge(c,470,170,'#5a4a7e',true,0.65);          // violet far ridge, warm rim
  fireFront(c);                                   // visible fire + smoke on its slope
  ridge(c,552,104,'#2e5a4a',false,0.4);           // forested near ridge
  fields(c,512);                                  // patchwork valley floor
  pines(c,452,600,520);                           // dense forest, varied greens
  village(c,292,486,2,2,0.9,11);                  // Ember village, left fields
  village(c,902,492,2,2,0.9,23);                  // shore village, right fields
  village(c,306,612,1,1,1.05,37);village(c,928,618,1,1,1.05,41);
  lakeBand(c);scoopWake(c);
  pines(c,596,668,150);                           // foreground shore pines
  depthStrip(c);
  // title inside scene, reference style
  txt(c,'SCOOPLINE',16,58,40,WHITE,900);
  txt(c,'scooping 2,400 litres raises stall 52 → 68 kt',16,88,14.5,'#ffd9a0',800);
  pill(c,'DUMP ON THE FIRE OR CLIMB OUT HEAVY',138,114,ORANGE,WHITE);
  headingTape(c);
  // ring above hero
  txt(c,'DROP GATE 7/12 · DEAD CENTRE +400',640,112,13,GOLD,900,'center');
  c.strokeStyle='rgba(255,170,70,0.35)';c.lineWidth=26;c.beginPath();c.arc(640,222,86,0,7);c.stroke();
  c.strokeStyle='#ff8a2a';c.lineWidth=14;c.beginPath();c.arc(640,222,86,0,7);c.stroke();
  c.strokeStyle='#f5c04a';c.lineWidth=13;c.setLineDash([26,20]);c.beginPath();c.arc(640,222,86,0.4,7);c.stroke();c.setLineDash([]);
  // speed / altitude floating cards flanking ring
  panel(c,322,158,104,128);txt(c,'SPEED',374,178,11,MUT,800,'center');
  txt(c,'84',374,210,40,WHITE,900,'center');txt(c,'KT · REF 68',374,238,11,MUT,800,'center');
  rr(c,332,252,84,28,5);c.fillStyle=RED;c.fill();txt(c,'STALL 68',374,263,13,WHITE,900,'center');
  txt(c,'clean 52 · full +16',374,276,9.5,WHITE,700,'center');
  panel(c,854,158,118,128);txt(c,'ALTITUDE',913,178,11,MUT,800,'center');
  txt(c,'1,240',913,210,34,WHITE,900,'center');txt(c,'FT · AGL 640',913,238,11,MUT,800,'center');
  txt(c,'V/S +176 fpm',913,258,12,GREEN,900,'center');txt(c,'RIDGE 1,480 FT',913,276,9.5,MUT,800,'center');
  // warm dawn rim glow behind the hero, then spray kicked up by the floats
  const hg=c.createRadialGradient(640,462,40,640,462,360);
  hg.addColorStop(0,'rgba(255,186,110,0.42)');hg.addColorStop(0.6,'rgba(255,150,80,0.16)');hg.addColorStop(1,'rgba(255,140,70,0)');
  c.save();c.translate(640,462);c.scale(1,0.52);c.translate(-640,-462);
  c.fillStyle=hg;c.fillRect(240,100,800,724);c.restore();
  planeRear(c,640,464,1.06,-3);
  scoopSpray(c);
  // dump consequence made visible: dashed water arc tank -> fire front
  c.save();c.strokeStyle='rgba(150,225,255,0.95)';c.lineWidth=5;c.lineCap='round';c.setLineDash([2,13]);
  c.beginPath();c.moveTo(668,548);c.quadraticCurveTo(820,520,884,428);c.stroke();
  c.setLineDash([]);c.fillStyle='rgba(190,240,255,0.95)';
  for(let i=0;i<9;i++){const t=i/8,x=(1-t)*(1-t)*668+2*(1-t)*t*820+t*t*884,y=(1-t)*(1-t)*548+2*(1-t)*t*520+t*t*428;
    c.beginPath();c.arc(x,y,3.2-t*1.2,0,7);c.fill();}
  c.restore();
  pill(c,'ON THE SCOOP ×4',428,592,GREEN,'#0b2c1a');
  pill(c,'STALL MARGIN 16 KT',856,592,GOLD);
  panel(c,352,612,576,34);txt(c,'RADIO · MARA VENN: Tank is full. Stall is 68 now, not 52.',640,629,13,'#ffd9a0',800,'center');
  // left column
  panel(c,14,136,272,148);
  txt(c,'SORTIE 9/16 · EMBER LAKE',28,156,14.5,WHITE,900);
  txt(c,'par 6:40 · pay 1,800 · fire 38%',28,176,11.5,MUT,700);
  [['Scoop a full 2,400 L',1],['Stall 52 → 68 kt through the climb',1],['Drop inside the smoke ring',0],['Fire under 10% by dusk',0],['Land above bingo 96 kg',0]]
    .forEach((g,i)=>{const y=198+i*17;txt(c,g[1]?'✓':'○',30,y,13,g[1]?GREEN:MUT,900);txt(c,g[0],48,y,12,g[1]?WHITE:MUT,700);});
  panel(c,14,292,272,196);
  txt(c,'DECISION · TANK FULL · STALL 68 KT',28,312,12.5,GOLD,900);
  rr(c,26,328,248,68,8);c.fillStyle='rgba(232,118,42,0.30)';c.fill();c.strokeStyle=ORANGE;c.lineWidth=1.8;c.stroke();
  c.beginPath();c.arc(52,362,15,0,7);c.fillStyle=GOLD;c.fill();txt(c,'1',52,363,15,'#181818',900,'center');
  txt(c,'DUMP ON THE FIRE',76,346,15,WHITE,900);
  txt(c,'stall 68 → 52 kt · fire 38% → 7%',76,366,11.5,MUT,700);
  txt(c,'lose the load · lake 2.1 km',76,383,11.5,MUT,700);
  rr(c,26,406,248,68,8);c.fillStyle='rgba(90,140,180,0.28)';c.fill();c.strokeStyle=CYAN;c.lineWidth=1.8;c.stroke();
  c.beginPath();c.arc(52,440,15,0,7);c.fillStyle=CYAN;c.fill();txt(c,'2',52,441,15,'#181818',900,'center');
  txt(c,'CLIMB OUT HEAVY',76,424,15,WHITE,900);
  txt(c,'keep 2,400 L · climb 176 fpm',76,444,11.5,MUT,700);
  txt(c,'stall stays 68 · ridge 1,480 ft',76,461,11.5,MUT,700);
  panel(c,14,496,272,96);
  txt(c,'FUEL 212/420 kg · 38 MIN · 61 KM',28,518,13.5,WHITE,900);
  bar(c,28,536,244,10,212/420,GREEN);
  txt(c,'BINGO 96 kg · lake inside gold arc',28,556,11.5,GREEN,800);
  txt(c,'wind W 14 kt · shear +9 kt at 300 ft',28,574,11,MUT,700);
  // right column
  panel(c,994,36,272,196);
  txt(c,'AIRFRAME · SCOOP DRAG +9%',1008,56,12.5,WHITE,900);
  c.save();c.translate(1064,118);
  poly(c,[[-52,0],[-8,-7],[8,-7],[52,0],[52,7],[8,9],[-8,9],[-52,7]],GREEN);
  poly(c,[[-26,34],[-6,29],[6,29],[26,34],[26,39],[-26,39]],GREEN);
  c.fillStyle='#f3e9d2';c.beginPath();c.ellipse(0,2,10,44,0,0,7);c.fill();
  c.fillStyle='#173a52';c.beginPath();c.ellipse(0,-28,6,11,0,0,7);c.fill();
  c.restore();
  [['L WING',88],['R WING',94],['HULL',82],['ENGINE',91],['PROP',86],['FLOATS',90]]
    .forEach((r,i)=>{const y=72+i*19;txt(c,r[0],1140,y,11,MUT,800);bar(c,1196,y-4,30,8,r[1]/100,r[1]<85?ORANGE:GREEN);txt(c,r[1]+'%',1256,y,10.5,WHITE,800,'right');});
  txt(c,'hull 82% · scoop drag +9%, pulls LEFT',1008,196,11.5,'#ffd9a0',800);
  txt(c,'tank doors sealed · probes down',1008,214,11.5,MUT,700);
  panel(c,994,240,272,92);
  txt(c,'TANK · 2,400 L FULL',1008,260,12.5,WHITE,900);
  // tank cross-section like leading-edge strip
  c.strokeStyle=CYAN;c.lineWidth=5;c.beginPath();c.moveTo(1018,292);c.bezierCurveTo(1090,272,1180,272,1246,288);c.stroke();
  c.strokeStyle='rgba(255,255,255,0.7)';c.lineWidth=2;c.beginPath();c.moveTo(1018,300);c.bezierCurveTo(1090,282,1180,282,1246,296);c.stroke();
  txt(c,'mass 4,212 → 6,612 kg',1008,320,11.5,MUT,700);
  txt(c,'stall 52 → 68 kt',1252,320,11.5,GOLD,900,'right');
  panel(c,994,340,272,252);
  txt(c,'MAP · EMBER LAKE',1008,360,12.5,WHITE,900);
  txt(c,'GOLD = BINGO ARC',1252,360,10.5,GOLD,800,'right');
  c.beginPath();c.arc(1078,462,74,0,7);c.fillStyle='#1d2f3a';c.fill();
  c.strokeStyle='rgba(140,165,205,0.5)';c.lineWidth=1.6;c.stroke();
  c.strokeStyle=GOLD;c.lineWidth=4;c.beginPath();c.arc(1078,462,58,0.5,2.7);c.stroke();
  c.fillStyle=CYAN;c.beginPath();c.ellipse(1058,486,34,15,-0.4,0,7);c.fill();
  c.fillStyle=ORANGE;c.beginPath();c.arc(1108,432,9,0,7);c.fill();
  txt(c,'N',1078,398,11,WHITE,900,'center');
  txt(c,'EMBER',1032,430,9.5,MUT,800);txt(c,'CINDER',1092,524,9.5,MUT,800,'center');
  txt(c,'GATE',1168,398,11,MUT,800);txt(c,'7 / 12',1168,416,13,WHITE,900);
  txt(c,'FIRE 38%',1168,444,12,ORANGE,900);
  txt(c,'stall 68 kt',1168,466,11,MUT,700);
  txt(c,'lake 2.1 km',1168,488,11,MUT,700);
  txt(c,'HOME',1168,520,11,MUT,800);txt(c,'EMBER RWY 27',1168,538,11.5,GREEN,900);
  txt(c,'bingo ring 61 km',1168,560,11,MUT,700);
  instruments(c,[['84',-1.5],['−14°',-0.4],['1,240',-1.9],['274°',-1.2],['176',-2.2],['2,400',-0.6]]);
}
function landing(c,s){
  sky(c);
  ridge(c,470,170,'#5a4a7e',true,0.65);
  fireFront(c);                                   // the fire she's landing heavy beside
  ridge(c,552,104,'#2e5a4a',false,0.4);
  fields(c,500);
  pines(c,452,620,560);
  village(c,120,512,4,2,0.95,53);                // Ember village left of the lane
  village(c,946,500,3,2,0.95,61);                // shore village right
  // lake lane perspective centre, dawn-lit water with foam edges
  const lg=c.createLinearGradient(0,400,0,672);
  lg.addColorStop(0,'#6fc0c8');lg.addColorStop(0.5,'#2e8aa0');lg.addColorStop(1,'#1d5a78');
  poly(c,[[560,400],[720,400],[920,672],[360,672]],lg);
  c.save();c.beginPath();c.moveTo(560,400);c.lineTo(720,400);c.lineTo(920,672);c.lineTo(360,672);c.closePath();c.clip();
  const rg2=c.createLinearGradient(520,0,760,0);
  rg2.addColorStop(0,'rgba(255,170,90,0)');rg2.addColorStop(0.5,'rgba(255,196,120,0.45)');rg2.addColorStop(1,'rgba(255,170,90,0)');
  c.fillStyle=rg2;c.fillRect(360,400,560,272);
  const lr=rng(17);
  for(let i=0;i<60;i++){const y=410+lr()*252,x=640+(lr()-0.5)*(180+(y-400)*1.5);
    c.strokeStyle=lr()<0.45?'rgba(255,214,150,0.85)':'rgba(255,255,255,0.5)';c.lineWidth=2;
    c.beginPath();c.moveTo(x,y);c.lineTo(x+14+lr()*40,y);c.stroke();}
  c.restore();
  c.strokeStyle='rgba(255,255,255,0.85)';c.lineWidth=4;c.lineCap='round';
  c.beginPath();c.moveTo(560,400);c.lineTo(360,672);c.moveTo(720,400);c.lineTo(920,672);c.stroke();
  c.fillStyle='rgba(255,255,255,0.92)';
  for(let i=0;i<7;i++){const y=424+i*36,w=10+i*7;c.fillRect(640-w/2,y,w,7+i*2);}
  txt(c,'27',640,540,44,WHITE,900,'center');
  // PAPI stack left of lane
  panel(c,452,448,34,104,'rgba(13,20,36,0.95)');
  [WHITE,WHITE,RED,RED].forEach((col,i)=>{c.beginPath();c.arc(469,468+i*24,9,0,7);c.fillStyle=col;c.fill();});
  txt(c,'PAPI',469,440,10,WHITE,900,'center');
  depthStrip(c);headingTape(c);
  panel(c,14,60,300,168);
  txt(c,'DECISION · FINAL EMBER LAKE',28,82,12.5,GOLD,900);
  rr(c,26,98,276,54,8);c.fillStyle='rgba(61,220,132,0.22)';c.fill();c.strokeStyle=GREEN;c.lineWidth=1.8;c.stroke();
  c.beginPath();c.arc(52,125,14,0,7);c.fillStyle=GREEN;c.fill();txt(c,'1',52,126,14,'#181818',900,'center');
  txt(c,'LAND HEAVY · LAKE 27',74,116,14.5,WHITE,900);
  txt(c,'approach 84 kt · spray +40 m · hull −6%',74,136,11,MUT,700);
  rr(c,26,162,276,54,8);c.fillStyle='rgba(90,140,180,0.28)';c.fill();c.strokeStyle=CYAN;c.lineWidth=1.8;c.stroke();
  c.beginPath();c.arc(52,189,14,0,7);c.fillStyle=CYAN;c.fill();txt(c,'2',52,190,14,'#181818',900,'center');
  txt(c,'GO AROUND + DUMP',74,180,14.5,WHITE,900);
  txt(c,'stall 68 → 52 · fuel −38 kg · fire +8%',74,200,11,MUT,700);
  panel(c,966,60,300,168);
  txt(c,'FINAL · EMBER LAKE 27',982,82,12.5,MUT,800);
  txt(c,'84 KT',982,114,32,WHITE,900);
  txt(c,'approach 84 kt · stall 68 (clean 52)',982,140,11.5,'#ffd9a0',700);
  txt(c,'640 FT',982,168,28,WHITE,900);
  txt(c,'AGL 640 · V/S −420 fpm',982,192,11.5,MUT,700);
  txt(c,'ON PATH · PAPI WWRR',982,212,11.5,GREEN,900);
  pill(c,'HOLD THE CRAB 11°',1046,262,GREEN,'#0b2c1a');
  panel(c,1010,430,232,142,CREAM);
  txt(c,'LANDING CHECK',1026,452,13,'#333',900);
  ['TANK FULL — LAND HEAVY','PROBES UP','FLAPS 2','HULL STEP CLEAR','BRAKES TESTED'].forEach((t,i)=>
    txt(c,'✓ '+t,1026,478+i*19,11.5,'#333',800));
  panel(c,14,548,360,96);
  txt(c,'FUEL 148/420 kg · 24 MIN · 41 KM RANGE',28,572,13.5,WHITE,900);
  txt(c,'BINGO 96 kg · lake inside gold arc',28,596,11.5,GREEN,800);
  txt(c,'wind W 14 kt · shear +9 kt at 300 ft',28,618,11,MUT,700);
  pill(c,'TANK FULL · STALL 68 · SPRAY +40 M',640,600,GOLD);
  panel(c,800,596,466,48);
  txt(c,'RADIO · EMBER TOWER: Wind 268 at 14, gusting 20. Lake 27, cleared heavy.',820,620,12,'#ffd9a0',800);
  // nose bottom centre (cockpit hint, reference style)
  c.beginPath();c.ellipse(640,700,86,44,0,Math.PI,0);c.fillStyle='#2a2f38';c.fill();
  c.beginPath();c.arc(640,664,13,0,7);c.fillStyle=RED;c.fill();txt(c,'42',640,665,11,WHITE,900,'center');
  instruments(c,[['84',-1.5],['−4°',-0.9],['640',-2.2],['274°',-1.2],['−420',-0.5],['2,400',-0.6]]);
}
function debrief(c,s){
  c.fillStyle=vgrad(c,0,0,0,800,[[0,'#1d2a52'],[0.55,'#43304e'],[1,'#5a3a28']]);c.fillRect(0,0,1280,800);
  depthStrip(c);
  txt(c,'DEBRIEF · SORTIE 9/16 · EMBER LAKE',16,58,30,WHITE,900);
  txt(c,'Ember Lake → Cinder Bay · 7,200 litres dropped · fire held at 7%',16,86,13.5,MUT,700);
  panel(c,1010,36,254,92);
  txt(c,'LANDING GRADE',1137,54,10.5,MUT,800,'center');
  txt(c,'A',1064,94,52,GREEN,900,'center');txt(c,'912 / 1000',1168,84,19,WHITE,900,'center');
  txt(c,'MEDAL · GOLD',1168,108,11,GOLD,900,'center');
  panel(c,16,108,800,352);
  txt(c,'FLIGHT RECORDER · ALT / SPEED / STALL / TANK',32,132,12.5,WHITE,900);
  c.fillStyle='rgba(90,140,180,0.16)';c.fillRect(52,152,728,150);
  txt(c,'FULL TANK BAND',66,172,10.5,MUT,800);txt(c,'LIGHT AGAIN',66,322,10.5,'#ffd9a0',800);
  c.strokeStyle='rgba(255,255,255,0.18)';c.strokeRect(52,152,728,190);
  const line=(pts,col)=>{c.strokeStyle=col;c.lineWidth=3.4;c.beginPath();
    pts.forEach((p,i)=>{const x=52+i*104,y=342-p;i?c.lineTo(x,y):c.moveTo(x,y);});c.stroke();};
  line([50,140,95,165,80,150,60,45],'#7fc4d8');
  line([90,120,70,110,85,115,95,80],GREEN);
  line([60,60,150,150,60,60,150,60],RED);
  line([20,170,170,40,20,170,170,30],WHITE);
  [['SCOOP',210,GOLD],['DUMP',470,ORANGE],['TD',752,GREEN]].forEach(([t,x,col])=>{
    c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(x,152);c.lineTo(x,342);c.stroke();
    rr(c,x-30,146,60,20,5);c.fillStyle='rgba(13,20,36,0.9)';c.fill();c.strokeStyle=col;c.stroke();txt(c,t,x,156,10.5,col,900,'center');});
  txt(c,'— ALT ft',66,366,11.5,CYAN,800);txt(c,'— SPEED kt',170,366,11.5,GREEN,800);
  txt(c,'— STALL kt',286,366,11.5,RED,800);txt(c,'— TANK L',392,366,11.5,WHITE,800);
  txt(c,'margin 6 kt at 1:40 · the dump bought it back',800,366,11.5,'#ffd9a0',800,'right');
  [['SINK','212 fpm','grease < 220'],['CENTRELINE','2.4 m','true < 4 m'],['SPRAY','40 m','heavy hull +18 m']]
    .forEach((r,i)=>{const x=52+i*250;txt(c,r[0],x,398,10.5,MUT,800);
      txt(c,r[1],x,424,24,WHITE,900);txt(c,r[2],x,446,11,MUT,700);});
  panel(c,832,140,432,320);
  txt(c,'WHAT HAPPENED, IN ORDER',848,164,12.5,WHITE,900);
  [['0:00','scoop 0 → 2,400 L · stall 52 → 68 kt',GREEN],
   ['1:40','climb heavy 176 fpm · ridge by 90 ft',GOLD],
   ['2:55','DUMPED on fire · stall 68 → 52 kt',ORANGE],
   ['3:30','fire 38% → 19% · smoke ring clean',GOLD],
   ['4:20','second scoop · hull 88% → 82%',GOLD],
   ['5:10','dump two · fire 19% → 7%',ORANGE],
   ['6:05','land heavy · spray 40 m · bingo +52',GREEN]]
   .forEach((r,i)=>{const y=192+i*30;c.beginPath();c.arc(856,y,5,0,7);c.fillStyle=r[2];c.fill();
     txt(c,r[0]+'  '+r[1],872,y,12.5,WHITE,700);});
  rr(c,848,404,400,44,8);c.fillStyle='rgba(90,140,180,0.35)';c.fill();
  txt(c,'NEXT SORTIE · CINDER BAY',864,420,12.5,WHITE,900);
  txt(c,'fire 46% · par 7:10 · pay 2,100 · hull worn 18%',864,438,11.5,MUT,700);
  panel(c,16,476,800,150,'rgba(74,48,26,0.92)');
  txt(c,'CRASH INVESTIGATOR · THE ONE YOU AVOIDED',32,500,12.5,GOLD,900);
  txt(c,'CLIMBING HEAVY AT 74 KT — at stall 68 the margin was 6 kt.',32,532,15.5,WHITE,900);
  txt(c,'LESSON: dump while the lake is still under you.',32,562,13.5,'#ffd9a0',800);
  txt(c,'Heavy, wet, and home. Fire held, bingo respected.',32,592,13,MUT,700);
  panel(c,832,476,432,150);
  txt(c,'FEATS EARNED',848,500,12.5,WHITE,900);
  ['✓ Full scoop at 62 kt','✓ Drop inside the smoke ring','✓ Bingo respected'].forEach((t,i)=>
    txt(c,t,848,532+i*28,13,GREEN,800));
  panel(c,16,642,1248,104);
  txt(c,'MARA VENN: “Heavy is honest. Light lies. You dumped in time.”',32,676,16,'#ffd9a0',800);
  txt(c,'ENTER hangar · R fly it again · H turnaround',32,708,12,MUT,700);
  pill(c,'SCORE 28,460',1160,694,GOLD);
}
function hangar(c,s){
  const g=c.createLinearGradient(0,23,0,800);
  g.addColorStop(0,'#43386e');g.addColorStop(0.4,'#a85a5e');g.addColorStop(0.72,'#e08a4a');g.addColorStop(1,'#f2b05c');
  c.fillStyle=g;c.fillRect(0,23,1280,777);
  const hsg=c.createRadialGradient(1090,120,8,1090,120,240);
  hsg.addColorStop(0,'rgba(255,220,150,0.9)');hsg.addColorStop(1,'rgba(255,170,90,0)');
  c.fillStyle=hsg;c.fillRect(820,0,460,380);
  cloudBand(c,1020,96,420,'rgba(190,100,110,0.8)');
  cloudBand(c,300,64,420,'rgba(140,86,124,0.75)');
  depthStrip(c);
  txt(c,'HANGAR · EMBER LAKE',16,58,32,WHITE,900);
  panel(c,16,78,560,30);txt(c,'DAY 2 · Fire 38% · wind W 14 kt · 8/16 sorties graded · best A',30,93,12.5,WHITE,800);
  pill(c,'NEXT: CINDER BAY · FIRE 46%',128,128,GOLD);
  // arched hangar left 2/3
  c.beginPath();c.moveTo(90,620);c.lineTo(90,300);c.quadraticCurveTo(90,150,470,150);
  c.quadraticCurveTo(850,150,850,300);c.lineTo(850,620);c.closePath();
  c.fillStyle='#46536b';c.fill();c.strokeStyle='rgba(20,30,48,0.7)';c.lineWidth=3;c.stroke();
  c.save();c.clip();
  c.strokeStyle='rgba(20,30,48,0.35)';c.lineWidth=2;
  for(let i=0;i<10;i++){c.beginPath();c.moveTo(90+i*84,620);c.lineTo(90+i*84,150);c.stroke();}
  c.restore();
  txt(c,'EMBER LAKE AIR SERVICE',470,196,21,'rgba(255,255,255,0.85)',900,'center');
  // side-profile plane (hangar reference style)
  c.save();c.translate(470,420);
  c.fillStyle='rgba(10,20,30,0.3)';c.beginPath();c.ellipse(0,128,300,16,0,0,7);c.fill();
  // floats + struts + wheels
  c.strokeStyle='#3d2f1e';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(-120,40);c.lineTo(-150,96);c.moveTo(60,44);c.lineTo(30,96);c.moveTo(-40,52);c.lineTo(-60,96);c.stroke();
  poly(c,[[-240,96],[170,96],[205,108],[170,120],[-215,120],[-248,108]],'#c94a30');
  poly(c,[[-240,96],[170,96],[185,104],[-228,104]],'#f3e9d2');
  [-150,30].forEach(x=>{c.beginPath();c.arc(x,126,17,0,7);c.fillStyle='#222';c.fill();
    c.beginPath();c.arc(x,126,7,0,7);c.fillStyle='#bbb';c.fill();});
  // fuselage profile
  c.beginPath();c.moveTo(-258,-58);c.bezierCurveTo(-262,-6,-220,34,-140,48);
  c.bezierCurveTo(-30,64,150,58,238,26);c.bezierCurveTo(282,10,292,-16,268,-34);
  c.bezierCurveTo(200,-72,40,-84,-90,-80);c.bezierCurveTo(-190,-76,-254,-72,-258,-58);c.closePath();
  c.fillStyle=vgrad(c,0,-84,0,64,[[0,'#fdf6e0'],[0.55,'#f1e5cb'],[1,'#d3b478']]);c.fill();
  c.strokeStyle='rgba(90,55,15,0.55)';c.lineWidth=2;c.stroke();
  c.strokeStyle='#1f7a78';c.lineWidth=9;c.beginPath();c.moveTo(-250,-6);c.bezierCurveTo(-60,16,140,14,272,-20);c.stroke();
  c.strokeStyle='#c8402e';c.lineWidth=4;c.beginPath();c.moveTo(-250,6);c.bezierCurveTo(-60,28,140,26,268,-8);c.stroke();
  // canopy + windows
  poly(c,[[96,-76],[196,-62],[228,-34],[120,-34]],'#3d7ea6');
  c.strokeStyle='#5a3c14';c.lineWidth=2.4;c.beginPath();c.moveTo(160,-70);c.lineTo(168,-34);c.stroke();
  for(let i=0;i<4;i++){rr(c,-30+i*34,-52,20,17,5);c.fillStyle='#173a52';c.fill();}
  txt(c,'SCOOP RUNNER',-150,-34,15,'#a83a20',900);txt(c,'C-SCOOP',-150,-8,19,'#333',900);
  txt(c,'TANK 2,400 L',30,38,12,'#7a3c08',900,'center');
  // high wing + nacelle + prop
  poly(c,[[-96,-92],[150,-92],[176,-74],[-70,-74]],'#cbb27e');c.strokeStyle='rgba(90,55,15,0.6)';c.lineWidth=2;c.beginPath();c.moveTo(-96,-92);c.lineTo(150,-92);c.lineTo(176,-74);c.lineTo(-70,-74);c.closePath();c.stroke();
  poly(c,[[120,-92],[150,-92],[176,-74],[146,-74]],'#e8762a');
  c.beginPath();c.ellipse(196,-44,34,58,0,0,7);c.fillStyle='rgba(20,32,48,0.12)';c.fill();
  c.strokeStyle='rgba(20,32,48,0.3)';c.lineWidth=2;c.stroke();
  poly(c,[[192,-100],[200,-100],[198,-44],[194,-44]],'rgba(18,28,40,0.6)');
  poly(c,[[192,12],[200,12],[198,-44],[194,-44]],'rgba(18,28,40,0.6)');
  c.beginPath();c.ellipse(168,-44,26,34,0,0,7);c.fillStyle='#e0bc76';c.fill();
  c.strokeStyle='rgba(90,55,15,0.55)';c.stroke();
  c.beginPath();c.arc(196,-44,8,0,7);c.fillStyle='#2a2f38';c.fill();
  // tail fin
  poly(c,[[-258,-58],[-238,-138],[-186,-132],[-196,-66]],'#c8402e');
  poly(c,[[-238,-138],[-186,-132],[-190,-104],[-232,-108]],'#e8762a');
  txt(c,'42',-222,-84,19,WHITE,900,'center');
  poly(c,[[-262,20],[-196,8],[-192,24],[-252,34]],'#d9c69a');
  c.restore();
  // crew + fuel truck + crates
  [[640,'#2e8a7a'],[688,'#e8a33a']].forEach(([x,col])=>{
    c.beginPath();c.arc(x,560,10,0,7);c.fillStyle='#f2c49b';c.fill();
    c.fillStyle=col;rr(c,x-9,570,18,32,6);c.fill();
    c.strokeStyle='#2a2f38';c.lineWidth=6;c.lineCap='round';
    c.beginPath();c.moveTo(x-4,600);c.lineTo(x-6,626);c.moveTo(x+4,600);c.lineTo(x+7,626);c.stroke();});
  rr(c,724,556,128,46,11);c.fillStyle='#e8e2d2';c.fill();c.strokeStyle='#8a7a5c';c.lineWidth=2;c.stroke();
  txt(c,'FUEL',788,579,17,'#333',900,'center');
  [748,824].forEach(x=>{c.beginPath();c.arc(x,606,12,0,7);c.fillStyle='#222';c.fill();
    c.beginPath();c.arc(x,606,5,0,7);c.fillStyle='#bbb';c.fill();});
  [[120,566],[168,566],[144,522]].forEach(([x,y])=>{c.fillStyle='#7a5a34';c.fillRect(x,y,44,40);
    c.strokeStyle='rgba(40,26,12,0.6)';c.strokeRect(x,y,44,40);});
  txt(c,'WATER',142,586,9,WHITE,900,'center');
  pines(c,640,760,70);
  pill(c,'tank drained · fuelled 212 kg · hull patched · fire at 38%',470,652,'rgba(17,28,48,0.95)',WHITE);
  // fleet cards bottom
  panel(c,16,684,856,100);
  txt(c,'FLEET · 4 AIRFRAMES',32,704,12.5,WHITE,900);
  [['SL-42 KESTREL','stall 52 · cruise 104','2,400 L · hull 82%',1],
   ['SL-41 PLOVER','stall 48 · cruise 96','1,800 L · hull 90%',0],
   ['SL-43 HARRIER','stall 57 · cruise 112','3,000 L · hull 74%',0],
   ['SL-44 OSPREY','stall 61 · cruise 121','2,200 L · twin',0]]
   .forEach((r,i)=>{const x=32+i*208;rr(c,x,718,196,54,8);
     c.fillStyle=r[3]?'rgba(200,64,46,0.45)':'rgba(90,140,180,0.25)';c.fill();
     c.strokeStyle=r[3]?ORANGE:'rgba(140,165,205,0.4)';c.lineWidth=1.6;c.stroke();
     txt(c,r[0],x+12,734,12.5,WHITE,900);txt(c,r[1],x+12,752,10.5,MUT,700);txt(c,r[2],x+12,766,10.5,MUT,700);});
  // right column
  panel(c,888,150,378,252);
  txt(c,'SORTIE BOARD · 16',904,172,13,WHITE,900);
  [['9. Ember Lake','Fire drop 1,800',1],['10. Cinder Bay','Fire drop 2,100',0],
   ['11. Ashford Ridge','Wind run 2,400',0],['12. Last Light','Dusk drop 3,000',0],
   ['13. Smoke Hollow','Probe 1,600',0],['14. Twin Lakes','Relay 2,600',0],
   ['15. Ember Lake II','Fire drop 2,200',0]]
   .forEach((r,i)=>{const y=198+i*28;if(r[2]){rr(c,898,y-12,358,24,5);c.fillStyle='rgba(245,166,35,0.35)';c.fill();}
     txt(c,r[0],904,y,12.5,WHITE,r[2]?900:700);txt(c,r[1],1250,y,11.5,MUT,700,'right');});
  panel(c,888,414,378,370);
  txt(c,'TURNAROUND · MINUTES ARE MONEY',904,436,13,WHITE,900);
  [['Refuel 212 kg','9 min · 40 cr'],['Patch hull 82% → 100%','22 min · 75 cr'],
   ['Scoop probes ×2','14 min · 30 cr'],['Wash the smoke off','6 min · 10 cr'],
   ['Refit draft: pick 1 of 3','6 min · 0 cr']]
   .forEach((r,i)=>txt(c,r[0]+' · '+r[1],904,464+i*26,12.5,WHITE,700));
  txt(c,'REFIT DRAFT · PICK 1 OF 3',904,612,12,GOLD,900);
  ['1 Wide scoop doors · dump 4s → 3s · 60 cr',
   '2 Light tank liner · −180 kg · stall −2 · 80 cr',
   '3 Hull patch kit · wear −50% · 50 cr']
   .forEach((t,i)=>txt(c,t,904,640+i*26,12,WHITE,700));
  pill(c,'LAUNCH SORTIE 10 · CINDER BAY',1077,742,GREEN,'#0b2c1a');
}
export function createRenderer(canvas){
  const c=canvas.getContext('2d');
  return { draw(s){ c.clearRect(0,0,1280,800);
    if(s.screen==='landing')landing(c,s); else if(s.screen==='debrief')debrief(c,s);
    else if(s.screen==='hangar')hangar(c,s); else cover(c,s); } };
}
