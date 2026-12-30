// Simulated people walk through the real engine. Every question, answer and result is written down, so that rules.py can check each step.
const P=require("./people.js"),fs=require("fs"),[from,to,out]=[+process.argv[2],+process.argv[3],process.argv[4]],E=require("./load.js")(),R=[];const nm=f=>E.FACES[f[0]][f[1]][f[2]][0];
for(let k=from;k<to;k++){const u=P.rng(P.mix32(k,1,2,3)),w=P.W[k%10],I=P.items(E,w,P.mix32(k,4,5,6)),p=P.person(w,P.mix32(k,7,8,9)),runs=k%3===2?1+Math.floor(u()*4):0;const seen=new Map;if(runs)for(let i=50;i<E.ALL;i++)if(u()<.4)seen.set(i,1+Math.floor(u()*2));E.seen=seen;
 const deep=u()<.4,wild=u()<.15,plain=u()<.15;const S=E.S={...E.blank(),full:true,deep,n:runs};E.put(0,0);const steps=[];
 for(;;){const i=E.hole();if(i<0||steps.length>600)break;if(E.into)E.into(i);if(i>=50&&!S.q.includes(i))S.q.push(i);const q=E.Q[i];let v=i<50?1+Math.floor(5*(wild?u():(u()+u()+u())/3)):wild?(q.opt?[3,4,5,6,7][Math.floor(u()*5)]:1+Math.floor(5*u())):P.reply(E,I,p,i,steps.length,!plain);
  steps.push([i,v]);E.put(i,v);
  if(steps.length%20===0)steps.push([-1,E.togo()])}
 R.push({runs,deep,seen:[...seen],steps,kinds:E.T12.concat(deep?E.T4:[]).map(t=>E.judge(t).kind),v:E.T12.map(t=>E.verdict(t)),M:E.fit(E.masks()).list.map(x=>nm(x.f)),O:E.fit(E.souls()).list.map(x=>nm(x.f)),p:[...E.masks(),...E.souls()].map(o=>o.p)})}
fs.writeFileSync(out,JSON.stringify(R));console.log(R.length,"people,",R.reduce((s,r)=>s+r.steps.filter(x=>x[0]>=0).length,0),"answers");
