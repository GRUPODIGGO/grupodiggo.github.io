// Fundo musical original de cada lugar, tocado na hora pelo próprio navegador (sem arquivos de som).
// Notas: 1 a 9 = graus da escala; c b a = 5ª, 6ª e 7ª abaixo; ponto = segura; traço = silêncio.
const MUSIC=(()=>{
const SONG={
 reino:{bpm:126,key:60,lead:'caixa',lead2:'flauta',A:['5.358.5.','7.527.5.','6.368.6.','5.4.6.4.','3.355.8.','7.5.2.5.','6.654.3.','1.3.1.--'],a:'15641544'.replace(/44$/,'51'),B:['6.6.8.6.','5.5.7.5.','4.4.6.4.','3.2.3.5.','6.686.5.','5.575.3.','4.6.5.7.','8.5.8.--'],b:'41524155',dr:'marcha',arp:1},
 praia:{bpm:114,key:62,lead:'metal',lead2:'uke',A:['5-55-6-5','3-3.-1-3','4-44-6-4','2-2.-5-2','5-55-6-5','8-8.-6-5','4-43-2-7','1-1.-5--'],a:'11551145'.replace('5145','4151'),B:['8-8.7-6-','6-6.5-4-','5-5.4-3-','2-3.4-5-','8-8.7-6-','6-6.8-6-','5-4.3-2-','1-3.1---'],b:'44114455',dr:'calipso',arp:2},
 doces:{bpm:138,key:65,lead:'brinq',lead2:'caixa',A:['1353135-','2464246-','35753575','5.8.5.--','1353135-','2464246-','5756542a','1.1.1.--'],a:'12151251',B:['8.7.6.5.','6.5.4.3.','4.3.2.1.','2.3.4.5.','8.786.5.','6.564.3.','2345672a','1.5.1.--'],b:'41454151',dr:'polca',arp:0},
 unicornio:{bpm:118,key:64,lead:'sino',lead2:'flauta',A:['3.5.8.75','6.3.5...','4.6.8.65','5...7.5.','3.5.8.75','6.8.9...','8.7.6.5.','8...5.--'],a:'16451645',B:['6.7.8.6.','5.3.5...','4.5.6.4.','3.1.3...','6.7.8.9.','8.5.8...','4.5.6.7.','8.8.8.--'],b:'41524151',dr:'leve',arp:3},
 mar:{bpm:122,key:62,lead:'marimba',lead2:'metal',A:['1.35.31.','c.13.1c.','4.46.86.','5.42.5..','1.35.31.','6.86.53.','4.65.42.','1.c.1.--'],a:'16451645',B:['8.8586.5','4.4246.4','5.5357.5','8.7.6.5.','8.8586.5','4.6468.6','5.4.3.2.','1.3.1.--'],b:'14511451',dr:'mar',arp:3},
 cidade:{bpm:124,key:57,lead:'sintet',lead2:'sino',A:['8-5-3-5-','6-6.5-3-','4-4.6-8-','7-5-2-5-','8-5-3-5-','6-8.6-5-','4-6-5-4-','3-5-8---'],a:'16451645',B:['3.3-5.6-','5.3-1...','4.4-6.8-','7.5-7...','3.3-5.6-','8.6-5...','4.5-6.7-','8-8-8---'],b:'64156415',dr:'disco',arp:1},
 floresta:{bpm:116,key:60,lead:'flauta',lead2:'marimba',A:['3.5.6-5-','3.2.1-2-','3.5.6-8-','9.8.6...','3.5.6-5-','3.2.1-c-','1.2.3-5-','1...1---'],a:'11441151',B:['6.8.9-8-','6.5.3...','5.6.8-6-','5.3.2...','6.8.9-8-','6.5.6...','3.5.3-2-','1.1.1---'],b:'61516151',dr:'selva',arp:2}};
const SC=[0,2,4,5,7,9,11],deg=d=>{d--;return SC[(d%7+7)%7]+12*Math.floor(d/7)},hz=m=>440*2**((m-69)/12),D={c:-2,b:-1,a:0};
let bus=null,duckG=null,cur=null,step=0,next=0,noise=null,tm=0,env=null,want='',envK='';
const kit=(ac,out)=>{noise=noise?.sampleRate==ac.sampleRate?noise:(()=>{const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);let s=7;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=s/1073741823-1}return b})();
 const g=(t,v,d,a=.006)=>{const q=ac.createGain();q.gain.setValueAtTime(.0001,t);q.gain.exponentialRampToValueAtTime(v,t+a);q.gain.exponentialRampToValueAtTime(.0001,t+d);q.connect(out);return q};
 const o=(t,f,d,ty,to,v,a)=>{const q=ac.createOscillator();q.type=ty;q.frequency.setValueAtTime(f,t);if(v)q.frequency.exponentialRampToValueAtTime(v,t+d);q.connect(to);q.start(t);q.stop(t+d+.03);return q};
 const nz=(t,d,v,ty,f,q=1)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter();s.buffer=noise;b.type=ty;b.frequency.value=f;b.Q.value=q;s.connect(b).connect(g(t,v,d,.002));s.start(t,(t*7.3)%.6);s.stop(t+d+.02)};
 const LP=(to,f)=>{const b=ac.createBiquadFilter();b.type='lowpass';b.frequency.value=f;b.connect(to);return b};
 return{
  caixa:(t,f,d,v)=>{o(t,f*2,.7,'sine',g(t,v*.8,.7,.003));o(t,f*6.1,.16,'sine',g(t,v*.16,.16,.002))},
  sino:(t,f,d,v)=>{o(t,f*2,1.1,'sine',g(t,v*.7,1.1,.003));o(t,f*5.4,.5,'sine',g(t,v*.2,.5,.002))},
  flauta:(t,f,d,v)=>{const q=g(t,v,d*1.05+.08,.04),a=o(t,f*2,d*1.05+.08,'triangle',q),l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.6;lg.gain.value=f*.012;l.connect(lg).connect(a.frequency);l.start(t);l.stop(t+d+.2)},
  metal:(t,f,d,v)=>{o(t,f*2,.55,'sine',g(t,v,.55,.004));o(t,f*4,.3,'sine',g(t,v*.42,.3,.003));o(t,f*6.02,.18,'sine',g(t,v*.16,.18,.002))},
  marimba:(t,f,d,v)=>{o(t,f*2,.34,'sine',g(t,v*1.1,.34,.003));o(t,f*8,.07,'sine',g(t,v*.3,.07,.002))},
  uke:(t,f,d,v)=>o(t,f*2,.4,'triangle',g(t,v*.9,.4,.004)),
  brinq:(t,f,d,v)=>o(t,f*2,Math.min(.24,d+.06),'square',LP(g(t,v*.42,Math.min(.24,d+.06),.004),2600)),
  sintet:(t,f,d,v)=>{const q=LP(g(t,v*.4,d+.12,.008),3000);o(t,f*2,d+.12,'sawtooth',q);o(t,f*2.012,d+.12,'sawtooth',q)},
  baixo:(t,f,d,v)=>o(t,f,d,'triangle',g(t,v,d,.008)),
  bumbo:(t,v)=>o(t,150,.2,'sine',g(t,v,.2,.003),46),
  caixinha:(t,v)=>{nz(t,.12,v,'bandpass',1900,.8);o(t,210,.08,'triangle',g(t,v*.5,.08),130)},
  chim:(t,v)=>nz(t,.045,v,'highpass',7000),pratoA:(t,v)=>nz(t,.2,v,'highpass',6200),
  bloco:(t,v,f=900)=>o(t,f,.07,'sine',g(t,v,.07,.002),f*.8),conga:(t,v,f=230)=>o(t,f,.2,'sine',g(t,v,.2,.003),f*.72)}};
