// Abertura: a Sassara se apresenta falando, com a boca na fala, e mostra cada botão na hora em que fala dele.
// Os tempos (em segundos) seguem voz/intro.mp3. Se a voz for regravada, rode ferramentas/voz/monta.py e ajuste FR.
window.INTRO=(()=>{const $=i=>document.getElementById(i),q=s=>document.querySelector(s),I={on:false,g:'conta',alvo:null};
let buf=null,tr=null,src=null,vol=null,t0=0,passo=0,raf=0,solta=0;
const carrega=fetch('voz/intro.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new OfflineAudioContext(1,1,48000).decodeAudioData(b)).then(b=>{buf=b;tr=VOICE.track(b.getChannelData(0))}).catch(()=>{});
// ---------- anel dourado e mãozinha
const aneis=[0,1].map(()=>{const e=document.createElement('div');e.className='anel';e.hidden=true;e.innerHTML='<svg viewBox="0 0 48 56"><path d="M17 30V8a5 5 0 0 1 10 0v15l11 3c4 1 6 4 5 8l-3 12c-1 5-4 8-9 8h-6c-4 0-7-2-9-5L6 35c-3-5 3-9 7-6Z" fill="#fff" stroke="#43204f" stroke-width="3.500" stroke-linejoin="round"/></svg>';q('main').append(e);return e});
let quem=[];
function sinal(...s){quem=s;poe()}
function poe(){const M=q('main').getBoundingClientRect();aneis.forEach((e,i)=>{const a=quem[i]&&q(quem[i]);e.hidden=!a;if(!a)return;const r=a.getBoundingClientRect(),row=a.classList.contains('r'),f=row?0:4;e.style.cssText=`left:${r.left-M.left-f}px;top:${r.top-M.top-f}px;width:${r.width+2*f}px;height:${r.height+2*f}px;border-radius:${row||a.id=='wrd'?20:99}px`;
 // a mão fica do lado de dentro da tela e por cima do cenário
 const h=e.firstChild,cx=r.left+r.width/2-M.left,cy=r.top+r.height/2-M.top,alto=r.height>r.width*1.6;h.style.cssText=row&&!alto?'left:44%;top:46%':alto?`top:44%;${cx<M.width/2?'left:58%':'right:58%'}`:cy>M.height*.8?'left:36%;bottom:78%;rotate:180deg':'left:40%;top:68%'})}
addEventListener('resize',()=>poe());
const pagina=(id,i)=>{const e=$(id),b=e.querySelectorAll('button')[i];if(!b)return;getComputedStyle(e).flexDirection=='column'?e.scrollTo({top:b.offsetTop-e.clientHeight/2+b.offsetHeight/2,behavior:'smooth'}):e.scrollTo({left:Math.floor(i/4)*e.clientWidth,behavior:'smooth'})};
const L=()=>window.lili,veste=(g,f,a,id,i)=>{L().pose(g,f,a);L().brilho();if(id)pagina(id,i)};
const fala=(t,d='')=>L().tip({t,d,fala:1}),gesto=(g,alvo)=>{I.g=g;I.alvo=alvo};
const R1='.r:nth-child(1)',R2='.r:nth-child(2)',R3='.r:nth-child(3)';
// início de cada frase em voz/intro.mp3; os tempos de CENA contam a partir dela
const FR={a:.25,b:3.99,c:6.53,d:10.5,e:13.91,f:19.41,g:21.73,z:26.47},P=()=>L().principal;
const CENA=[
['a',-.05,()=>{gesto('oi');fala('Oi! Meu nome é Sassara Linda!','Vamos brincar de imitar?')}],
['a',1.95,()=>gesto('imita')],
['b',-.1,()=>{gesto('exibe');sinal(R2);fala('Eu tenho fantasias maravilhosas','e podemos passear por lugares mágicos!')}],
['b',.3,()=>veste(P(),2,[0],'fits',2)],['b',.9,()=>veste(P(),4,[0],'fits',4)],['b',1.45,()=>veste(P(),3,[0],'fits',3)],['b',2,()=>veste(P(),8,[],'fits',8)],
['c',-.05,()=>{gesto('abre');sinal('#wp','#wn');L().go(4)}],['c',1.25,()=>{L().pose(P(),2,[0]);L().go(3)}],['c',2.4,()=>L().go(5)],
['d',-.1,()=>{gesto('exibe');sinal(R1);fala('Tenho um montão de amiguinhas','e muitos acessórios!')}],
['d',.25,()=>veste(1,2,[],'girls',1)],['d',.75,()=>veste(4,3,[],'girls',4)],['d',1.2,()=>veste(9,5,[],'girls',9)],
['d',1.66,()=>{sinal(R3);veste(9,5,[13],'accs',13)}],['d',2.15,()=>veste(9,5,[13,10],'accs',10)],['d',2.65,()=>veste(9,5,[13,10,9,4],'accs',9)],
['e',-.05,()=>{gesto('aponta','#wrd');sinal('#wrd');fala('Eu chamo os bichinhos, mudo o clima','e solto superpoderes!');L().chama(0)}],['e',.6,()=>L().chama(1)],
['e',1.24,()=>{gesto('aponta','#wx');sinal('#wx');L().clima(4)}],['e',1.7,()=>L().clima(6)],
['e',2.08,()=>{sinal('#pw');L().pose(9,5,[4]);L().poder()}],
['f',-.4,()=>{sinal();L().rest();gesto('convida');base()}],
['f',-.05,()=>fala('Você quer brincar comigo?')],
['g',-.05,()=>{gesto('conta');fala('Peça pro papai ou pra mamãe ligar','a câmera e o microfone, pra gente começar!');document.body.classList.remove('vidro')}],
['g',2.35,()=>{gesto('aponta','#cam');sinal('#cam')}],['g',3.2,()=>{gesto('aponta','#mic');sinal('#cam','#mic')}],
['g',3.75,()=>gesto('dois')],['z',.15,()=>fim()]].map(([f,d,q])=>[FR[f]+d,q]);
// volta para a super-heroína no reino, de dia
const base=()=>{I.quieto=true;L().pose(P(),0,[0]);L().go(0);L().clima(0);I.quieto=false;pagina('girls',P());for(const id of['fits','accs'])pagina(id,0)};
const agora=()=>src?ac.currentTime-t0:(performance.now()-t0)/1000;
function toca(){if(!I.on)return;const s=agora();while(passo<CENA.length&&CENA[passo][0]<=s){const f=CENA[passo++][1];try{f()}catch(e){console.error(e)}if(!I.on)return}
 if(tr){const f=Math.max(0,s)*48000/VOICE.HOP,i=Math.min(tr.length-1,f|0),j=Math.min(tr.length-1,i+1),k=f-(f|0),a=tr[i],b=tr[j],m=(x,y)=>x+(y-x)*k;let cala=true;for(let n=Math.max(0,i-9);n<Math.min(tr.length,i+9);n++)if(tr[n].o>.05){cala=false;break}SENSE.vis=s<0||cala?null:{o:m(a.o,b.o),w:m(a.w,b.w),r:m(a.r,b.r),t:a.t};SENSE.mouth=SENSE.vis?SENSE.vis.o:0}
 raf=requestAnimationFrame(toca)}
async function comeca(ev){if(I.on||$('go').disabled)return;L().ac();L().touch();const b=$('go');b.disabled=true;await Promise.race([carrega,new Promise(r=>setTimeout(r,6000))]);document.body.classList.remove('capa');document.body.classList.add('intro','vidro');L().rest();I.on=true;passo=0;
 if(buf){src=ac.createBufferSource();vol=ac.createGain();vol.gain.value=I.mudo?0:1;src.buffer=buf;src.connect(vol).connect(ac.destination);t0=ac.currentTime+.12;src.start(t0)}else t0=performance.now();if(ev?.detail===0)$('pula').focus({preventScroll:true});toca()}
// fim da fala: câmera e microfone continuam brilhando até alguém tocar
function fim(pulou){if(!I.on)return;I.on=false;cancelAnimationFrame(raf);SENSE.vis=null;SENSE.mouth=0;if(src){const s=src;vol.gain.setTargetAtTime(0,ac.currentTime,.05);setTimeout(()=>{try{s.stop()}catch{}},300);src=null}document.body.classList.remove('intro','vidro');if(pulou){L().rest();base()}
 L().tip({t:'Ligue a câmera e o microfone!',d:'Papai ou mamãe, toque nos botões brilhando.'});sinal('#cam','#mic');clearTimeout(solta);solta=setTimeout(()=>{sinal();if(!SENSE.on()&&!L().ocupada())L().resume()},14000)}
I.som=v=>{I.mudo=!v;if(vol&&I.on)vol.gain.setTargetAtTime(v?1:0,ac.currentTime,.04)};
// gestos de quem está contando uma história
I.gesto=T=>{const s=sin(t*3.2),c=sin(t*3.2-.7);T.sm=1;T.hr=.08*s;T.bx=6*s;T.pv=.05*s;T.by=3*Math.abs(s);T.bw=.6;const ponta=(i,sel)=>{const e=q(sel);if(!e)return;const r=e.getBoundingClientRect(),o=$('game').getBoundingClientRect(),g=L().geo(),x=(r.left+r.width/2-o.left)/g.k-g.W/2-g.x,y=(r.top+r.height/2-o.top)/g.k,A=Math.max(20,Math.min(168,Math.atan2(Math.max(20,Math.abs(x)-39*g.S),y-(g.y-86*g.S))*180/Math.PI)),b=3*sin(t*7);T['u'+i]=A-4+b;T['l'+i]=A+6+b;L().olha(Math.sign(x)*.9,y<g.y-190*g.S?-.6:.2);return x};
 const quadril=i=>{hold(T,i,53,-24,1);T['g'+i]=1;T['r'+i]=.35};
 switch(I.g){case'oi':T.u1=124+4*s;T.l1=166+24*sin(t*11);T.r1=.4*sin(t*11-1);quadril(0);T.hr=.13+.05*s;break;
 case'imita':T.u0=88+52*s;T.u1=88-52*s;T.l0=108+58*c;T.l1=108-58*c;T.hr=.15*s;T.bx=12*s;break;
 case'exibe':quadril(0);T.u1=66+8*s;T.l1=128+18*c;T.r1=-.4;T.bx=11*s;T.pv=.13*s;T.hr=.1*c;break;
 case'abre':T.u0=92+7*s;T.u1=92-7*s;T.l0=108+10*c;T.l1=108-10*c;T.ln=.06*s;T.hy=.6*sin(t*1.7);break;
 case'aponta':{const x=ponta(q(I.alvo)?.getBoundingClientRect().left>innerWidth/2?1:0,I.alvo);quadril(x>0?0:1);T.hy=.45*Math.sign(x||1);T.hr=.08*Math.sign(x||1);break}
 case'dois':ponta(0,'#cam');ponta(1,'#mic');T.hr=.1*s;break;
 case'convida':{const h=Math.abs(sin(t*5.2));T.by=10-20*h;T.sq=.05*(1-h);T.u0=112+16*s;T.u1=112-16*s;T.l0=150+16*c;T.l1=150-16*c;T.hr=.12*s;T.hd=4*s;T.h0=T.h1=10*h;break}
 default:T.u0=46+14*s;T.u1=46-14*s;T.l0=104+18*c;T.l1=104-18*c}};
$('capa').onclick=comeca;/* qualquer toque na capa vale */$('pula').onclick=()=>fim(true);
for(const id of['cam','mic'])$(id).addEventListener('click',()=>{if(I.on)fim();clearTimeout(solta);quem=quem.filter(s=>s!='#'+id);poe()},true);
document.addEventListener('visibilitychange',()=>{if(I.on&&src)document.hidden?ac.suspend():ac.resume()});
I.t=agora;I.pagina=pagina;I.fim=fim;I.pronta=carrega;return I})();
// com o jogo pronto, adianta os desenhos da abertura enquanto a capa está na tela
{const espera=()=>document.body.classList.contains('ok')?setTimeout(()=>window.INTRO.pagina('girls',lili.principal)||window.lili.aquece([[lili.principal,2,[0]],[lili.principal,4,[0]],[lili.principal,3,[0]],[lili.principal,8,[]],[1,2,[]],[4,3,[]],[9,5,[]],[9,5,[13]],[9,5,[13,10]],[9,5,[13,10,9,4]]]),300):setTimeout(espera,200);espera()}
