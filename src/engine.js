const KEY="unmask-en-quick-1",$=i=>document.getElementById(i),N=ITEMS.length;
// One list of every question. 0-49: the Big Five. After that the numbers never change, because saved answers use them.
const Q=ITEMS.map((t,i)=>({text:"I "+t.replace(/^-/,"")+".",hint:HINT[i]||""}));
const CI=THEMES.map(()=>[]),SI=THEMES.map(()=>[]),XC=[[],[],[]],XS=[[],[],[]],XP=[[],[],[]]; // where the choices and statements of each theme, and the extra choices, statements and pairs of each line, sit in Q
const st=s=>({say:1,rev:s[0]==="-",text:s.replace(/^-/,""),hint:""});
const addSay=(t,j)=>{SI[t][j]=Q.length;Q.push({t,j,...st(THEMES[t].say[j])})};
const add=(t,j)=>{const T=THEMES[t],x=T.show[j],r=T.pool[0].includes(j)?0:1;CI[t][j]=Q.length;Q.push({t,j,r,type:T.type[j],text:x[0],opt:[x[1],x[2]],flip:(t+r+T.pool[r].indexOf(j))%2})};
const addX=(x,j,say)=>{const L=LINES[x];(say?XS:XC)[x][j]=Q.length;Q.push(say?{x,j,...st(L.say[j])}:{x,j,type:j<6?"w":"d",text:L.show[j][0],opt:[L.show[j][1],L.show[j][2]],flip:(j+x)%2})};
for(let k=0;k<36;k++){const t=k*5%12;addSay(t,(Math.floor(k/12)+t)%3)}
for(let k=0;k<40;k++){const t=k*3%8;add(t,(Math.floor(k/8)+t)%5)}
for(let k=0;k<24;k++){const t=k*5%8;add(t,5+(Math.floor(k/8)+t)%3)}
for(let k=0;k<32;k++){const t=k*3%4;add(8+t,(Math.floor(k/4)+t*2)%8)}
for(let j=0;j<3;j++)for(let x=0;x<2;x++)addX(x,j,1);
for(let j=0;j<8;j++)for(let x=0;x<2;x++)addX(x,j);
for(let j=0;j<3;j++)addX(2,j,1);for(let j=0;j<8;j++)addX(2,j);
for(let k=0;k<12;k++){const t=12+k%4;addSay(t,(Math.floor(k/4)+t)%3)}
for(let k=0;k<32;k++){const t=k*3%4;add(12+t,(Math.floor(k/4)+t*2)%8)}
for(let t=0;t<16;t++)for(let j=8;j<16;j++)add(t,j);
for(let t=0;t<16;t++)for(let j=3;j<6;j++)addSay(t,j);
// version 3: more for the six themes behind the faces, and "Which sounds more like you?" for the three lines
const FACET=[0,1,2,3,4,11];
for(const t of FACET)for(let j=16;j<24;j++)add(t,j);
for(const t of FACET)for(let j=6;j<12;j++)addSay(t,j);
for(let x=0;x<3;x++)for(let j=0;j<8;j++){XP[x][j]=Q.length;Q.push({x,j,say:1,type:"p",text:"Which sounds more like you?",opt:LINES[x].pair[j],flip:(j+x)%2})}
const ALL=Q.length,SKIP="Neither fits",SAME="About the same",EDITION=3; // EDITION: the version of the test. Raise it when the rules or the questions change.
// Reworded questions whose old answers are not reused, by the version that changed them. [theme, number], or ["x", line, number].
const REWORDED={2:[[2,3],[2,5],[4,2],[4,5],[4,6],[5,0],[5,2],[5,4],[5,6],[7,2],[7,3],[7,4],[7,6]],
3:[[0,6],[2,2],[2,5],[2,6],[2,7],[3,1],[3,2],[3,7],[4,7],[5,2],[5,6],[5,7],[6,1],[6,4],[6,5],[7,7],[8,5],[10,3],["x",1,2],["x",2,7]],
4:[[1,6],[3,0],[3,5],[3,6],[4,2],[4,3],[4,6],[4,7],[6,3],[6,6],[7,4],[7,6],[7,7],[9,2],[10,0],[10,1],[10,2],[10,6],[10,7],[11,3],[12,5],[12,6],[12,7],[14,6],[14,7],[15,5],[15,6],[15,7]]},VER=5;
// Answers. Ratings: 1 to 5. Choices: 1 or 2 is side A or B without a strength (versions 1 and 2), 3 is neither, 4 and 5 are A a bit and a lot, 6 and 7 are B a bit and a lot.
const sideIn=v=>v===1||v===4||v===5?0:v===2||v===6||v===7?1:-1,much=v=>v===5||v===7,codeOf=(side,lot)=>4+2*side+(lot?1:0);
const say=i=>Q[i].text,strong=v=>v>3?much(v)?", a lot":", a bit":"",answer=i=>{const x=S.a[i];return !x?"Not answered yet":!Q[i].opt?LABEL[x-1]:x===3?Q[i].say?SAME:SKIP:Q[i].opt[sideIn(x)]+strong(x)};
// a: answers by number. q: the numbers of the questions this person got after chapter 1, in order. n: how many runs came before this one. e: where in q the extra round began. x: 1 the extra round was skipped, 2 the new questions were skipped (a finished test from an earlier version).
const blank=()=>({a:Array(ALL).fill(0),q:[],n:0,p:{},g:{},i:0,full:false,deep:false,e:-1,x:0,r:0,c:{t:"Night",b:"Line",s:"Portrait"}});
let S={...blank(),view:"start",from:"start",edit:false};
const any=()=>S.a.some(Boolean),blankOf=l=>l.filter(i=>!S.a[i]);
let seen=new Map; // how often each question was answered in finished tests that are still in the history: a new test asks the least seen first
const fresh=l=>{const u=blankOf(l);return u.length?u.reduce((a,b)=>(seen.get(b)||0)<(seen.get(a)||0)?b:a):undefined}; // the least seen question without an answer, the first one if equal
const turned=(l,k)=>[...l.slice(k),...l.slice(0,k)];
// ---- Chapter 1. Quick asks all 50. Full asks 5 for each of the five parts, and more only while the result could still change.
// CUT: with 5 to 9 answers, the sums that settle it: up to [0] low, from [1] high, from [2] to [3] in between. Worked out on 15,637 real adults: the same result as all 50 in 98 of 100 cases.
const CUT={5:[8,21,1,0],6:[11,25,18,18],7:[14,28,20,22],8:[17,31,22,26],9:[20,34,24,30]};
const FIRST=[[4,8,0,7,5,1,2,3,6,9],[1,0,2,3,6,4,5,7,8,9],[3,0,1,2,6,4,5,7,8,9],[1,3,2,0,9,4,5,6,7,8],[2,0,1,3,5,4,6,7,8,9]]; // the order within each part. The first five hold every opposite pair
const ONE=Array.from({length:N},(_,k)=>FIRST[k%5][Math.floor(k/5)]*5+k%5);
const points=i=>ITEMS[i][0]==="-"?6-S.a[i]:S.a[i];
function part(t){let k=0,s=0;for(let i=t;i<N;i+=5)if(S.a[i]){k++;s+=points(i)}const c=CUT[k];return{k,s,done:k===10||!!c&&(s<=c[0]||s>=c[1]||s>=c[2]&&s<=c[3])}}
const one=()=>{if(!S.full)return Array.from({length:N},(_,i)=>i);const d=[0,1,2,3,4].map(t=>part(t).done);return ONE.filter(i=>S.a[i]||!d[i%5])};
// ---- The yardstick: how likely is each side, given all answers so far? TESTS.md explains the model and its numbers.
// A theme has a place v on a scale from -4 (side B) to 4 (side A), and a difference d between close to home (v+d) and out in the world (v-d).
const Phi=x=>{if(x<-8)return 0;if(x>8)return 1;let s=x,t=0,b=x,q=x*x,i=1;while(s!==t){t=s;i+=2;b*=q/i;s+=b}return .5+s*Math.exp(-.5*q-.9189385332046727)}; // the bell curve
const logi=x=>1/(1+Math.exp(-x)),VN=33,DN=13,vAt=i=>-4+.25*i,bell=(x,s)=>Math.exp(-x*x/2/s/s)/s;
const PV=Array.from({length:VN},(_,i)=>.8*bell(vAt(i),1.4)+.2*bell(vAt(i),.3)),PD=Array.from({length:DN},(_,i)=>.75*bell(-1.5+.25*i,.3)+.25*bell(-1.5+.25*i,1.2)); // what we expect before any answer
// "A lot" means less from someone who says it all the time. HARD: how far from the middle "a lot" starts, for someone who says it in 5%, 10% … 95% of answers.
const HARD=[1.96,1.645,1.44,1.282,1.15,1.036,.935,.842,.755,.674,.598,.524,.454,.385,.319,.253,.189,.126,.063].map(z=>2.08*z);
const chanceOf=(u,h)=>{const a=logi(.86*u),A=logi(.86*u-HARD[h-1]),B=logi(-.86*u-HARD[h-1]);return[a,1-a,0,a-A,A,1-a-B,B].map(p=>Math.log(p+1e-9))}; // by answer 1 to 7, for someone at place u
const TAB={},tab=h=>TAB[h]||(TAB[h]={th:Array.from({length:57},(_,k)=>chanceOf(-7+.25*k,h)),li:Array.from({length:65},(_,k)=>chanceOf(-4+.125*k,h))});
const JOINT=Array.from({length:VN},(_,i)=>Array.from({length:VN},(_,j)=>Math.exp(-(vAt(i)**2-.6*vAt(i)*vAt(j)+vAt(j)**2)/(2*1.96*.91)))); // the two themes of a line usually point the same way a little
// Everything below is worked out from the answers alone, once per change. Answers are only ever changed through put().
let stamp=0,memoA=null,memoS="",memo=new Map;const put=(i,v)=>{S.a[i]=v;stamp++};
const once=(k,f)=>{const s=stamp*16+(S.full?1:0)+(S.deep?2:0)+S.x*4;if(s!==memoS||S.a!==memoA||S.n!==memo.n){memoS=s;memoA=S.a;memo=new Map;memo.n=S.n}if(!memo.has(k))memo.set(k,f());return memo.get(k)};
const kept=new Map,keep1=(k,f)=>{let v=kept.get(k);if(!v){if(kept.size>4000)kept.clear();kept.set(k,v=f())}return v};
const style=()=>once("h",()=>{let l=5,n=10;const see=i=>{const v=S.a[i];if(v>3){n++;if(much(v))l++}};CI.forEach(c=>c.forEach(see));XC.forEach(c=>c.forEach(see));return Math.min(19,Math.max(1,Math.floor(20*l/n+.5)))});
// All choices on a theme, counted by part of life (0 close to home, 1 out in the world) and answer.
const tally=t=>once("t"+t,()=>{const c=[[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]];for(const i of CI[t])if(S.a[i])c[Q[i].r][S.a[i]]++;return count2(c)});
function count2(c){const n=c.map(p=>[p[1]+p[4]+p[5],p[2]+p[6]+p[7]]),skip=c[0][3]+c[1][3];return{c,n,skip,all:n[0][0]+n[0][1]+n[1][0]+n[1][1],asked:n[0][0]+n[0][1]+n[1][0]+n[1][1]+skip}}
// The odds of a theme. A: side A in both parts of life. AB: A at home and B outside. like: how well every place v fits the answers.
const odds=(c,h)=>keep1(h+":"+c.join(";"),()=>{const L=tab(h).th,E=[];let top=-Infinity;
 for(let i=0;i<VN;i++)for(let d=0;d<DN;d++){let l=0;const a=L[i+d+6],b=L[i-d+18];for(let v=1;v<8;v++){if(v===3)continue;const m=c[0][v],w=c[1][v];if(m)l+=m*a[v-1];if(w)l+=w*b[v-1]}E.push(l);if(l>top)top=l}
 const like=[];let sum=0,A=0,B=0,AB=0,BA=0;for(let i=0;i<VN;i++){let m=0;for(let d=0;d<DN;d++){const e=PD[d]*Math.exp(E[i*DN+d]-top),p=e*PV[i],v=vAt(i),f=-1.5+.25*d,H=v+f,O=v-f;m+=e;sum+=p;if(v>.3&&H>0&&O>0)A+=p;if(v<-.3&&H<0&&O<0)B+=p;if(H>.3&&O<-.3)AB+=p;if(H<-.3&&O>.3)BA+=p}like.push(m)}
 return{like,A:A/sum,B:B/sum,AB:AB/sum,BA:BA/sum}});
