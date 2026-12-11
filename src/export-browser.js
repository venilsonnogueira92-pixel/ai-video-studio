/* Exportação pelo navegador: MP4 (WebCodecs + mp4-muxer), gravação em tempo real, painel, salvar/compartilhar.
   Única mudança em relação ao artefato: se não houver o recurso "downloads" do Claude, salva por link <a download>. */
const $=id=>document.getElementById(id),x=$('x'),R=$('r'),V=$('v'),TX=$('t'),SB=$('s'),HB=$('h'),AB=$('a');
const SR=48000,F=30,N=T*F,NAME='cena-teste-nova-qualidade-1080x1920';let out=null,DL=null;
function ag(A,o){const M=A.createGain();M.gain.setValueAtTime(0,0);M.gain.linearRampToValueAtTime(.2,1.5);M.gain.setValueAtTime(.2,T-1);M.gain.linearRampToValueAtTime(0,T);M.connect(o||A.destination);
 [55,82.4,110.3].forEach((fq,i)=>{const o=A.createOscillator(),n=A.createGain();o.type=i?'sine':'triangle';o.frequency.value=fq;n.gain.value=.4/(i+1);o.connect(n).connect(M);o.start(0)});
 const bf=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=bf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const n=A.createBufferSource();n.buffer=bf;n.loop=true;const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=380;const ng=A.createGain();ng.gain.value=.2;n.connect(f).connect(ng).connect(M);n.start(0);
 [523.3,784,1046.5].forEach((fq,i)=>{const o=A.createOscillator(),n2=A.createGain(),t0=3.1+i*.15;o.type='sine';o.frequency.value=fq;n2.gain.setValueAtTime(0,t0);n2.gain.linearRampToValueAtTime(.05,t0+1.2);n2.gain.linearRampToValueAtTime(0,t0+4);o.connect(n2).connect(M);o.start(t0);o.stop(t0+4.2)})}
function panel(msg,res){R.hidden=false;TX.textContent=msg;V.hidden=SB.hidden=HB.hidden=!res;
 if(res){out=res;V.src=URL.createObjectURL(res.blob);V.onloadedmetadata=()=>{TX.textContent=msg+' Verificado no player: '+V.videoWidth+'\u00d7'+V.videoHeight+', '+V.duration.toFixed(1)+' s.'}}}
function busy(on){x.disabled=b.disabled=AB.disabled=on;if(on)R.hidden=true}
function done(){g=c.getContext('2d');draw(4.2);busy(false);x.textContent='Baixar MP4'}
async function exp(){busy(true);run=false;
 try{
  if(!window.VideoEncoder||!window.Mp4Muxer)throw new Error('este navegador n\u00e3o tem WebCodecs.');
  let vc=null;for(const cd of ['avc1.640029','avc1.4d0029','avc1.42E029','avc1.640032']){try{if((await VideoEncoder.isConfigSupported({codec:cd,width:1080,height:1920,bitrate:12e6,framerate:F})).supported){vc=cd;break}}catch(e){}}
  if(!vc)throw new Error('este aparelho n\u00e3o tem codificador H.264 em 1080\u00d71920.');
  let ac=null;for(const [cd,mc] of [['mp4a.40.2','aac'],['opus','opus']]){const cf={codec:cd,sampleRate:SR,numberOfChannels:1,bitrate:128000};try{if(window.AudioEncoder&&(await AudioEncoder.isConfigSupported(cf)).supported){ac={cf,mc};break}}catch(e){}}
  const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:1080,height:1920},...(ac?{audio:{codec:ac.mc,sampleRate:SR,numberOfChannels:1}}:{}),fastStart:'in-memory',firstTimestampBehavior:'offset'});
  let err=null;
  const ve=new VideoEncoder({output:(k,mt)=>mux.addVideoChunk(k,mt),error:e=>{err=e}});
  ve.configure({codec:vc,width:1080,height:1920,bitrate:12e6,framerate:F});
  const ex=document.createElement('canvas');ex.width=1080;ex.height=1920;g=ex.getContext('2d');
  for(let i=0;i<N;i++){
   if(err)throw err;
   draw(i/F);
   const fr=new VideoFrame(ex,{timestamp:Math.round(i*1e6/F),duration:Math.round(1e6/F)});ve.encode(fr,{keyFrame:i%60==0});fr.close();
   while(ve.encodeQueueSize>6)await new Promise(r=>setTimeout(r,4));
   if(i%4==0){x.textContent='Exportando '+Math.round(i/N*90)+'%';await new Promise(r=>setTimeout(r))}
  }
  await ve.flush();if(err)throw err;
  if(ac){x.textContent='Exportando \u00e1udio';const O=new OfflineAudioContext(1,SR*T,SR);ag(O);const d=(await O.startRendering()).getChannelData(0);
   const ae=new AudioEncoder({output:(k,mt)=>mux.addAudioChunk(k,mt),error:e=>{err=e}});ae.configure(ac.cf);
   for(let q=0;q<d.length;q+=4800){const part=d.slice(q,q+4800),ad=new AudioData({format:'f32-planar',sampleRate:SR,numberOfFrames:part.length,numberOfChannels:1,timestamp:Math.round(q/SR*1e6),data:part});ae.encode(ad);ad.close()}
   await ae.flush();if(err)throw err}
  mux.finalize();const buf=mux.target.buffer,ok=String.fromCharCode(...new Uint8Array(buf,4,4))=='ftyp';
  if(!ok)throw new Error('o arquivo gerado n\u00e3o tem cabe\u00e7alho MP4 v\u00e1lido.');
  panel('MP4 pronto: 1080\u00d71920, '+F+' fps, '+T+' s, '+(buf.byteLength/1048576).toFixed(1)+' MB. V\u00eddeo H.264 ('+vc+'); '+(ac?'\u00e1udio '+ac.mc.toUpperCase()+'.':'SEM \u00e1udio (este aparelho n\u00e3o codifica AAC nem Opus).'),{blob:new Blob([buf],{type:'video/mp4'}),name:NAME+'.mp4'});
 }catch(e){panel('N\u00e3o foi poss\u00edvel exportar o MP4 aqui: '+(e&&e.message||e)+' Tente a grava\u00e7\u00e3o em tempo real.',null)}
 done()}
