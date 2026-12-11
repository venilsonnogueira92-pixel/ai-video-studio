/* AI VIDEO STUDIO — cena de teste (8 s). Cenário, luz, Daniel, livro, câmera e draw(t).
   Código idêntico ao artefato aprovado. Carregar PRIMEIRO. */
const W=540,H=960,S=2,T=8,c=document.getElementById('c'),b=document.getElementById('b');
c.width=W*S;c.height=H*S;let g=c.getContext('2d');
const cl=(v,a=0,z=1)=>Math.min(z,Math.max(a,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,lerp=(a,z,t)=>a+(z-a)*t;
const rnd=s=>{const x=Math.sin(s*127.1+3.7)*43758.5;return x-Math.floor(x)};
const lg=(y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach(a=>q.addColorStop(a[0],a[1]));return q};
const glow=(x,y,r,col)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const ell=(x,y,rx,ry)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const poly=(p,f)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();if(f)g.fill()};

/* ---------- pre-rendered background (wall, window, shelf, floor) ---------- */
const BW=W+300,BH=H+300,BS=1.5,bgc=document.createElement('canvas');bgc.width=BW*BS;bgc.height=BH*BS;
function web(x,y,sx,sy,r){g.strokeStyle='rgba(210,220,235,.22)';g.lineWidth=.8;
 for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;g.beginPath();g.moveTo(x,y);g.lineTo(x+sx*Math.cos(a)*r,y+sy*Math.sin(a)*r);g.stroke()}
 for(let k=1;k<5;k++){g.beginPath();for(let i=0;i<=5;i++){const a=i/5*Math.PI/2,rr=r*k/5*(1-.1*Math.sin(i*2.3+k));const px=x+sx*Math.cos(a)*rr,py=y+sy*Math.sin(a)*rr;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}}
function bgdraw(){
 g.fillStyle=lg(-150,H+150,[0,'#17252f'],[.55,'#0f1922'],[1,'#080c10']);g.fillRect(-150,-150,BW,BH);
 for(let x=-150;x<W+150;x+=26){g.fillStyle='rgba(120,160,170,.045)';g.fillRect(x,-150,12,670)}
 for(let y=-120;y<520;y+=44)for(let x=-140;x<W+150;x+=52){const o=(Math.round(y/44)&1)*26;g.fillStyle='rgba(160,190,200,.05)';poly([[x+o,y-9],[x+o+7,y],[x+o,y+9],[x+o-7,y]],1)}
 for(let i=0;i<36;i++)glow(rnd(i)*W,rnd(i+60)*560,30+rnd(i+9)*80,rnd(i+3)>.5?'rgba(0,0,0,.28)':'rgba(70,95,60,.12)');
 g.fillStyle=lg(516,760,[0,'#1e140c'],[1,'#120c07']);g.fillRect(-150,516,BW,250);g.fillStyle='#34210f';g.fillRect(-150,512,BW,8);
 for(let x=-130;x<W+150;x+=90){g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=3;g.strokeRect(x,545,70,140);g.strokeStyle='rgba(255,220,170,.07)';g.lineWidth=1.5;g.strokeRect(x+3,548,64,134)}
 /* window */
 g.save();g.beginPath();g.rect(50,170,150,310);g.clip();
 g.fillStyle=lg(170,480,[0,'#070d28'],[.7,'#26335e'],[1,'#3c4a78']);g.fillRect(50,170,150,310);
 for(let i=0;i<40;i++){g.fillStyle=`rgba(255,255,255,${.3+rnd(i)*.6})`;g.fillRect(50+rnd(i+1)*150,170+rnd(i+2)*150,1.4,1.4)}
 glow(150,235,90,'rgba(190,210,255,.38)');g.fillStyle='#e4eaff';ell(150,235,17,17);
 for(let i=0;i<7;i++){const x=40+i*26,h=40+rnd(i+30)*50;g.fillStyle='#0a0f22';g.fillRect(x,480-h,24,h);poly([[x-3,480-h],[x+12,480-h-16],[x+27,480-h]],1);if(rnd(i+40)>.35){g.fillStyle='#ffb867';g.fillRect(x+8,480-h+10,7,9);glow(x+11,480-h+14,16,'rgba(255,170,80,.25)')}}
 glow(125,475,100,'rgba(150,170,210,.3)');g.restore();
 g.strokeStyle='#08090d';g.lineWidth=10;g.strokeRect(50,170,150,310);g.lineWidth=6;g.beginPath();g.moveTo(125,170);g.lineTo(125,480);g.moveTo(50,325);g.lineTo(200,325);g.stroke();
 g.fillStyle='rgba(255,255,255,.045)';poly([[56,176],[110,176],[70,470],[56,470]],1);g.fillStyle='#16110c';g.fillRect(36,480,178,10);
 g.fillStyle='#0a0f17';g.beginPath();g.moveTo(14,150);g.lineTo(72,150);g.quadraticCurveTo(52,300,74,474);g.lineTo(36,486);g.quadraticCurveTo(14,320,14,150);g.fill();
 g.beginPath();g.moveTo(236,150);g.lineTo(180,150);g.quadraticCurveTo(204,290,178,470);g.lineTo(222,486);g.quadraticCurveTo(240,320,236,150);g.fill();
 /* shelf */
 g.fillStyle='#2e1e11';g.fillRect(335,330,200,9);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(335,339,200,14);
 [['#5a2030',34],['#22405a',46],['#4a4420',38],['#3a2a1a',48],['#2a3a2a',36]].forEach((k,i)=>{const x=345+i*15;g.fillStyle=k[0];g.fillRect(x,330-k[1],13,k[1]);g.fillStyle='#b8943f';g.fillRect(x,330-k[1]+8,13,2)});
 g.fillStyle='rgba(150,190,170,.22)';g.beginPath();g.roundRect(440,294,32,36,7);g.fill();g.fillStyle='rgba(120,60,40,.45)';g.fillRect(442,310,28,18);g.fillStyle='#3a2a1a';g.fillRect(442,290,28,6);
 g.fillStyle='rgba(200,210,230,.2)';g.beginPath();g.roundRect(485,304,20,26,5);g.fill();
 /* frames */
 g.save();g.translate(285,160);g.rotate(-.07);g.fillStyle='#3a2810';g.fillRect(-34,-44,68,88);g.fillStyle='#0d1118';g.fillRect(-28,-38,56,76);g.fillStyle='#1d2632';ell(0,-8,11,11);g.fillRect(-16,2,32,30);g.strokeStyle='rgba(200,210,230,.2)';g.lineWidth=.8;g.beginPath();g.moveTo(-28,-38);g.lineTo(-6,-8);g.lineTo(-14,14);g.stroke();g.restore();
 g.save();g.translate(440,170);g.rotate(.05);g.fillStyle='#3a2810';g.fillRect(-34,-44,68,88);g.fillStyle='#161d28';g.fillRect(-28,-38,56,76);glow(0,0,40,'rgba(120,140,170,.12)');g.restore();
 web(-150,-150,1,1,300);web(W+150,-150,-1,1,230);web(W+150,520,-1,-1,120);
 /* floor */
 g.fillStyle='#120b06';g.fillRect(-150,700,BW,H);
 for(let i=-8;i<10;i++){const x0=270+i*95;g.fillStyle=`hsl(${24+rnd(i+70)*6},${35+rnd(i+71)*10}%,${9+rnd(i+72)*5}%)`;poly([[x0,700],[x0+95,700],[270+(i+1)*95*2.4,H+150],[270+i*95*2.4,H+150]],1);
  g.strokeStyle='rgba(0,0,0,.65)';g.lineWidth=2;g.beginPath();g.moveTo(x0,700);g.lineTo(270+i*95*2.4,H+150);g.stroke()}
 g.lineWidth=1;for(let i=0;i<90;i++){const x=rnd(i)*BW-150,y=710+rnd(i+5)*250;g.strokeStyle=`rgba(255,230,190,${.03+rnd(i+9)*.06})`;g.beginPath();g.moveTo(x,y);g.lineTo(x+10+rnd(i+2)*50,y+rnd(i+3)*5);g.stroke()}
 g.fillStyle=lg(700,H+150,[0,'rgba(0,0,0,.6)'],[.22,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.55)']);g.fillRect(-150,700,BW,H);
 g.fillStyle='#2a1a10';g.fillRect(-150,688,BW,13);g.fillStyle='rgba(255,220,170,.12)';g.fillRect(-150,688,BW,1.5)}
function mkbg(){const sg=g;g=bgc.getContext('2d');g.scale(BS,BS);g.translate(150,150);bgdraw();g=sg}

/* ---------- Daniel (same geometric design, richer shading and acting) ---------- */
function eye(x,y,K){const rx=3.7+2*K.sh,ry=Math.max((3.9+3*K.sh)*K.open,.3);
 g.fillStyle='#f4efe8';ell(x,y,rx,ry);
 if(ry>.9){const px=x+K.gx,py=y+K.gy;g.fillStyle='#5a3416';ell(px,py,2.7+K.sh*.6,Math.min(2.7+K.sh*.6,ry));g.fillStyle='#120804';const r=1.35*(1-.45*K.sh);ell(px,py,r,r);g.fillStyle='rgba(255,255,255,.92)';ell(px-.9,py-1,.8,.8)}
 g.strokeStyle='#2a170d';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,rx,ry,0,Math.PI,0);g.stroke()}
function head(K){
 g.fillStyle='#d39a74';ell(-17,2,3.4,4);ell(17,2,3.4,4);
 g.fillStyle='#e0ac86';ell(0,0,17,17);
 g.fillStyle='rgba(120,60,40,.14)';g.beginPath();g.arc(0,0,17,-Math.PI/2,Math.PI/2);g.arc(5,0,15,Math.PI/2,-Math.PI/2,true);g.fill();
 g.fillStyle=`rgba(230,110,100,${.16+.14*K.sh})`;ell(-10,6,4,2.5);ell(10,6,4,2.5);
 g.fillStyle='#3b2416';g.beginPath();
 [[-18,2],[-20,-10],[-14,-14],[-15,-22],[-7,-17],[-3,-25],[3,-18],[10,-23],[12,-15],[19,-14],[17,-6],[10,-8],[3,-11],[-6,-9],[-12,-5]].forEach((p,i)=>{const x=p[0]+K.sw*Math.max(0,-p[1]-8)/16;i?g.lineTo(x,p[1]):g.moveTo(x,p[1])});g.fill();
 g.lineWidth=1;g.strokeStyle='rgba(200,160,120,.45)';[[-6,-20,-2,-24,2,-19],[6,-20,10,-23,12,-17],[-13,-12,-15,-18,-12,-21]].forEach(a=>{g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(a[2],a[3],a[4],a[5]);g.stroke()});
 g.strokeStyle='rgba(150,185,255,.5)';g.lineWidth=1.5;g.beginPath();g.arc(0,0,17.4,Math.PI*.62,Math.PI*1.28);g.stroke();
 g.strokeStyle=`rgba(255,175,95,${.15+.55*K.gl})`;g.beginPath();g.arc(0,0,17.4,-Math.PI*.3,Math.PI*.35);g.stroke();
 g.strokeStyle='rgba(120,60,40,.5)';g.lineWidth=1.1;g.beginPath();g.moveTo(0,3);g.quadraticCurveTo(2.2,6,-.5,7);g.stroke();
 eye(-7,0,K);eye(7,0,K);
 const bl=K.sh*5+K.cur*3.2,bR=K.sh*5+K.cur*.6,k=K.conf;g.strokeStyle='#1a0d06';g.lineWidth=1.9;g.lineCap='round';g.beginPath();
 g.moveTo(-11,-7-bl+2*k);g.lineTo(-3,-8-bl-2*k);g.moveTo(3,-8-bR-2*k);g.lineTo(11,-7-bR+2*k);g.stroke();
 if(K.sh>.2){g.fillStyle='#3a1010';ell(0,10.5,2.4+2*K.sh,1+4.5*K.sh);g.fillStyle='#e8e0d0';g.fillRect(-2,10.5-(1+4.5*K.sh)+.4,4,1.3)}
 else{g.strokeStyle='#8a3b2a';g.lineWidth=1.3;g.beginPath();g.moveTo(-3.5,10);g.quadraticCurveTo(0,10+1.6*(1-k)-.8*k,3.5,10-.5*k);g.stroke()}}
function arm(sx,tx,ty){const sy=-86,l=25,dx=tx-sx,dy=ty-sy,d=Math.min(Math.hypot(dx,dy),2*l-.5),a=Math.atan2(dy,dx),B=Math.acos(cl(d/(2*l),-1,1)),ea=a+B,ex=sx+l*Math.cos(ea),ey=sy+l*Math.sin(ea),fa=Math.atan2(ty-ey,tx-ex),hx=ex+l*Math.cos(fa),hy=ey+l*Math.sin(fa);
 g.strokeStyle='#1c2e68';g.lineWidth=11;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.stroke();g.lineWidth=10;g.beginPath();g.moveTo(ex,ey);g.lineTo(hx,hy);g.stroke();
 g.strokeStyle='#101c48';g.lineWidth=11;g.beginPath();g.moveTo(hx-Math.cos(fa)*6,hy-Math.sin(fa)*6);g.lineTo(hx-Math.cos(fa)*3,hy-Math.sin(fa)*3);g.stroke();
 g.fillStyle='#e0ac86';ell(hx+Math.cos(fa)*3,hy+Math.sin(fa)*3,5,5)}
function dan(x,y,s,t,K){g.save();g.translate(x+K.rec,y);g.scale(s,s);g.lineCap='round';g.lineJoin='round';
 const br=Math.sin(t*2.1);
 [-8,8].forEach(dx=>{g.strokeStyle='#0b0c14';g.lineWidth=12;g.beginPath();g.moveTo(dx,-46);g.lineTo(dx,-4);g.stroke();g.fillStyle='#ecebf0';ell(dx,-2,10,5.5);g.fillStyle='#16161e';g.fillRect(dx-9,0,18,2.5)});
 g.save();g.translate(0,-67);g.scale(1,1+br*.012);g.translate(0,67);
 const tg=g.createLinearGradient(-17,0,17,0);tg.addColorStop(0,'#2d4390');tg.addColorStop(.5,'#1c2e68');tg.addColorStop(1,'#101c48');
 g.fillStyle=tg;g.beginPath();g.roundRect(-17,-92,34,50,8);g.fill();
 g.fillStyle='#0b0f22';poly([[-6,-92],[0,-81],[6,-92]],1);g.strokeStyle='#3f5aa8';g.lineWidth=1.3;g.beginPath();g.moveTo(0,-81);g.lineTo(0,-43);g.stroke();
 g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=1.2;[[-9,-70,-12,-52],[8,-66,11,-50]].forEach(a=>{g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(a[0]+2,(a[1]+a[3])/2,a[2],a[3]);g.stroke()});
 g.fillStyle='#14204c';g.fillRect(-17,-46,34,4);
 g.strokeStyle='rgba(150,185,255,.5)';g.lineWidth=1.4;g.beginPath();g.moveTo(-16.5,-86);g.lineTo(-16.5,-50);g.stroke();
 g.strokeStyle=`rgba(255,170,90,${.2+.55*K.gl})`;g.beginPath();g.moveTo(16.5,-86);g.lineTo(16.5,-50);g.stroke();g.restore();
 arm(-18,lerp(-26,-6,K.lift)+Math.sin(t*1.7)*.6,lerp(-52,-90,K.lift));
 arm(18,lerp(24,58,K.reach),lerp(-50,-68,K.reach)+Math.sin(t*1.7+1)*.5);
 g.fillStyle='#c8956f';g.fillRect(-5,-97,10,9);
 g.translate(0,-92);g.rotate(K.head);g.translate(0,-16);head(K);g.restore()}
function state(t){const bl=[1.15,3.9,4.95,6.6].reduce((m,x)=>Math.max(m,1-Math.abs(t-x)/.09),0),sh=ease(cl((t-5)/.7)),gz=ease(cl((t-1.2)/.6));
 return{open:1-cl(bl,0,.92),reach:ease(cl((t-1.3)/1.1)),lift:ease(cl((t-5.2)/.8)),sh,conf:lerp(.7,0,ease(cl((t-1.5)/1.5)))*(1-sh),cur:ease(cl((t-2.6)/1))*(1-sh),
  gx:lerp(Math.sin(t*2.4)*1.6,.8,gz),gy:lerp(0,1.1,gz)*(1-.6*sh),head:lerp(Math.sin(t*1.7)*.12,.14,ease(cl((t-1)/.6)))-.22*sh+sh*Math.sin(t*38)*.006,rec:-8*sh,gl:ease(cl((t-3.1)/1.8)),sw:Math.sin(t*2.5)*.8+sh*Math.sin(t*30)*.5}}

/* ---------- book ---------- */
function book(a,t,gl){g.save();g.transform(1,0,-.5,.4,0,0);
 g.fillStyle='#24120a';g.fillRect(-77,-102,a>.5?154:81,110);g.fillStyle='#3a1d10';g.fillRect(-74,-99,a>.5?148:78,103);
 g.fillStyle='#b8aa86';g.fillRect(a>.5?-70:0,0,a>.5?140:70,5);g.fillStyle='#e8dcc0';g.fillRect(0,-95,70,95);
 g.strokeStyle='rgba(90,70,40,.5)';g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.moveTo(8,-85+i*9);g.lineTo(62-(i%3)*6,-85+i*9);g.stroke()}
 g.save();g.shadowColor='#ff9a3c';g.shadowBlur=14*gl;g.strokeStyle=`rgba(255,${130+60*gl},60,${gl})`;g.lineWidth=2;
 for(let i=0;i<6;i++){g.beginPath();g.arc(20+(i%3)*16,-66+Math.floor(i/3)*30,5+rnd(i)*4,rnd(i+3)*3,rnd(i+3)*3+4);g.stroke()}g.restore();
 const lf=v=>{g.save();g.scale(Math.cos(v*Math.PI),1);const f=v<.5;g.fillStyle=f?'#5a2e1a':'#dccfae';g.fillRect(0,-95,70,95);
  if(f){g.strokeStyle='#c9a24a';g.lineWidth=2;g.strokeRect(8,-87,54,79);g.fillStyle='#8a1c1c';ell(35,-47,9,9);g.fillStyle='#d2ab55';ell(35,-47,4,4);g.fillStyle='#7a1818';g.fillRect(60,-95,5,112)}
  else{g.strokeStyle='rgba(90,70,40,.5)';g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.moveTo(-62,-85+i*9);g.lineTo(-16,-85+i*9);g.stroke()}}g.restore()};
 lf(a);g.restore()}