// What the choices settle, from 6 answers on: one side at 90%, or one way at home and the other way outside at 65%.
const claim=o=>o.A>=.9?"A":o.B>=.9?"B":o.AB>=.65?"AB":o.BA>=.65?"BA":"";
// Is it worth asking on? Only if five more answers in one direction (seven for "it depends") could still settle it, within 16.
function hope(T,h){for(const k of["A","B","AB","BA"]){const c=T.c.map(p=>p.slice());let m=T.n.map(p=>p[0]+p[1]);for(let g=Math.min(k.length>1?7:5,16-T.asked);g>0;g--){const r=m[0]<=m[1]?0:1,s=k==="A"?0:k==="B"?1:k==="AB"?r:1-r;c[r][s+1]++;m[r]++}if(claim(odds(c,h))===k)return true}return false}
// "" means ask on. "-" means stop without a claim.
const verdict=t=>once("v"+t,()=>{const T=tally(t),h=style();if(T.asked<4)return"";const k=T.all<6?"":claim(odds(T.c,h));return k||(T.skip>3||T.asked>=16||T.all>4&&!hope(T,h)?"-":"")});
// The next question of a theme: from the part of life with fewer answers, the least seen first.
const ROW=[0,1,8,9,2,3,10,11,4,5,6,7];
function nextOf(t){const L=[0,1].map(r=>{const p=THEMES[t].pool[r],o=p.length>8?ROW:[0,1,2,3,4,5,6,7];return turned(o,S.n%(o.length/4)*4).map(k=>CI[t][p[k]])}),m=tally(t).n.map(p=>p[0]+p[1]);let r=m[0]===m[1]?t%2:m[0]<m[1]?0:1;if(!blankOf(L[r]).length)r=1-r;return fresh(L[r])}
// ---- What they said. An average of 2/3 of a step above or below the middle counts as a lean: 11 of 15 with three statements, 22 of 30 with six.
const LEAN=2/3-1e-9,sideOf=v=>v==="A"?0:v==="B"?1:-1;
function told(t){let n=0,k=0;for(const i of SI[t]){const v=S.a[i];if(v){n+=Q[i].rev?6-v:v;k++}}return{k,sum:n-3*k,at:k?n/k-3:0}}
const leanOf=t=>{const {k,at}=told(t);return k<3?-1:at>=LEAN?0:at<=-LEAN?1:-1};
// Before anything is called a slip, there have to be six statements that say so.
const check=t=>{const k=told(t).k,v=sideOf(verdict(t)),l=leanOf(t);return k>2&&k<6&&v>=0&&(k>3||l>=0&&v!==l)};
// The next statement of a theme. They come in threes with both directions in each; a new test starts with the three that were seen least.
function nextSay(t){const g=[];for(let k=0;k<SI[t].length;k+=3)g.push(SI[t].slice(k,k+3));const w=t===2?turned(g,1):g,o=turned(w,S.n%w.length),n=l=>l.reduce((s,i)=>s+(seen.get(i)||0),0);
 const on=o.find(l=>l.some(i=>S.a[i])&&blankOf(l).length);if(on)return blankOf(on)[0];const u=o.filter(l=>blankOf(l).length);return u.length?u.reduce((a,b)=>n(b)<n(a)?b:a)[0]:undefined}
