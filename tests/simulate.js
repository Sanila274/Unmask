// SIMULATED people run through the app's own scoring code. No real answers are used here.
// Run: node tests/simulate.js
const h=require("fs").readFileSync(__dirname+"/../en/index.html","utf8"),s=h.slice(h.lastIndexOf("<script>")+8,h.lastIndexOf("</script>"));
const code=s.slice(s.indexOf("const ITEMS="),s.indexOf("function pairBox"));
const {S,Q,judge,clash,THEMES}=new Function("document",code+";return{S,Q,judge,clash,THEMES}")({getElementById(){}});
let seed=20261224;const R=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pct=(a,b)=>(100*a/b).toFixed(1).padStart(5)+"%",P=4000;
// say: 0 or 1 = side they claim. pB(theme): chance of choosing side B on each choice. skip: chance of "Neither fits"
function run(claim,pB,skip=0.05,n=P){const c={gap:0,holds:0,unsaid:0,open:0,lean:0},wrongTheme=[],opens=[];let anyGap=0;
 for(let k=0;k<n;k++){const cl=THEMES.map((_,t)=>claim(t)),pb=THEMES.map((_,t)=>pB(t,cl[t]));
  S.a=Q.map(q=>{if(q.t===undefined)return 1+Math.floor(R()*5);if(q.say){const agree=(cl[q.t]===0)!==q.rev,x=R();return agree?(x<.5?5:x<.85?4:3):(x<.5?1:x<.85?2:3)}return R()<skip?3:R()<pb[q.t]?2:1});
  const J=THEMES.map((_,t)=>judge(t));J.forEach(j=>c[j.kind]++);anyGap+=J.some(j=>j.kind==="gap");opens.push(J.filter(j=>j.kind==="open"||j.kind==="lean").length)}
 return{c,anyGap,n,opens}}
const coin=()=>R()<.5?0:1,show=(l,r)=>console.log(l.padEnd(46),"slip",pct(r.c.gap,r.n*12)," holds",pct(r.c.holds,r.n*12)," leaning",pct(r.c.lean,r.n*12)," not settled",pct(r.c.open,r.n*12)," | people with a slip",pct(r.anyGap,r.n));
console.log("A. HONEST PEOPLE: they choose the way they say. Every slip here is false.");
for(const k of[.6,.7,.8,.9])show(`  act on it ${k*100}% of the time`,run(coin,(t,c)=>c?k:1-k));
console.log("B. PEOPLE WHO REALLY SLIP in every theme. Every slip here is right.");
for(const k of[.6,.7,.8,.9,.95])show(`  choose the other side ${k*100}% of the time`,run(coin,(t,c)=>c?1-k:k));
console.log("C. IN THE MIDDLE: no real lean, but they claim one.");show("  50 / 50",run(coin,()=>.5));
console.log("D. A QUESTION SOUNDS NICER ON ONE SIDE (all 8 of a theme). Person has no real lean.");
for(const k of[.6,.7,.8,.9])show(`  ${k*100}% of people pick the nicer side`,run(coin,()=>k));
console.log("E. MOSTLY HONEST PERSON, 2 real slips among 12 themes, acts to type 85% of the time");
{let hit=0,f=0,m=0,n=P;for(let k=0;k<n;k++){const a=Math.floor(R()*12),b=(a+1+Math.floor(R()*11))%12;const r=run(coin,(t,c)=>{const sl=t===a||t===b;return (c===1)!==sl?.85:.15},.05,1);THEMES.forEach((_,t)=>{const g=judge(t).kind==="gap";if(t===a||t===b)hit+=g;else{f+=g;m++}})}
 console.log(`  real slips found ${pct(hit,2*n)}, false slips per honest theme ${pct(f,m)}, so of all slips shown ${pct(hit,hit+f)} are real`)}
console.log("F. CARELESS TAPPING: how many themes stay unclear?");
const o=(l,r)=>console.log("  "+l.padEnd(38),"9 or more of 12 not clear:",pct(r.opens.filter(x=>x>=9).length,r.n));
{const c={opens:[],n:P};for(let k=0;k<P;k++){S.a=Q.map(q=>1+Math.floor(R()*(q.opt?3:5)));c.opens.push(THEMES.filter((_,t)=>judge(t).won<0).length)}o("random tapping",c)}
for(const k of[.7,.8,.9])o(`honest, act on it ${k*100}%`,run(coin,(t,c)=>c?k:1-k));
