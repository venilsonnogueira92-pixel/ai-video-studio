/* Player ao vivo: loop de quadros, botão play e áudio em tempo real (snd). */
/* ---------- player ---------- */
let st=0,run=false,A=null;
function snd(){try{A=new AudioContext();const M=A.createGain();M.gain.setValueAtTime(0,A.currentTime);M.gain.linearRampToValueAtTime(.2,A.currentTime+1.5);M.gain.setValueAtTime(.2,A.currentTime+T-1);M.gain.linearRampToValueAtTime(0,A.currentTime+T);M.connect(A.destination);
 [55,82.4,110.3].forEach((fq,i)=>{const o=A.createOscillator(),n=A.createGain();o.type=i?'sine':'triangle';o.frequency.value=fq;n.gain.value=.4/(i+1);o.connect(n).connect(M);o.start()});
 const bf=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=bf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const n=A.createBufferSource();n.buffer=bf;n.loop=true;const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=380;const ng=A.createGain();ng.gain.value=.2;n.connect(f).connect(ng).connect(M);n.start();
 [523.3,784,1046.5].forEach((fq,i)=>{const o=A.createOscillator(),n2=A.createGain(),t0=A.currentTime+3.1+i*.15;o.type='sine';o.frequency.value=fq;n2.gain.setValueAtTime(0,t0);n2.gain.linearRampToValueAtTime(.05,t0+1.2);n2.gain.linearRampToValueAtTime(0,t0+4);o.connect(n2).connect(M);o.start(t0);o.stop(t0+4.2)})}catch(e){}}
function frame(){if(!run)return;const t=(performance.now()-st)/1000;
 if(t>=T){run=false;b.style.display='flex';draw(T-.7);return}
 draw(t);requestAnimationFrame(frame)}
b.onclick=()=>{b.style.display='none';run=true;st=performance.now();snd();frame()};