// ---- One line of a face, from its two themes and its own questions. p: how likely side A is. mu and v: the middle and the spread of where the person may be.
const CLEAR=.8;
const soul=x=>once("s"+x,()=>{const h=style(),[[a,f],[b,g]]=LINES[x].from,ta=tally(a),tb=tally(b),c=[0,0,0,0,0,0,0,0];for(const i of XC[x])if(S.a[i])c[S.a[i]]++;
 const r=keep1("l"+x+h+":"+ta.c.join(";")+"/"+tb.c.join(";")+"/"+c,()=>{const A=odds(ta.c,h).like,B=odds(tb.c,h).like,own=tab(h).li.map(l=>{let s=0;for(let v=1;v<8;v++)if(v!==3&&c[v])s+=c[v]*l[v-1];return Math.exp(s)});let s=0,m=0,q=0;
  for(let i=0;i<VN;i++){const la=A[f?VN-1-i:i];if(la<1e-12)continue;for(let j=0;j<VN;j++){const w=JOINT[i][j]*la*B[g?VN-1-j:j]*own[i+j],u=.125*(i+j-32);s+=w;m+=w*u;q+=w*u*u}}const mu=m/s,v=q/s-mu*mu;return{mu,v,p:Phi(mu/Math.sqrt(v+.1))}});
 const n=[c[1]+c[4]+c[5],c[2]+c[6]+c[7]],lots=[c[5],c[7]];for(const [t,z] of LINES[x].from)for(const p of tally(t).c)for(const s of[0,1]){n[s^z]+=p[s+1]+p[4+2*s]+p[5+2*s];lots[s^z]+=p[5+2*s]}
 return{...r,side:r.p>=.5-1e-9?0:1,sure:Math.max(r.p,1-r.p),n,lots,asked:ta.asked+tb.asked+XC[x].filter(i=>S.a[i]).length,split:split(x,t=>sideOf(verdict(t)))}});
