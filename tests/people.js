// Made-up people. A person has a real place on every theme (th), a difference between home and outside (de), and what they say about themselves (se).
// Every question has its own pull. The same person gives the same answer to the same question, whichever version of the test asks it.
const W=[["ordinary",{}],["mild",{sd:1,ds:1.2,dshare:.2,neutral:.25}],["strong",{sd:2.2,ds:1.6,neutral:.1}],["uneven questions",{pull:1.3,tpull:.7,dsd:.4}],["yes-sayer",{acq:.8}],["careless",{noise:1.8}],["tired",{tired:1.2}],["always \"a lot\"",{style:1}],["always \"a bit\"",{style:2}],["two lives",{ds:1.8,dshare:.55}]]
 .map(([n,o])=>({n,sd:1.5,ds:1.4,dshare:.25,pull:.8,tpull:.35,gapshare:.3,neutral:.15,skip:.05,dsd:.3,acq:.2,noise:1,tired:0,style:0,...o}));
const M=(1n<<64n)-1n;
function mix32(a,b,c,d){let h=1779033703^a;for(const x of[b,c,d,a^0x9e3779b9]){h=Math.imul(h^(h>>>16)^x,2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16}return h>>>0}
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
const gauss=u=>Math.sqrt(-2*Math.log(u()+1e-12))*Math.cos(2*Math.PI*u()),logi=u=>{const x=Math.min(1-1e-9,Math.max(1e-9,u()));return Math.log(x/(1-x))};
const LT=[[1,11],[0,3],[4,2]],LF=[[0,1],[0,1],[0,0]],line=[],flip=[];LT.forEach((l,x)=>l.forEach((t,j)=>{line[t]=x;flip[t]=LF[x][j]}));
// one version of the world: how strongly each question pulls. Seeded by question number, so versions 2 and 3 share it.
function items(E,w,seed){const I=[];const tp=[],sp=[];for(let t=0;t<16;t++){const u=rng(mix32(seed,t,11,1));tp[t]=w.tpull*gauss(u);sp[t]=.35*gauss(u)}
 const xp=[0,1,2].map(x=>w.tpull*.5*gauss(rng(mix32(seed,x,12,1))));
 E.Q.forEach((q,i)=>{if(i<E.N)return;const u=rng(mix32(seed,i,13,1)),g=gauss(u),h=gauss(u);I[i]=q.say?q.opt?{b:.6*g}:q.t===undefined?{b:.45*g,a:1}:{b:sp[q.t]+.4*g,a:Math.exp(.25*h)}:q.t===undefined?{b:xp[q.x]+w.pull*g,a:1}:{b:tp[q.t]+w.pull*g,a:Math.exp(w.dsd*h)}});return I}
function person(w,seed,force){for(let k=0;k<200000;k++){const u=rng(mix32(seed,k,21,2)),z=[gauss(u),gauss(u),gauss(u)],p={seed:mix32(seed,k,22,2),w,th:[],de:[],se:[]};
  for(let t=0;t<16;t++){const c=line[t]!==undefined?(flip[t]?-1:1)*z[line[t]]:0,v=line[t]!==undefined?.55*c+.835*gauss(u):gauss(u);p.th[t]=u()<w.neutral?.15*gauss(u):w.sd*v;p.de[t]=u()<w.dshare?w.ds*gauss(u):.25*gauss(u);p.se[t]=u()<w.gapshare?w.sd*gauss(u)*1.1-.35*p.th[t]:p.th[t]+.4*gauss(u)}
  p.acq=w.acq*(w.acq>.5?Math.abs(gauss(u))+.3:gauss(u));const s=u();p.tau=w.style===1?0:w.style===2?9:s<.12?.15:s<.24?3.5:Math.exp(Math.log(1.2)+.45*gauss(u));
  p.S=[0,1,2].map(x=>LT[x].reduce((n,t,j)=>n+(LF[x][j]?-1:1)*p.th[t]/2,0));p.M=[0,1,2].map(x=>LT[x].reduce((n,t,j)=>n+(LF[x][j]?-1:1)*p.se[t]/2,0));
  if(force===undefined)return p;let f=0;for(let x=0;x<3;x++){if(p.M[x]<0)f|=1<<x;if(p.S[x]<0)f|=8<<x}if(f===force)return p}throw Error("nobody like that")}
// the answer of person p to question i, as the nth question of the test. graded: with "a bit" or "a lot"
function reply(E,I,p,i,n,graded,run=0){const q=E.Q[i],w=p.w,u=rng(mix32(p.seed,i,31+run,3)),nz=w.noise*(1+w.tired*(n>120?(n-120)/150:0)),it=I[i];
 if(q.say&&!q.opt){const m=q.t===undefined?p.M[q.x]:p.se[q.t],s=q.rev?-1:1,v=3+s*(.5*m*it.a+it.b)+p.acq+.9*nz*gauss(u);return Math.min(5,Math.max(1,Math.floor(v+.5)))}
 let y;if(u()<w.skip)return 3;if(q.say)y=(.85*p.M[q.x]-it.b+1.35*nz*gauss(u))*1.4;else if(q.t===undefined)y=p.S[q.x]-it.b+nz*logi(u);else y=it.a*(p.th[q.t]+(q.r?-1:1)*p.de[q.t])-it.b+nz*logi(u);
 const side=y>0?0:1;return graded?4+2*side+(Math.abs(y)>p.tau?1:0):side+1}
module.exports={W,items,person,reply,rng,mix32,gauss,LT,LF,line,flip};
