// Ouvido da boneca: separa voz de ruído e transforma a fala em formatos de boca.
// Trabalha em quadros de 10 ms a 48 kHz já limpos pelo RNNoise, que também dá a chance de aquilo ser voz.
const VOICE=(()=>{
const N=1024,HOP=960,SR=48000,win=Float32Array.from({length:N},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/N)),re=new Float32Array(N),im=new Float32Array(N);
const rev=Uint16Array.from({length:N},(_,i)=>{let r=0;for(let b=0;b<10;b++)r|=(i>>b&1)<<9-b;return r});
function fft(){for(let i=0;i<N;i++){const j=rev[i];if(j>i){let a=re[i];re[i]=re[j];re[j]=a;a=im[i];im[i]=im[j];im[j]=a}}for(let s=2;s<=N;s*=2){const h=s/2,w=-2*Math.PI/s;for(let k=0;k<h;k++){const c=Math.cos(w*k),d=Math.sin(w*k);for(let i=k;i<N;i+=s){const j=i+h,x=re[j]*c-im[j]*d,y=re[j]*d+im[j]*c;re[j]=re[i]-x;im[j]=im[i]-y;re[i]+=x;im[i]+=y}}}}
const band=(a,b)=>{let s=1e-9;for(let i=Math.round(a*N/SR);i<b*N/SR;i++)s+=re[i]*re[i]+im[i]*im[i];return s};
// energia por região da voz: grave (u, o), média (a, ó), aguda (i, e) e chiado (s, ch, f)
function feats(x,o){let e=0;for(let i=0;i<N;i++){const v=x[o+i]||0;re[i]=v*win[i];im[i]=0;e+=v*v}fft();return{e:Math.sqrt(e/N),lo:band(180,620),md:band(620,1500),hi:band(1700,4000),fr:band(4300,9000)}}
const cl=(v,a,b)=>Math.min(b,Math.max(a,v)),sq=x=>1/(1+Math.exp(-x));
// formato da boca: o = abertura, w = largura, r = bico, t = dentes
function shape(f,ref){const open=cl((f.e-ref.lo)/(ref.hi-ref.lo),0,1);if(open<.07)return{o:0,w:.55,r:0,t:0};const front=Math.log(f.hi/f.md)-ref.hr,back=Math.log(f.lo/(f.md+f.hi*.7))-ref.lr,hiss=f.fr>1.1*(f.lo+f.md+f.hi);if(hiss)return{o:.14,w:.85,r:0,t:1};const i=sq(front*1.3-.6),u=sq(back*1.3-.7)*(1-i*.7),a=Math.pow(open,.8);return{o:cl(a*(1-.52*i-.45*u)*1.12,.04,1),w:cl(.5+.5*i-.35*u,0,1),r:cl(u*1.25-.15,0,1),t:i>.62&&a<.75?.35:0}}
// fala inteira já gravada: usa a média e os extremos da própria fala, por isso abre e fecha em cada sílaba
function track(x){const n=Math.max(1,Math.floor((x.length-N)/HOP)+1),F=Array.from({length:n},(_,i)=>feats(x,i*HOP)),es=F.map(f=>f.e).sort((a,b)=>a-b),pk=es[Math.floor(n*.95)]||.01,q=es[Math.floor(n*.25)],V=F.filter(f=>f.e>pk*.3&&f.fr<f.lo+f.md+f.hi),m=g=>V.length?V.reduce((s,f)=>s+g(f),0)/V.length:0,ref={hi:pk,lo:cl(Math.max(pk*.16,Math.min(q*1.25,pk*.34)),1e-4,pk*.5),hr:m(f=>Math.log(f.hi/f.md)),lr:m(f=>Math.log(f.lo/(f.md+f.hi*.7)))};
 // cada vale entre duas sílabas fecha a boca de verdade
 return F.map((f,i)=>{const a=Math.max(...F.slice(Math.max(0,i-7),i+1).map(v=>v.e)),b=Math.max(...F.slice(i,i+8).map(v=>v.e)),top=Math.min(a,b),dip=top>pk*.25?cl((top*.78-f.e)/(top*.4),0,1):0,s=shape(f,ref);s.o*=1-dip*.9;return s})}
// porteiro: decide quando é voz de perto. Ignora batida, ventilador e conversa distante
class Gate{constructor(){this.floor=.004;this.on=false;this.up=0;this.quiet=0;this.len=0;this.peak=.02;this.p=0;this.leak=0}
 step(raw,vad){this.p+=(vad-this.p)*.35;const loud=raw>Math.max(.009,this.floor*2.4,this.leak);if(!this.on){if(this.p<.45)this.floor+=(Math.min(raw,.06)-this.floor)*(raw<this.floor?.08:.012);this.up=this.p>.62&&loud?this.up+1:Math.max(0,this.up-2);if(this.up>=6){this.on=true;this.up=this.quiet=this.len=0;return'start'}return''}this.len+=.01;const s=this.p>.4&&raw>Math.max(.006,this.floor*1.5,this.leak*.7);this.quiet=s?0:this.quiet+.01;if(this.quiet>.55||this.len>7){this.on=false;this.up=0;return'end'}return''}}
// ---------- a fala da criança na voz da Sassara
// altura da voz a cada 10 ms (0 = sem voz), por autocorrelação no sinal reduzido a 8 kHz
function altura(x){const D=6,n=Math.floor(x.length/D),y=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let j=0;j<D;j++)s+=x[i*D+j];y[i]=s/D}
 const W=256,H=80,A=12,B=100,F=[],E=[];let mx=0;for(let p=0;p+W+B<n;p+=H){let e=0;for(let i=0;i<W;i++)e+=y[p+i]*y[p+i];E.push(e);mx=Math.max(mx,e)}
 for(let p=0,k=0;p+W+B<n;p+=H,k++){if(E[k]<mx*.004){F.push(0);continue}const r=new Float32Array(B+1);let best=0,bl=0;for(let l=A;l<=B;l++){let c=0,e2=1e-9;for(let i=0;i<W;i++){const v=y[p+i+l];c+=y[p+i]*v;e2+=v*v}r[l]=c/Math.sqrt(E[k]*e2+1e-12);if(r[l]>best){best=r[l];bl=l}}
  if(best<.55){F.push(0);continue}// prefere o período mais curto quase tão bom: evita cair uma oitava
  for(let l=A+1;l<bl;l++)if(r[l]>best*.9&&r[l]>=r[l-1]&&r[l]>=r[l+1]){bl=l;break}const a=r[bl-1]||0,b=r[bl],c=r[bl+1]||0,d=(a-c)/(2*(a-2*b+c)||1);F.push(8000/(bl+Math.max(-.5,Math.min(.5,d))))}
 return F.map((f,i)=>{const w=[];for(let j=i-2;j<=i+2;j++)w.push(F[j]||0);w.sort((a,b)=>a-b);return f||w[2]?w[2]:0})}