// The mask: ratings count half a step per step on the scale, a pair counts more, because it holds two descriptions.
const mask=x=>once("m"+x,()=>{const [[a,f],[b,g]]=LINES[x].from,A=told(a),B=told(b),ga=f?-1:1,gb=g?-1:1;let k=0,s=0,e=0,z=0;
 for(const i of XP[x]){const v=S.a[i];if(v){k++;s+=v===3?0:(sideIn(v)?-1:1)*(v<3?1.5:much(v)?2:1)}}for(const i of XS[x]){const v=S.a[i];if(v){e++;z+=Q[i].rev?3-v:v-3}}
 const V=2.25,D=V*V*.91,w=.25/1.15,both=k*.5625/1.3/4+e*w/4,h=.75*s/1.3/2+.5*z/1.15/2,p11=V/D+A.k*w+both,p22=V/D+B.k*w+both,p12=-.3*V/D+both,h1=.5*ga*A.sum/1.15+h,h2=.5*gb*B.sum/1.15+h,det=p11*p22-p12*p12,mu=(p22*h1-p12*h2+p11*h2-p12*h1)/det/2,v=(p22+p11-2*p12)/det/4,p=Phi(mu/Math.sqrt(v+.2));
 return{mu,v,p,side:p>=.5-1e-9?0:1,sure:Math.max(p,1-p),asked:A.k+B.k+k+e,pairs:k,split:split(x,leanOf)}});
