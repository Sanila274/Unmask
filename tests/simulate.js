// How often does the test find the right faces? SIMULATED people, not real ones. It shows whether the asking works, not whether the questions are good.
// node simulate.js [people per outcome and kind = 4] [seed = 1] [page]      every possible pair of mask and soul (64), in ten kinds of people
const P=require("./people.js"),[per,seed,page]=[+process.argv[2]||4,+process.argv[3]||1,process.argv[4]],E=require("./load.js")(page),V3=E.version===3;
const only=process.env.KINDS?process.env.KINDS.split(",").map(Number):P.W.map((_,k)=>k);
const NAME=f=>E.FACES[f[0]][f[1]][f[2]][0],bits=f=>[f&1,f>>1&1,f>>2&1],side=x=>x>=.5?0:x<=-.5?1:-1;
// Chapter 1 has no part in the faces. Its length is known from real answers: 36 questions on average.
function take(I,p){const S=E.S={...E.blank(),full:true};let n=0;for(let i=0;i<E.N;i++)E.put(i,3);for(;;){const i=E.hole();if(i<0||n>600)return n+(V3?36:50);if(E.into)E.into(i);if(!S.q.includes(i)&&i>=(V3?E.N:86))S.q.push(i);E.put(i,P.reply(E,I,p,i,36+n,V3));n++}}
// the faces of one half, best first, and how many are shown
function result(half){if(V3){const f=E.fit(half==="mask"?E.masks():E.souls());return{all:f.list.map(x=>x.f),sure:f.sure}}
 const l=[0,1,2].map(E[half]),q=l.map(o=>o.side<0?.5:o.level===2?.95:.75),f=l.map(o=>o.side>=0?o.side:half==="soul"?(o.n[0]>=o.n[1]?0:1):o.at>=.5?0:1),w=[0,1,2].sort((a,b)=>q[a]-q[b]||a-b),two=[f,f.map((v,x)=>x===w[0]?1-v:v)],even=l.filter(o=>o.side<0).length;
 return{all:even>1?[...two,...[0,1,2,3,4,5,6,7].map(bits).filter(g=>!two.some(t=>t.join()===g.join())&&g.every((v,x)=>l[x].side<0||l[x].side===v))]:two}}
const zero=()=>({n:0,q:0,main:[0,0],two:[0,0],shown:[0,0],more:[0,0],both:0,clear:[0,0],clearTwo:[0,0]});
const kinds=P.W.map(zero),combos=Array.from({length:64},zero),seconds=[{},{}],Q={},cal={},many=[[0,0],[0,0]],th={cl:0,ok:0,real:0,found:0,dep:0,depOk:0,slip:0,slipOk:0,slipBad:0};
for(const k of only)for(let c=0;c<64;c++){const w=P.W[k];for(let j=0;j<per;j++){const I=P.items(E,w,P.mix32(seed,k,c*1000+j,5)),p=P.person(w,P.mix32(seed,k,c*1000+j,6),c),q=take(I,p);Q[q]=(Q[q]||0)+1;
 const hit=[];[["mask",p.M,c&7],["soul",p.S,c>>3]].forEach(([half,truth,f],z)=>{const r=result(half),t=bits(f).join(),at=r.all.findIndex(g=>g.join()===t),sure=truth.filter(v=>Math.abs(v)>=.5).length>1,evenLines=truth.filter(v=>Math.abs(v)<.25).length;hit.push(at>=0&&at<2);
  for(const m of[kinds[k],combos[c]]){m.main[z]+=at===0;m.two[z]+=at>=0&&at<2;m.shown[z]+=at>=0;m.more[z]+=r.all.length>2;m.clear[z]+=sure;m.clearTwo[z]+=sure&&at>=0&&at<2}
  const key=NAME(r.all[0])+" > "+NAME(r.all[1]);seconds[z][key]=(seconds[z][key]||0)+1;if(r.sure){const b=Math.floor(r.sure*10);cal[b]=cal[b]||[0,0];cal[b][0]++;cal[b][1]+=at>=0}const e=many[evenLines>1?1:0];e[0]++;e[1]+=r.all.length>2});
 for(const m of[kinds[k],combos[c]]){m.n++;m.q+=q;m.both+=hit[0]&&hit[1]}
 for(let t=0;t<12;t++){const h=p.th[t]+p.de[t],o=p.th[t]-p.de[t],s=side(p.th[t]),A=h>.2&&o>.2&&s===0,B=h<-.2&&o<-.2&&s===1,v=E.verdict(t),l=E.leanOf(t),sv=side(p.se[t]);if(A||B){th.real++;th.found+=v===(A?"A":"B")}if(v==="A"||v==="B"){th.cl++;const y=v==="A"?0:1;th.ok+=y?B:A;if(l>=0&&l!==y){th.slip++;th.slipOk+=(A||B)&&sv>=0&&sv!==s;th.slipBad+=(A||B)&&sv===s}}if(v==="AB"||v==="BA"){th.dep++;th.depOk+=v==="AB"?h>=.5&&o<=-.5:h<=-.5&&o>=.5}}}}
const out={kinds,combos,seconds,Q,cal,many,th};if(process.env.RAW){require("fs").writeFileSync(process.env.RAW,JSON.stringify(out));return}
require("./report.js")(out,E,P);