// refaz a fala período por período: tom agudo e animado da Sassara e timbre de menina pequena, no mesmo ritmo
const TOM=360;function sassara(x){const F=altura(x),V=F.filter(f=>f>0).sort((a,b)=>a-b);if(V.length<6)return null;const m=V[V.length>>1],
 // quanto encolher o timbre: voz de adulto encolhe mais, voz de criança quase nada
 q=m<110?1.46:m<210?1.46-(m-110)*.0016:m<330?1.3-(m-210)*.0021:Math.max(1,1.05-(m-330)*.0007),out=new Float32Array(x.length+4800),sum=new Float32Array(x.length+4800),f0=p=>F[Math.min(F.length-1,Math.max(0,Math.round(p/480)-1))]||0;
 // marcas: o pico de cada período da fala original
 const M=[];let p=240;while(p<x.length-1000){const f=f0(p);if(!f){M.push([p,240,0]);p+=240;continue}const T=SR/f,a=Math.round(p),z=Math.round(p+T*.5);let b=a,v=-1;for(let i=Math.max(0,Math.round(a-T*.25));i<z;i++)if(x[i]>v){v=x[i];b=i}const ant=M.length?M[M.length-1][0]:-1e9;if(b-ant<T*.55)b=Math.round(ant+T);M.push([b,T,1]);p=b+T}
 if(M.length<4)return null;let o=M[0][0],k=0;while(o<x.length-1000){while(k<M.length-1&&Math.abs(M[k+1][0]-o)<=Math.abs(M[k][0]-o))k++;const[c,T,vz]=M[k],R=Math.round(T/q),f=vz?SR/T:0;for(let i=-R;i<=R;i++){const w=.5+.5*Math.cos(Math.PI*i/R),s=c+i*q,j=Math.floor(s),t=s-j,a=x[j]||0,b=x[j+1]||0,d=Math.round(o)+i;if(d>=0&&d<out.length){out[d]+=(a+(b-a)*t)*w;sum[d]+=w}}
  o+=vz?SR/Math.max(230,Math.min(620,TOM*Math.pow(f/m,1.25))):R*.8}
 for(let i=0;i<out.length;i++)out[i]/=Math.max(.6,sum[i]);return out.subarray(0,x.length)}
return{feats,shape,track,Gate,altura,sassara,N,HOP,SR}})();