const split=(x,of)=>{const [a,b]=LINES[x].from.map(([t,f])=>{const v=of(t);return v<0?v:v^f});return a>=0&&b>=0&&a!==b}; // its two themes clearly point opposite ways
// Which faces fit three lines, best first. The least clear line gives the second face. Every other line that is less than 80% sure doubles the number: 2, 4 or 8.
function fit(l){const nine=v=>Math.round(v*1e9),w=[0,1,2].sort((a,b)=>nine(l[a].sure)-nine(l[b].sure)||a-b),free=w.filter((x,k)=>!k||l[x].sure<CLEAR),out=[];
 for(let m=0;m<1<<free.length;m++){const f=l.map(x=>x.side);let p=1;free.forEach((x,k)=>{if(m>>k&1)f[x]=1-f[x]});for(const x of[0,1,2])p*=f[x]===l[x].side?l[x].sure:1-l[x].sure;out.push({f,p,m})}
 out.sort((a,b)=>nine(b.p)-nine(a.p)||a.m-b.m);return{list:out,free,weak:w[0],sure:out.reduce((s,o)=>s+o.p,0)}}
const masks=()=>once("M",()=>[0,1,2].map(mask)),souls=()=>once("O",()=>[0,1,2].map(soul));
// What is one more question on a line worth? The chance to name the right face (35%) and the right two (65%), now and after a few more answers.
const HX=[-3.750439717725742,-2.366759410734541,-1.154405394739968,0,1.154405394739968,2.366759410734541,3.750439717725742],HW=[.000548268855972,.030757123967586,.240123178605013,.457142857142857,.240123178605013,.030757123967586,.000548268855972];
const value=q=>{const s=q.map(p=>Math.max(p,1-p)),a=s[0]*s[1]*s[2];return .35*a+.65*a/Math.min(...s)};
function worth(l,x,info,floor,steps){const {mu,v}=l[x],q=l.map(o=>o.p),now=value(q),v2=1/(1/v+steps*info),d=Math.sqrt(v-v2);let e=0;for(let k=0;k<7;k++){q[x]=Phi((mu+d*HX[k])/Math.sqrt(v2+floor));e+=HW[k]*value(q)}return(e-now)/steps}
// Does a line need more? 0 no, 1 yes, 2 only because more than two faces still fit.
const wantSoul=x=>{const O=souls(),n=O[x].asked,g=worth(O,x,.1849,.1,6),more=fit(O).free.length>1;return n<34&&g>9e-4?1:more&&n<54&&g>4e-4?2:0};
const wantMask=x=>{const M=masks(),n=M[x].asked,more=fit(M).free.length>1,g=worth(M,x,M[x].pairs<8?.5625/1.3:.25/1.15,.2,3);return n<26&&blankOf([...XP[x],...LINES[x].from.flatMap(([t])=>SI[t]),...XS[x]]).length>0&&g>(more?4e-4:8e-4)};
// The next question for a line of the mask: a pair, then a statement from the theme with fewer, then one of its own.
function nextMask(x){const p=fresh(turned(XP[x],S.n%2*4));if(p!==undefined)return p;const [a,b]=LINES[x].from.map(e=>e[0]).sort((a,b)=>told(a).k-told(b).k);const i=nextSay(a);return i!==undefined?i:nextSay(b)!==undefined?nextSay(b):fresh(XS[x])}
// For a line of the soul: one of its own situations, then one from the theme with fewer.
function nextSoul(x){const p=fresh(turned(XC[x],S.n%2*4));if(p!==undefined)return p;const [a,b]=LINES[x].from.map(e=>e[0]).sort((a,b)=>tally(a).all-tally(b).all);const i=nextOf(a);return i!==undefined?i:nextOf(b)}
// ---- What to ask next. k: the topic, i: its next question, left: about how many it still needs, go: what comes first.
const T12=[0,1,2,3,4,5,6,7,8,9,10,11],T4=[12,13,14,15];
const leftOf=t=>once("left"+t,()=>{const T=tally(t),h=style();if(verdict(t))return 0;const o=T.asked?odds(T.c,h):{A:0,B:0,AB:0,BA:0},top=Math.max(o.A,o.B,o.AB,o.BA);return Math.max(1,1+(16-T.asked)*(1-top)*.75)});
const leftSoul=x=>{const O=souls()[x];return Math.max(1,(CLEAR+.15-O.sure)*30)},leftMask=x=>Math.max(1,(CLEAR+.15-masks()[x].sure)*24);
const row=(k,i,left,go=left)=>({k,i,left,go});
function need(T,L){let out=T.filter(t=>told(t).k<3).map(t=>row(t,nextSay(t),3-told(t).k));if(out.length)return out; // first what they say: three statements on every theme
 if(S.x>1){out=T.filter(t=>tally(t).asked<4).map(t=>row(t,nextOf(t),4-tally(t).asked));if(T===T12)return out}
 const lines=L.filter(wantMask).map(x=>row("m"+x,nextMask(x),leftMask(x)));if(lines.length&&!T.some(t=>tally(t).asked))return lines; // more of them where the mask is still open
 out=T.filter(t=>tally(t).asked<4).map(t=>row(t,nextOf(t),4-tally(t).asked));if(out.length)return out; // then four choices on every theme
 out=T.filter(t=>!verdict(t)).map(t=>row(t,nextOf(t),leftOf(t))); // then only where it is not settled
 T.filter(check).forEach(t=>out.push(row(t,nextSay(t),6-told(t).k)));
 L.filter(x=>wantSoul(x)===1&&(LINES[x].from.some(([t])=>verdict(t)))).forEach(x=>out.push(row("x"+x,nextSoul(x),leftSoul(x))));
 return[...out,...lines]}