// batida de cada lugar, em colcheias (s = 0 a 7)
const DR={marcha:(k,t,s)=>{if(s%4==0)k.bumbo(t,.3);if(s%4==2)k.caixinha(t,.09);k.chim(t,s%2?.03:.05)},calipso:(k,t,s,e)=>{if(s==0||s==3||s==6)k.bumbo(t,.24);if(s==2||s==6)k.caixinha(t,.07);k.chim(t,s%2?.06:.03);k.chim(t+e/2,.025);if(s==1||s==4||s==7)k.bloco(t,.07,1100)},polca:(k,t,s)=>{if(s%2==0)k.bumbo(t,.26);else k.caixinha(t,.08);if(s==7)k.bloco(t,.1,1500)},leve:(k,t,s)=>{if(s==0||s==5)k.bumbo(t,.2);if(s==4)k.pratoA(t,.035);k.chim(t,s%2?.045:.022)},mar:(k,t,s,e)=>{if(s==0||s==3||s==4)k.bumbo(t,.22);if(s==2||s==6)k.conga(t,.16,300);if(s==5||s==7)k.conga(t,.12,220);k.chim(t+e/2,.03)},disco:(k,t,s,e)=>{if(s%2==0)k.bumbo(t,.34);else k.pratoA(t,.04);if(s==2||s==6)k.caixinha(t,.1);k.chim(t+e/2,.022)},selva:(k,t,s,e)=>{if(s==0||s==4)k.conga(t,.26,130);if(s==3||s==6)k.conga(t,.18,260);if(s==7)k.conga(t+e/2,.14,320);if(s==2||s==5)k.bloco(t,.09,820);k.chim(t,.026)}};
function beat(k,S,n,t){const e=30/S.bpm,bar=Math.floor(n/8)%32,s=n%8,sec=bar>>3,i=bar&7,B=sec==2,mel=(B?S.B:S.A)[i],ch=+(B?S.b:S.a)[i],c=mel[s],r=S.key-12;
 if(c!='.'&&c!='-'){let d=1;while(s+d<8&&mel[s+d]=='.')d++;const m=D[c]??+c,f=hz(r+deg(m));k[sec==1||sec==2?S.lead2:S.lead](t,f,d*e,.13);if(sec==3&&d>1)k[S.lead](t,hz(r+deg(m+2)),d*e,.055)}
 const root=r-12+deg(ch>4?ch-7:ch),fifth=r-12+deg((ch>4?ch-7:ch)+4);if(S.dr=='disco')k.baixo(t,hz(root+(s%2?12:0)),e*.8,.17);else if(s%4==0)k.baixo(t,hz(root),e*1.7,.22);else if(s%4==2)k.baixo(t,hz(fifth),e*1.4,.17);
 const tri=[ch,ch+2,ch+4];if(S.arp==1&&s%2)for(const q of tri)k.uke(t,hz(r+deg(q)-12),e,.026);if(S.arp==2&&(s==2||s==3||s==6||s==7))for(const q of tri)k.uke(t,hz(r+deg(q)-12),e,.026);if(S.arp==3)k.caixa(t,hz(r+deg([ch,ch+2,ch+4,ch+7,ch+4,ch+2,ch+4,ch+2][s])-12),e,.042);if(S.arp==0&&s%2)for(const q of tri)k.marimba(t,hz(r+deg(q)-12),e,.028);
 DR[S.dr](k,t,s,e);if(i==7&&s>=5)k.caixinha(t+e/2,.05)}