function rec(){busy(true);run=false;
 try{
  if(!window.MediaRecorder)throw new Error('este navegador n\u00e3o tem MediaRecorder.');
  const mt=['video/mp4;codecs=avc1.64002A,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
  if(!mt)throw new Error('nenhum formato de grava\u00e7\u00e3o \u00e9 suportado.');
  const ex=document.createElement('canvas');ex.width=1080;ex.height=1920;g=ex.getContext('2d');
  const A2=new AudioContext(),dst=A2.createMediaStreamDestination();ag(A2,dst);
  const st=ex.captureStream(F);dst.stream.getAudioTracks().forEach(k=>st.addTrack(k));
  const rc=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:12e6,audioBitsPerSecond:128000}),ch=[];
  rc.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
  rc.onstop=()=>{A2.close();const mp4=mt.startsWith('video/mp4');
   panel('Grava\u00e7\u00e3o em tempo real ('+(mp4?'MP4':'WebM')+', 1080\u00d71920). Aqui a taxa de quadros depende do aparelho e 30 fps n\u00e3o \u00e9 garantido.',{blob:new Blob(ch,{type:mt.split(';')[0]}),name:NAME+(mp4?'.mp4':'.webm')});done()};
  rc.start(500);const t0=performance.now();
  const lp=()=>{const t=(performance.now()-t0)/1000;if(t>=T){rc.stop();return}draw(t);x.textContent='Gravando '+Math.round(t/T*100)+'%';requestAnimationFrame(lp)};lp();
 }catch(e){panel('N\u00e3o foi poss\u00edvel gravar: '+(e&&e.message||e),null);done()}}
SB.onclick=async()=>{if(!DL){const l=document.createElement('a');l.href=URL.createObjectURL(out.blob);l.download=out.name;document.body.appendChild(l);l.click();l.remove();TX.textContent='Download iniciado.';return}
 try{await DL.save({filename:out.name,data:out.blob});TX.textContent='Arquivo salvo.'}catch(e){TX.textContent=e&&e.code=='declined'?'Download cancelado.':'N\u00e3o foi poss\u00edvel salvar ('+(e&&e.code||'erro')+'). Tente Compartilhar.'}};
HB.onclick=async()=>{try{const f=new File([out.blob],out.name,{type:out.blob.type});
 if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title:out.name});else TX.textContent='Compartilhar arquivo n\u00e3o \u00e9 suportado aqui. No player acima, toque em \u22ee e depois em Baixar.'}catch(e){if(e.name!='AbortError')TX.textContent='Compartilhamento indispon\u00edvel aqui ('+e.name+').'}};
x.onclick=exp;AB.onclick=rec;
if(window.claude)claude.use('downloads').then(d=>{DL=d});