const EXTRA=30,extra=()=>once("extra",()=>S.x||S.e>=0&&S.q.slice(S.e).filter(i=>S.a[i]).length>=EXTRA?[]:[0,1,2].filter(x=>wantSoul(x)===2).map(x=>row("x"+x,nextSoul(x),leftSoul(x)))); // the extra round: more than two faces of the soul still fit. At most 30 questions
const usual=()=>once("usual",()=>need(T12,[0,1,2])),wanted=()=>once("wanted",()=>{const a=usual();if(a.length)return a;const e=extra();return e.length||!S.deep?e:need(T4,[])});
const inExtra=()=>!usual().length&&extra().length>0,into=i=>{if(S.full&&S.e<0&&i>=N&&!S.a[i]&&inExtra())S.e=S.q.includes(i)?S.q.indexOf(i):S.q.length}; // into: remembers where the extra round began
const topic=i=>{const q=Q[i];return q.t!==undefined?q.t:(q.say?"m":"x")+q.x},rank=k=>typeof k==="number"?(k*5+S.n*6)%12+(k>11?20:0):40+ +k[1];
// The longest job first, so nothing long is left for the end, and never the same topic twice within three questions if it can be helped.
function next(){const L=wanted();if(!L.length)return-1;const l=S.q.slice(-2).map(topic);let c=L.filter(e=>!l.includes(topic(e.i)));if(!c.length)c=L.filter(e=>topic(e.i)!==l[l.length-1]);if(!c.length)c=L;
 return c.reduce((a,b)=>b.go>a.go+1e-9||Math.abs(b.go-a.go)<1e-9&&rank(b.k)<rank(a.k)?b:a).i}