let K=null;
function tick(){if(!cur||ac.state!='running')return;const S=SONG[cur],e=30/S.bpm;if(next<ac.currentTime-.3)next=ac.currentTime+.06;while(next<ac.currentTime+.22){beat(K,S,step++,next);next+=e}}
return{SONG,level:0,
 // uma vez por quadro: qual lugar, se o som está ligado e se alguém está falando
 sync(id,on,speak,mic){want=on?id:'';if(!ac||ac.state=='closed')return;if(!bus){if(!on)return;bus=ac.createGain();bus.gain.value=0;const c=ac.createDynamicsCompressor();bus.connect(c).connect(ac.destination);K=kit(ac,bus)}
  const v=!on?0:cur!=want?0:speak?(mic?.1:.2):mic?.24:.95;if(Math.abs(v-this.level)>.001){this.level=v;bus.gain.cancelScheduledValues(ac.currentTime);bus.gain.setTargetAtTime(v,ac.currentTime,v<bus.gain.value?.07:.45)}
  if(cur!=want&&bus.gain.value<.03){cur=want;step=0;next=ac.currentTime+.12}if(!tm)tm=setInterval(tick,50)},
 // som de chuva ou de vento do botão de clima
 weather(k,on){k=on?k:'';if(!ac||k==envK)return;envK=k;if(env){const e=env;e.g.gain.setTargetAtTime(0,ac.currentTime,.4);setTimeout(()=>{try{e.s.stop();e.l?.stop()}catch{}},1800);env=null}if(!k||!bus)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;s.loop=true;b.type=k=='chuva'?'highpass':'bandpass';b.frequency.value=k=='chuva'?2400:520;b.Q.value=k=='chuva'?.4:1.6;g.gain.value=0;g.gain.setTargetAtTime(k=='chuva'?.035:.06,ac.currentTime,.7);s.connect(b).connect(g).connect(ac.destination);s.start();env={s,g};if(k!='chuva'){const l=ac.createOscillator(),q=ac.createGain();l.frequency.value=.23;q.gain.value=260;l.connect(q).connect(b.frequency);l.start();env.l=l}},
 // usado nos testes: gera a música sem tocar
 async render(id,bars=8,from=0){const S=SONG[id],e=30/S.bpm,c=new OfflineAudioContext(1,Math.ceil(48000*(bars*8*e+1)),48000),g=c.createGain();g.gain.value=.62;g.connect(c.destination);noise=null;const k=kit(c,g);for(let i=0;i<bars*8;i++)beat(k,S,from*8+i,.05+i*e);const b=await c.startRendering();noise=null;return b.getChannelData(0)}}})();