/* ---------- frame ---------- */
function draw(t){
 g.setTransform(S,0,0,S,0,0);g.fillStyle='#000';g.fillRect(0,0,W,H);
 const e=ease(t/T),fx=lerp(305,250,e)+Math.sin(t*1.3)*1.6,fy=lerp(560,612,e)+Math.sin(t*1.9)*1.4,z=lerp(1,1.78,Math.pow(e,1.15)),rot=lerp(-.016,.012,e)+Math.sin(t*.8)*.002;
 const L=(d,fn)=>{g.save();g.translate(W/2,H/2);g.rotate(rot);g.scale(z,z);g.translate(-fx-(fx-W/2)*(d-1)*.25,-fy-(fy-H/2)*(d-1)*.15);fn();g.restore()};
 const K=state(t),gl=K.gl,fl=.9+.1*Math.sin(t*11)+.04*Math.sin(t*27),open=ease(cl((t-2.6)/2.2));
 L(.8,()=>{g.filter='blur(1.5px)';g.drawImage(bgc,-150,-150,BW,BH);g.filter='none'});
 L(1,()=>{
  glow(320,905,280,'rgba(0,0,0,.55)');glow(190,858,90,'rgba(0,0,0,.6)');
  g.fillStyle='#22160c';g.fillRect(126,748,24,150);g.fillRect(510,748,24,150);g.fillStyle='rgba(255,220,170,.08)';g.fillRect(126,748,4,150);
  g.fillStyle='#2a1a0e';g.fillRect(112,730,436,18);g.fillStyle='#1c120a';g.fillRect(130,748,400,26);
  g.fillStyle=lg(694,730,[0,'#5e3d22'],[1,'#3c2512']);poly([[150,694],[510,694],[548,730],[112,730]],1);
  g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=1;for(let i=0;i<14;i++){const y=697+i*2.4;g.beginPath();g.moveTo(150-i*2.7,y);g.quadraticCurveTo(330,y+rnd(i)*2-1,510+i*2.7,y);g.stroke()}
  g.fillStyle='#d9ceb0';g.save();g.translate(395,712);g.rotate(.1);g.fillRect(-18,-6,36,12);g.restore();
  g.fillStyle='#e9dfc4';g.fillRect(434,690,14,26);g.fillStyle='#fff6df';g.fillRect(446,694,2.5,12);
  glow(318,704,70,'rgba(0,0,0,.5)');
  g.save();g.translate(318,712);g.scale(1.15,1.15);book(open,t,gl);g.restore();
  dan(185,850,2.3,t,K);
  /* lights, world space */
  g.save();g.globalCompositeOperation='lighter';
  for(let k=0;k<5;k++){const y0=200+k*54,ex=300+k*55,ey=800+k*20;g.fillStyle=lg(200,860,[0,`rgba(150,185,255,${.15+.07*Math.sin(t*.7+k*1.7)})`],[1,'rgba(150,185,255,0)']);poly([[200,y0],[200,y0+50],[ex+60,ey+30],[ex,ey]],1)}
  glow(441,684,260,`rgba(255,160,70,${.2*fl})`);glow(441,682,34,`rgba(255,210,120,${.5*fl})`);
  g.fillStyle=lg(662,686,[0,'#fff3b0'],[1,'#ff9a30']);g.beginPath();g.ellipse(441,681,3.2,8*fl,0,0,7);g.fill();
  if(gl>0){glow(335,690,120+300*gl,`rgba(255,190,100,${.38*gl})`);
   for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.17+Math.sin(t*.8+i)*.04;g.fillStyle=lg(690-330,690,[0,'rgba(255,200,120,0)'],[1,`rgba(255,200,120,${.1*gl})`]);g.save();g.translate(335,690);g.rotate(a+Math.PI/2);poly([[-4,0],[4,0],[22,-330],[-22,-330]],1);g.restore()}}
  g.restore();
  g.save();g.globalCompositeOperation='soft-light';glow(335,690,330,`rgba(255,180,90,${.5*gl})`);g.restore();
  /* dust */
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<90;i++){const dd=.4+rnd(i+3)*1.2;let x=(rnd(i)*W+Math.sin(t*.4+i)*14+t*3*dd)%W,y=((rnd(i+9)*H-t*(5+rnd(i+5)*7))%H+H)%H;
   const pull=gl*.5*rnd(i+7);x=lerp(x,335+Math.sin(t*2+i)*30,pull);y=lerp(y,690-rnd(i)*160,pull);
   const al=(.18+.5*Math.abs(Math.sin(t*1.3+i)))*(x>180&&x<460?1:.5);glow(x,y,2.5*dd,`rgba(255,235,190,${al})`)}g.restore()});
 L(1.4,()=>{g.filter='blur(5px)';g.fillStyle='#04060a';g.fillRect(-90,540,95,430);g.fillRect(-90,600,150,16);g.fillRect(-90,690,150,16);poly([[W-70,-20],[W+40,-20],[W+40,250],[W-24,150]],1);g.filter='blur(3px)';
  g.save();g.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const x=(rnd(i)*W*1.2+t*(3+i))%(W*1.2)-30,y=rnd(i+5)*H;glow(x,y,16+rnd(i+9)*34,`rgba(255,225,170,${.05+.03*gl})`)}g.restore();g.filter='none'});
 /* post */
 const v=g.createRadialGradient(W/2,H/2,H*.22,W/2,H/2,H*.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.7)');g.fillStyle=v;g.fillRect(0,0,W,H);
 g.globalCompositeOperation='soft-light';g.fillStyle=lg(0,H,[0,'rgba(50,110,200,.32)'],[1,'rgba(255,140,60,.26)']);g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
 for(let i=0;i<280;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.05})`;g.fillRect(Math.random()*W,Math.random()*H,1,1)}
 g.fillStyle=`rgba(0,0,0,${1-cl(Math.min(t/.6,(T-t)/.7))})`;g.fillRect(0,0,W,H)}