// ---- The way through: chapter 1, then whatever was asked.
const shown=i=>S.deep||!(Q[i].t>11),list=()=>S.full?[...one(),...S.q.filter(shown)]:one();
// The first question without an answer, or -1. One that was shown but not answered is kept, unless a changed answer made it unnecessary.
function hole(){for(const i of one())if(!S.a[i])return i;if(!S.full)return-1;
 if(blankOf(S.q).length){const ok=wanted().map(e=>e.i);S.q=S.q.filter(i=>S.a[i]||ok.includes(i));const w=blankOf(S.q)[0];if(w!==undefined)return w}return next()}
const count=()=>list().filter(i=>S.a[i]).length;
// About how many questions are left, for the progress line and the blindfold. Fitted on simulated runs; it is usually within 10 or 15.
const AFTER=[0,0,0,0,0,3.1,2.5,2.1,1.6,1];
function ahead(T,all){const sum=f=>T.reduce((s,t)=>s+f(t),0),said=sum(t=>Math.max(0,3-told(t).k)),four=sum(t=>Math.max(0,4-tally(t).asked)),open=T.filter(t=>!verdict(t)).length,chk=T.filter(check).reduce((s,t)=>s+6-told(t).k,0);
 if(!all)return said+four+open*3.1+chk; // Go deeper
 const M=masks(),O=souls();if(said)return said+four+74;if(four===48)return 99+36*[0,1,2].reduce((s,x)=>s+(wantMask(x)?1-M[x].sure:0),0);if(four)return four+51;
 const lines=S.x?0:[0,1,2].filter(wantSoul).length,least=open+chk+lines;return least?Math.max(least,4.6*open+37.7*O.reduce((s,o)=>s+Math.max(0,.9-o.sure),0)+5.8*lines+1.5*chk-8.3):0}
function togo(){if(!S.full)return one().filter(i=>!S.a[i]).length;let k=0;for(let t=0;t<5;t++){const p=part(t);if(!p.done)k+=p.k<5?7.1-p.k:AFTER[p.k]}
 k+=once("ahead",()=>ahead(T12,true)+(S.deep?ahead(T4,false):0));return Math.round(k)}
// The chapter of every question on the way. 0: how you see yourself. 1: what you say. 2: four choices on each theme. 3: follows the answers. 4: Go deeper. 5: the extra round.
function chapters(more){const m=new Map,c={};let picks=false;one().forEach(i=>m.set(i,0));if(!S.full)return m;const q0=more!==undefined&&more>=N&&!S.q.includes(more)?[...S.q,more]:S.q;
 q0.forEach((i,k)=>{const q=Q[i];if(!shown(i))return;if(q.opt&&!q.say)picks=true;m.set(i,q.t>11?4:S.e>=0&&k>=S.e?5:q.say?picks?3:1:q.x!==undefined?3:(c[q.t]=(c[q.t]||0)+1)<=4?2:3)});return m}
// ---- The result of one theme.
function judge(t){const T=tally(t),v=verdict(t),parts=T.n,n=[parts[0][0]+parts[1][0],parts[0][1]+parts[1][1]],o=T.asked?odds(T.c,style()):{A:0,B:0},won=sideOf(v),dep=v==="AB"?0:v==="BA"?1:-1,lean=leanOf(t),
 tip=won<0&&dep<0?o.A>=.7?0:o.B>=.7?1:-1:-1,seq=S.q.filter(i=>S.a[i]);
 return{t,s:SI[t].filter(i=>S.a[i]),c:CI[t].filter(i=>S.a[i]).sort((a,b)=>seq.indexOf(a)-seq.indexOf(b)),at:told(t).at,lean,n,all:n[0]+n[1],parts,skip:T.skip,won,dep,tip,kind:dep>=0?"depends":won<0?tip<0?"open":"lean":lean<0?"unsaid":lean===won?"holds":"gap"}}
