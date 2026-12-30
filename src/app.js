const CH=[["How you see yourself","Short statements. Rate how well each one describes you. When a part of you is clear, we stop asking about it."],
["What you say matters to you","36 statements about you, and about the people you want near you. Then a few pairs, only where your mask is still open."],
["What you choose","48 small moments from real life. Pick what you would really do, or really did, not what you should do. Then tap how much it is you: a bit, or a lot."],
["Looking closer","From here, your answers decide what comes next. What is already clear is not asked again. What could still go either way gets more questions."],
["Go deeper","Four everyday themes: worry, trust, acting fast, and when good is good enough. They are about personality. They do not test for any condition."],
["One more round","More than two faces still fit what you chose. Up to 30 more questions can narrow them down. If they all still fit after that, you will see them all."]];
const AREA=["Close to home","Out in the world"];
const TS=()=>THEMES.slice(0,S.deep?16:12);
let keep=true,gone=null,timer=0,lock=0;
const data=()=>({a:S.a.slice(),q:S.q.slice(),n:S.n,p:{...S.p},g:{...S.g},i:S.i,full:S.full,deep:S.deep,v:VER,e:S.e,x:S.x,r:S.r,d:S.d||0,c:{...S.c}});
function save(){if(visit)return;saveMe();try{if(!keep){localStorage.removeItem(KEY);localStorage.setItem(KEY+"-keep","no")}else{localStorage.removeItem(KEY+"-keep");any()||S.n?localStorage.setItem(KEY,JSON.stringify(data())):localStorage.removeItem(KEY)}}catch(e){}}
function load(s){ // also reads answers saved by every earlier version: 50, 182, 204, 215, 259 or 435 of them
 if(!s||!Array.isArray(s.a)||![N,182,204,215,259,435,ALL].includes(s.a.length))return;
 const a=[...s.a,...Array(ALL-s.a.length).fill(0)],v0=[2,3,4,5].includes(s.v)?s.v:1;
 if(!a.every((x,i)=>Number.isInteger(x)&&x>=0&&x<=(Q[i].opt?v0<5?3:7:5)))return;
 for(const [t,j,k] of [2,3,4].filter(v=>v>v0).flatMap(v=>REWORDED[v]))a[t==="x"?XC[j][k]:CI[t][j]]=0;
 S.a=a;S.full=s.full===true;S.deep=S.full&&s.deep===true;S.n=Number.isInteger(s.n)&&s.n>0&&s.n<1e4?s.n:0;S.r=[1,2,3].includes(s.r)?s.r:0;S.x=[1,2].includes(s.x)?s.x:0;
 // the order in which the later questions came. Earlier versions did not save all of it, so theirs go by number
 S.q=Array.isArray(s.q)?s.q.filter((i,k)=>Number.isInteger(i)&&i>=N&&i<ALL&&s.q.indexOf(i)===k):[];const lost=[];for(let i=N;i<ALL;i++)if(a[i]&&!S.q.includes(i))lost.push(i);S.q=[...lost.filter(i=>i<86),...S.q,...lost.filter(i=>i>85)];
 S.e=Number.isInteger(s.e)&&s.e>=0&&s.e<=S.q.length?s.e:-1;
 if(okCard(s.c))S.c={t:s.c.t,b:s.c.b,s:s.c.s};for(const [x,y] of PAIRS)if(s.p&&[x,y].includes(s.p[x]))S.p[x]=s.p[x];
 for(let t=0;t<16;t++)if(s.g&&[1,2,3].includes(s.g[t]))S.g[t]=s.g[t];
 if(v0<5&&S.full&&S.q.length&&hole()>=0){S.patch=true;S.r&=1} // the follow-up questions are new to them, and so may be the result
 S.d=Number.isFinite(s.d)&&s.d>0?s.d:0;S.i=list().includes(s.i)?s.i:0;return true}
function el(tag,text,parent,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;parent&&parent.append(e);return e}
function lift(){const c=count(),f=c/((c+togo())||1),off=S.deep||S.view==="start"&&S.full&&f===1;
 document.querySelectorAll(".cloth").forEach(c=>{c.style.transform=off?"translate(-40px,300px) rotate(-50deg)":S.full?`translateY(${f*34}px) rotate(${-f*24}deg)`:`rotate(${f*13}deg)`;c.style.opacity=off?0:1});
 document.querySelectorAll(".soul").forEach(c=>c.style.transform=off?"scale(1.18)":"")}
const score=t=>{const p=part(t);return p.k?p.s/p.k:3},OFF=[0,0,0,0,0,.7,.65,.6,.55,.55,.5],off=t=>OFF[part(t).k]; // off: the likely error of a score, by the number of answers
const clash=()=>PAIRS.filter(([a,b,d])=>S.a[a]&&S.a[b]&&(S.a[a]>3&&S.a[b]>3||d&&S.a[a]<3&&S.a[b]<3));
const most=(a,ks)=>Math.max(...ks.map(k=>a.filter(x=>x===k).length)),sameAll=()=>{const l=S.a.slice(0,N).filter(Boolean);return l.length>24&&most(l,[1,2,3,4,5])>=.9*l.length};
function pairBox(){const cl=clash();$("mixnone").hidden=!!cl.length;$("mixsome").hidden=!cl.length;
 $("mix").replaceChildren(...cl.map(([a,b])=>{const x=el("div","",null,"pair"),both=S.a[a]>3;el("p",`You ${both?"agreed":"disagreed"} with both of these. Which is closer to the truth?`,x);const hn=HINT[a]||HINT[b];if(hn)el("small",hn,x);
  [a,b].forEach(i=>{const z=el("button",say(i),x);z.setAttribute("aria-pressed",S.p[a]===i);z.onclick=()=>{S.p[a]===i?delete S.p[a]:S.p[a]=i;save();const k=[...$("mix").querySelectorAll("button")].indexOf(z);pairBox();$("mix").querySelectorAll("button")[k].focus()}});
  if(a in S.p)el("p",`You say this is closer: "${say(S.p[a])}"`,x,"soft");return x}))}
function drawTraits(){$("traits").replaceChildren(...TRAITS.map((t,k)=>{const m=score(k),b=el("div","",null,"box trait");el("h3",t[0],b);const tr=el("div","",b,"track");tr.setAttribute("role","img");tr.setAttribute("aria-label",`${m.toFixed(1)} out of 5`);const at=x=>3+(Math.min(5,Math.max(1,x))-1)/4*94,band=el("u","",tr);band.style.left=at(m-off(k))+"%";band.style.width=at(m+off(k))-at(m-off(k))+"%";el("i","",tr).style.left=at(m)+"%";
 const e=el("div","",b,"ends");el("small",t[1],e);el("small",m.toFixed(1)+" of 5",e);el("small",t[2],e);el("p",t[m<2.5?3:m>3.5?5:4],b).style.marginTop="10px";
 const d=el("details","",b);el("summary",`See the ${part(k).k} answers behind this`,d);const u=el("ul","",d);for(let i=k;i<N;i+=5){if(!S.a[i])continue;const li=el("li","",u);el("div",say(i),li);el("small",answer(i)+(ITEMS[i][0]==="-"?" (counts in reverse)":""),li)}return b}))}
// The answers behind a theme, with the two parts of life apart.
const tallyText=(T,n)=>`${T.ends[0]} ${n[0]}, ${T.ends[1]} ${n[1]}`;
function proof(j,b){const d=el("details","",b);el("summary",`See the ${j.s.length+j.c.length} answers behind this`,d);const u=el("ul","",d),put=i=>{const li=el("li","",u);el("div",say(i),li);el("small",answer(i),li)};
 el("li","What you said",u,"cap");j.s.forEach(put);
 AREA.forEach((a,r)=>{const l=j.c.filter(i=>Q[i].r===r);if(!l.length)return;el("li",`What you chose ${a.toLowerCase()}`,u,"cap");el("li",tallyText(THEMES[j.t],j.parts[r])+".",u);l.forEach(put)})}
const partText=(j,r)=>{const T=THEMES[j.t],s=r?1-j.dep:j.dep,n=j.parts[r];return[s,`${T.chose[s]}, ${n[s]} of ${n[0]+n[1]} times`]};
function card(j){const T=THEMES[j.t],b=el("div","",null,"box find");el("h3",T.name,b);const n=j.n[j.won],of=`${n} of ${j.all} times`;
 if(j.kind==="gap"){el("p","",b).append(el("b","You said"),` ${T.said[j.lean]}.`);el("p","",b).append(el("b","You chose"),` ${T.chose[j.won]}, ${of}.`);el("p",T.ask[j.lean],b,"ask");
  el("p","Which is closer to the truth?",b,"q2");const w=el("div","",b,"three");w.setAttribute("role","group");["What I said","What I chose","It depends"].forEach((l,k)=>{const z=el("button",l,w);z.id=`g${j.t}-${k}`;z.setAttribute("aria-pressed",S.g[j.t]===k+1);z.onclick=()=>{S.g[j.t]===k+1?delete S.g[j.t]:S.g[j.t]=k+1;save();[...w.children].forEach((y,m)=>y.setAttribute("aria-pressed",S.g[j.t]===m+1))}})}
 else if(j.kind==="depends"){AREA.forEach((a,r)=>el("p","",b).append(el("b",a),` you chose ${partText(j,r)[1]}.`));
  el("p",j.lean<0?"Your statements did not lean either way.":`You said ${T.said[j.lean]}. That fits ${AREA[j.lean===j.dep?0:1].toLowerCase()}, but not ${AREA[j.lean===j.dep?1:0].toLowerCase()}.`,b);el("p","What makes the difference for you?",b,"ask")}
 else if(j.kind==="lean")el("p",`You chose ${T.chose[j.tip]}, ${j.n[j.tip]} of ${j.all} times. `+(j.lean<0?"Your statements did not lean either way.":j.lean===j.tip?`That fits what you said: ${T.said[j.lean]}.`:`But you said ${T.said[j.lean]}.`),b);
 else if(j.kind==="holds")el("p",`You said ${T.said[j.lean]}, and you chose ${T.chose[j.won]}, ${of}.`,b);
 else el("p",`Your statements did not lean either way. But you chose ${T.chose[j.won]}, ${of}.`,b);
 proof(j,b);return b}
// The faces. The mask is what they say, the soul is what they choose. Each has a main face and a second one, and more if more still fit.
const ALLF=FACES.flat(2),low=t=>t[0].toLowerCase()+t.slice(1),faceAt=f=>FACES[f[0]][f[1]][f[2]];
const and=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" and "+l[l.length-1];
const DOES=[["moves toward people","keeps more to itself"],["steers","lets things be"],["goes by its own view","cares how others see it"]],ABOUT=["how close to let people come","whether to steer","how much others' opinions count"];
function pair(){const M=masks(),O=souls(),m=fit(M),o=fit(O),ms=m.list.map(x=>faceAt(x.f)[0]),os=o.list.map(x=>faceAt(x.f)[0]),same=ms[0]===os[0];
 return{M,O,m,o,ms,os,same,title:same?`Unmasked: ${os[0]}`:`${ms[0]} mask, ${os[0]} soul`}}
const nb=t=>t.replace(/ (mask|soul)/g,"\u00A0$1"); // keeps "Keeper mask" on one line
// How strong the second face is. Everyone gets one, so this says when it is only a formality.
const strength=l=>{const q=l.lines[l.weak].sure;return q<.6?"Almost as strong as the first.":q<.8?"Close behind the first.":q<.93?"Some way behind the first.":"Far behind. The first one is very clear."};
const thenText=l=>`then ${and(l.slice(1))}`;
// A picture for each half: the main face large, the second in the corner, and any others in a row below.
function duo(names,label){const f=el("figure","",null,"pic duo"),d=el("div","",f,"big"),put=(n,p,c)=>{const i=el("img","",p,c);i.alt=n;i.onerror=()=>i.remove();i.src=src(n);return i};put(names[0],d);if(names[1])put(names[1],d,"in2");
 const c=el("figcaption","",f);el("small",label,c);el("b",names[0],c);if(names[1])el("small",names.length>4?"then all the others":thenText(names),c);if(names.length>2){const r=el("span","",f,"rest");names.slice(2).forEach(n=>put(n,r))}return f}
function pairPics(P){const w=el("div","",null,"two"),one=P.same&&P.ms.length===2&&P.os.length===2&&P.ms[1]===P.os[1];if(one)w.className="solo";else w.append(duo(P.ms,"Mask"));w.append(duo(P.os,one?"Mask and soul":"Soul"));return w}
// How far apart the two main faces are. Only lines that are clear on both sides count.
const clearOn=(P,x)=>P.M[x].sure>=CLEAR&&P.O[x].sure>=CLEAR,differ=P=>[0,1,2].filter(x=>P.M[x].side!==P.O[x].side);
function story(P){const d=differ(P),c=d.filter(x=>clearOn(P,x)),swap=P.ms.length===2&&P.os.length===2&&P.ms[0]===P.os[1]&&P.ms[1]===P.os[0];
 const h=P.same?"No mask: both main faces are the same":swap?"Hardly a mask: the same two faces, in a different order":["Hardly a mask: no clear difference","Thin mask: one clear line apart","Half mask: two clear lines apart","Full mask: all three lines apart"][c.length],out=c.map(x=>APART[x][P.M[x].side]);
 if(P.same)out.push("What you describe and what you choose point the same way.");else if(swap)out.push(`Your statements and your choices only differ on ${ABOUT[d[0]]}, and there you were close to the middle.`);else if(d.length>c.length)out.push(`They also differ on ${and(d.filter(x=>!c.includes(x)).map(x=>ABOUT[x]))}, but that was too close to call.`.replace(c.length?"":"They also differ","They differ"));
 for(const [k,l] of [["mask",P.ms],["soul",P.os]])if(l.length>2)out.push(`You have more than two faces in your ${k}: ${l.length===8?"all eight":"four"} of them still fit${k==="soul"&&S.x?"":", even after extra questions"}.`);
 return[h,out]}
// The faces one by one, in plain words.
function rows(P){const out=[],line=(n,cap,t)=>{const b=el("button","",null,"frow"),i=el("img","",b);i.alt="";i.onerror=()=>i.remove();i.src=src(n);const s=el("span","",b);el("small",cap,s);el("b",n,s);el("span",t,s);b.onclick=()=>openFace(n);return b};
 for(const [label,l,names,lines] of [["mask",P.m,P.ms,P.M],["soul",P.o,P.os,P.O]]){l.lines=lines;const f=ALLF.find(z=>z[0]===names[0]),w=l.weak,s=l.list[1].f[w];out.push(el("h3",label==="mask"?"Your mask: how you describe yourself":"Your soul: how you choose"));
  out.push(line(names[0],"Main face",f[1]+" "+f[2]),line(names[1],"Second face",`Like the ${names[0]}, but it ${DOES[w][s]}. ${strength(l)}`));
  if(names.length>2)out.push(el("p",names.length===8?"The other six still fit you too. No line of yours came out clearly.":`Also fits: ${and(names.slice(2))}. ${ABOUT[l.free[1]][0].toUpperCase()+ABOUT[l.free[1]].slice(1)} stayed open too.`,null,"soft"));
  else out.push(el("p",`We are about ${Math.min(9,Math.round(l.sure*10))} in 10 sure that one of these two is right. That is our own estimate.`,null,"soft"))}return out}
// The square: all eight faces, with the person's own marked. Filled: a main face. Outlined: also fits. Tapping one opens its description.
function square(P){const b=el("div","",null,"sq"),M=P?P.ms:[],O=P?P.os:[];
 b.append(el("small","Toward people",null,"sx"),el("small","Own space",null,"sx"));
 for(const y of[0,1])for(const x of[0,1]){const q=el("div","",b,"quad");el("small",y?"Lets things be":"Steers",q);const r=el("div","",q,"qr");for(const z of[0,1]){const f=FACES[x][y][z],m=M.length<8?M.indexOf(f[0]):-1,o=O.length<8?O.indexOf(f[0]):-1,t=el("button","",r,"tile"+(P&&m<0&&o<0?" dim":"")+(m===0?" ism":"")+(o===0?" iso":""));const i=el("img","",t);i.alt="";i.onerror=()=>i.remove();i.src=src(f[0]);el("span",f[0].replace(/(shifter|finder|starter|gazer)$/,"\u00AD$1"),t);if(m>=0)el("em","Mask",t,"m"+(m?" thin":""));if(o>=0)el("em","Soul",t,"o"+(o?" thin":""));t.onclick=()=>openFace(f[0])}}
 return b}
const word=q=>q>=.95?"very clear":q>=CLEAR?"clear":q>=.65?"leaning, not clear":"close to the middle",times=n=>n===1?"once":`${n} times`;
// The answers that belong to a line itself, not to one of its two themes.
function lineProof(x){const l=[...XP[x],...XS[x],...XC[x]].filter(i=>S.a[i]),d=el("details","");if(!l.length)return d;el("summary",`See the ${l.length} extra answers on this line`,d);const u=el("ul","",d);l.forEach(i=>{const li=el("li","",u);el("div",Q[i].type==="p"?Q[i].opt.join(" / "):say(i),li);el("small",answer(i),li)});return d}
function drawFace(J){const P=pair();$("ftitle").textContent=nb(P.title);$("fpics").replaceChildren(pairPics(P));
 const [h,out]=story(P);$("fstory").replaceChildren(el("p",h,null,"thick"),...out.map(t=>el("p",t)));$("frows").replaceChildren(...rows(P));$("fsquare").replaceChildren(square(P));
 $("fskip").hidden=!(S.x===1&&P.os.length>2)||!!visit;
 const at=mu=>4+(.5-.5*Math.tanh(.7*mu))*92;
 $("lines").replaceChildren(...LINES.flatMap((L,x)=>{const m=P.M[x],o=P.O[x],r=el("div","",null,"mrow"),tr=el("div","",r,"mtrack"),a=at(m.mu),b=at(o.mu);if(m.side!==o.side&&clearOn(P,x)){const u=el("u","",tr);u.style.left=Math.min(a,b)+"%";u.style.width=Math.abs(a-b)+"%"}el("i","",tr,"sd").style.left=a+"%";el("i","",tr,"ch").style.left=b+"%";tr.setAttribute("role","img");tr.setAttribute("aria-label",`From ${L.ends[0]} to ${L.ends[1]}. Said: ${L.ends[m.side]}, ${word(m.sure)}. Chose: ${L.ends[o.side]}, ${word(o.sure)}.`);const e=el("div","",r,"ends");el("small",L.ends[0],e);el("small",L.ends[1],e);
  const p=el("p","",r);p.style.marginTop="10px";p.append(el("b","You said"),` ${L.said[m.side]} (${word(m.sure)}). `,el("b","You chose"),` ${L.chose[0]} ${times(o.n[0])}${o.lots[0]?`, ${o.lots[0]} of them "a lot"`:""}, and ${L.chose[1]} ${times(o.n[1])}${o.lots[1]?`, ${o.lots[1]} of them "a lot"`:""} (${word(o.sure)}).`);
  // say so when one of the two themes behind the line went the other way
  if(o.split)el("p",`Two parts of this line pulled apart: in ${L.from.map(([t])=>`"${THEMES[t].name}" you chose ${THEMES[t].chose[J[t].won]}`).join(", but in ")}.`,r,"soft");
  L.from.forEach(([t,f])=>{if(!o.split&&J[t].won>=0&&(J[t].won^f)!==o.side)el("p",`One part went the other way: in "${THEMES[t].name}", you chose ${THEMES[t].chose[J[t].won]}.`,r,"soft");if(!m.split&&J[t].lean>=0&&(J[t].lean^f)!==m.side)el("p",`One part you described the other way: in "${THEMES[t].name}", ${THEMES[t].said[J[t].lean]}.`,r,"soft")});if(m.split)el("p",`Your statements pulled apart too: ${L.from.map(([t])=>THEMES[t].said[J[t].lean]).join(", but ")}.`,r,"soft");
  const d=lineProof(x);if(d.children.length)r.append(d);return[r]}));
 $("fmore").replaceChildren(...GROUPS.slice(0,S.deep?3:2).map(([g,ts])=>{const f=Object.keys(ts).filter(t=>J[t].won>=0||J[t].dep>=0).map(t=>J[t].won>=0?ts[t][J[t].won]:`${ts[t][J[t].dep]} close to home, but ${ts[t][1-J[t].dep]} out in the world`),li=el("li","");li.append(el("b",g+": "),f.length?f.join(", ")+".":"not settled.");return li}))}
// ---- The faces, one by one. Used on their own page and, folded, in About.
const src=n=>`img/${ALLF.find(f=>f[0]===n)[5].toLowerCase()}.svg`,openFace=n=>{if(S.view!=="faces")go2("faces");const c=$("face-"+n);c.scrollIntoView();c.focus({preventScroll:true})};
const opposite=n=>{for(const x of[0,1])for(const y of[0,1])for(const z of[0,1])if(FACES[x][y][z][0]===n)return FACES[1-x][1-y][1-z][0]};
function faceText(f,t){el("p",f[1],t,"soft");[["Its sign, the "+f[5],f[6]],["What it means",f[3][0]],["At its best",f[3][1]],["What others may miss",f[3][2]],["You may know one",f[7]],["Its opposite","The "+opposite(f[0])+"."]].forEach(([h,x])=>{const q=el("p","",t);q.append(el("b",h+". "),x)});const q=el("p","",t,"asks");q.append(el("b","A question to sit with. "),f[4])}
function drawFaces(){const P=S.full&&any()&&ready()&&S.r&2?pair():null;$("gsquare").replaceChildren(square(P));$("gtip").hidden=!!P||S.r>0;$("gmine").hidden=!P;$("gkey").hidden=!P;if(P)$("gmine").textContent=nb(P.title);
 if(!$("glist").children.length)$("glist").append(...ALLF.map(f=>{const d=el("article","",null,"face"),p=pic([f[0]],"");d.id="face-"+f[0];d.tabIndex=-1;p.lastChild.remove();d.append(p);const t=el("div","",d);el("h3","The "+f[0],t);faceText(f,t);return d}))}
// ---- The picture people can save. Drawn on the device; nothing is sent.
const THEMES2={Night:["#141021","#F4F1FB","#BDB4D6","#A79AE6","#FFB454"],Lilac:["#ECE7FB","#1D1830","#554D70","#5A4B9C","#D9772B"],Ember:["#3A1620","#FFF1E6","#F0BFA8","#F08A5D","#FFD27A"],Sea:["#0E3B43","#EFFAF7","#A9D6CF","#5FB8AE","#FFC56B"],Paper:["#FFFFFF","#16131F","#5B5766","#16131F","#D9772B"],Rose:["#F6D5DC","#3A1230","#7A3F62","#9A3B6E","#E0662A"]};
const BORDERS=["None","Line","Double","Dots","Blindfold","Stars"],SHAPES={Portrait:[1080,1350],Square:[1080,1080],Story:[1080,1920]};
const okCard=c=>c&&THEMES2[c.t]&&BORDERS.includes(c.b)&&SHAPES[c.s];
let cardBlob=null,cardRun=0;
const art=n=>new Promise(ok=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src(n)});
function lines(c,text,max){const out=[];let l="";for(const w of text.split(" ")){const n=l?l+" "+w:w;if(c.measureText(n).width>max&&l){out.push(l);l=w}else l=n}if(l)out.push(l);return out}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function border(c,W,H,k,[bg,ink,soft,brain,soul]){c.save();c.strokeStyle=brain;c.fillStyle=brain;
 if(k==="Line"){c.lineWidth=8;rr(c,34,34,W-68,H-68,40);c.stroke()}
 if(k==="Double"){c.lineWidth=10;rr(c,28,28,W-56,H-56,44);c.stroke();c.lineWidth=4;c.strokeStyle=soul;rr(c,50,50,W-100,H-100,30);c.stroke()}
 if(k==="Dots"||k==="Stars"){const m=40,nx=Math.round((W-2*m)/62),ny=Math.round((H-2*m)/62),pts=[];for(let i=0;i<=nx;i++){const x=m+i*(W-2*m)/nx;pts.push([x,m],[x,H-m])}for(let i=1;i<ny;i++){const y=m+i*(H-2*m)/ny;pts.push([m,y],[W-m,y])}
  pts.forEach(([x,y],i)=>{const big=(Math.round(x+y)%3)===0;c.fillStyle=big?soul:brain;c.beginPath();if(k==="Dots")c.arc(x,y,big?11:8,0,7);else{const r=big?19:11;for(let q=0;q<8;q++){const a=q*Math.PI/4,d=q%2?r*.36:r;c[q?"lineTo":"moveTo"](x+Math.sin(a)*d,y-Math.cos(a)*d)}c.closePath()}c.fill()})}
 if(k==="Blindfold"){c.fillStyle=brain;c.fillRect(0,0,W,46);c.fillRect(0,H-46,W,46);c.save();c.translate(W-96,46);c.fillStyle=brain;[[.5,150],[-.12,185]].forEach(([a,l])=>{c.save();c.rotate(-a);c.beginPath();c.moveTo(-17,0);c.lineTo(17,0);c.lineTo(28,l);c.lineTo(-22,l+10);c.closePath();c.fill();c.restore()});c.fillStyle=bg;c.beginPath();c.arc(0,-6,46,0,7);c.fill();c.fillStyle=brain;c.beginPath();c.arc(0,-6,36,0,7);c.fill();c.restore()}
 c.restore()}
async function drawCard(){const run=++cardRun,T=THEMES2[S.c.t],[bg,ink,soft,brain,soul]=T,[W,H]=SHAPES[S.c.s],cv=document.createElement("canvas"),c=cv.getContext("2d");cv.width=W;cv.height=H;
 const F=(w,s)=>`${w} ${s}px "Avenir Next",Avenir,"Segoe UI",Roboto,system-ui,sans-serif`,sq=S.c.s==="Square",story=S.c.s==="Story",M=sq?110:100,name=$("cname").value.trim();
 const text=(t,y,f,col)=>{c.font=f;c.fillStyle=col;c.textAlign="center";c.fillText(t,W/2,y)};
 const blocks=[];let alt="";const block=(h,fn)=>blocks.push([h,fn]),para=(t,f,lh,col)=>{c.font=f;let L=lines(c,t,W-2*M);for(let w=W-2*M;L.length>1;){w*=.96;const k=lines(c,t,w);if(k.length>L.length)break;L=k} // lines of about the same length
  block(L.length*lh,y=>L.forEach((l,i)=>text(l,y+lh*(i+.78),f,col)))};
 if(name)para(name,F(700,44),54,soul);
 if(S.full){const P=pair(),one=P.same&&P.ms.length===2&&P.os.length===2&&P.ms[1]===P.os[1],sets=one?[["Mask and soul",P.os]]:[["Mask",P.ms],["Soul",P.os]],im={},short=n=>low(ALLF.find(f=>f[0]===n)[1]);await Promise.all([...new Set(sets.flatMap(s=>s[1].slice(0,2)))].map(async n=>im[n]=await art(n)));if(run!==cardRun)return;
  const then=ns=>ns.length===8?"then all the others":`then ${ns[1]}`+(ns.length>2?` and ${ns.length-2} more`:"");alt=P.title+". "+sets.map(([cap,ns])=>`${cap}: ${ns[0]}, ${then(ns)}`).join(". ");c.font=F(800,76);const tl=c.measureText(P.title).width<=W-2*M?[P.title]:P.title.replace(", ",",\n").split("\n");block(tl.length*86,y=>tl.forEach((l,i)=>text(l,y+86*(i+.78),F(800,76),ink)));
  const g=36,w=one?(sq?380:540):Math.min(sq?350:430,(W-2*M-g)/2);
  block(w+108,y=>sets.forEach(([cap,ns],k)=>{const x=one?(W-w)/2:W/2+(k?g/2:-g/2-w),z=w*.38,sx=x+w-z+14,sy=y+w-z+14,cell=(n,px,py,s,r)=>{c.save();rr(c,px,py,s,s,r);c.clip();c.fillStyle=brain;c.fillRect(px,py,s,s);if(im[n])c.drawImage(im[n],px,py,s,s);c.restore()};
   cell(ns[0],x,y,w,42);c.fillStyle=bg;rr(c,sx-10,sy-10,z+20,z+20,38);c.fill();cell(ns[1],sx,sy,z,30);
   c.textAlign="center";c.font=F(700,38);c.fillStyle=ink;c.fillText(cap,x+w/2,y+w+58);c.font=F(500,30);const tw=c.measureText(then(ns)).width;c.font=F(500,Math.floor(30*Math.min(1,(w+g-20)/tw)));c.fillStyle=soft;c.fillText(then(ns),x+w/2,y+w+98)}));
  if(!sq)para(P.same?`On both sides: ${short(P.os[0])}`:`Says: ${short(P.ms[0])} Chooses: ${short(P.os[0])}`,F(500,38),52,soft)}
 else{alt="Five parts of how I describe myself";para("How I describe myself",F(800,68),80,ink);const h=sq?112:142;block(5*h,y=>TRAITS.forEach((t,k)=>{const m=score(k),yy=y+k*h;c.font=F(700,34);c.textAlign="left";c.fillStyle=ink;c.fillText(t[0],M,yy+34);c.globalAlpha=.35;c.fillStyle=brain;rr(c,M,yy+52,W-2*M,16,8);c.fill();c.globalAlpha=1;c.fillStyle=soul;c.beginPath();c.arc(M+16+(m-1)/4*(W-2*M-32),yy+60,20,0,7);c.fill();if(!sq){c.font=F(500,26);c.fillStyle=soft;c.fillText(t[1],M,yy+104);c.textAlign="right";c.fillText(t[2],W-M,yy+104)}}))}
 if(run!==cardRun)return;c.fillStyle=bg;c.fillRect(0,0,W,H);border(c,W,H,S.c.b,T);
 // logo and name on top, small print at the bottom, the rest spread between them
 const top=sq?84:story?170:104,s=(sq?120:170)/440;c.save();c.translate(W/2-256*s,top-8);c.scale(s,s);const pd=q=>new Path2D(document.querySelector("#v-start "+q).getAttribute("d"));c.fillStyle=brain;c.fill(pd(".brain"),"evenodd");c.fillStyle=soul;c.fill(pd(".soul"));if(!S.full){c.translate(452,310);c.rotate(.23);c.translate(-452,-310);const p=pd(".cloth");c.lineWidth=18;c.strokeStyle=bg;c.stroke(p);c.fillStyle=ink;c.fill(p)}c.restore();
 let y0=top+440*s+(sq?44:62);text("Unmask",y0,F(800,sq?46:58),ink);y0+=sq?14:24;
 const foot=H-(story?190:sq?92:112);text("sanila274.github.io/Unmask",foot-42,F(700,30),ink);text("Beta. For curiosity, not a medical test. Unmasked by Sanila.N.K.",foot,F(500,25),soft);
 // spread the content; if it is too tall for the shape, shrink all of it a little
 const room=foot-90-y0,sum=blocks.reduce((n,b)=>n+b[0],0),gaps=blocks.length-1,k=Math.min(story?1.03:1,room/(sum+gaps*26+20)),use=Math.max(26,Math.min(story?90:60,(room/k-sum)/(gaps+2)));let y=(room/k-sum-use*gaps)/2;
 c.save();c.translate(W/2*(1-k),y0);c.scale(k,k);blocks.forEach(([h,fn])=>{fn(y);y+=h+use});c.restore();window.__fit=Math.round(k*100);
 await new Promise(ok=>{try{cv.toBlob(b=>{if(run===cardRun&&b){cardBlob=b;const old=$("cimg").src;$("cimg").onload=()=>old.startsWith("blob:")&&URL.revokeObjectURL(old);$("cimg").src=URL.createObjectURL(b);$("cimg").alt="Your picture: "+(name?name+", ":"")+alt}ok()},"image/png")}catch(e){$("ctip").textContent="The picture could not be made in this browser. A screenshot of your result works too.";ok()}})}
function choice(id,list,key,dot){$(id).replaceChildren(...list.map(n=>{const b=el("button","");if(dot){const i=el("i","",b);i.style.background=`linear-gradient(135deg,${THEMES2[n][0]} 50%,${THEMES2[n][3]} 50%)`}el("span",n,b);b.setAttribute("role","radio");b.setAttribute("aria-checked",S.c[key]===n);b.onclick=()=>{S.c[key]=n;save();[...$(id).children].forEach(x=>x.setAttribute("aria-checked",x===b));drawCard()};return b}))}
const fileOf=()=>new File([cardBlob],"unmask-result.png",{type:"image/png"});
// ---- The reveal: its own screen, once, when a test is finished. It can be watched again from the results.
let rt=[];const stopReveal=()=>{rt.forEach(clearTimeout);rt=[]};
const bit=()=>S.full?2:1;
function reveal(){stopReveal();const v=$("v-reveal"),f=S.full,slow=!still(),set=(p,line)=>{v.className=`p${p} ${f?"isfull":"isquick"}`;$("rline").textContent=line};
 $("rgo").textContent=f?"See my results":"See my result";$("rskip").hidden=false;$("rend").style.visibility="hidden";
 if(f){const P=pair();$("rpics").replaceChildren(pairPics(P));$("rpics").dataset.title=nb(P.title)}else $("rpics").replaceChildren(el("p","These are the five parts you described. The blindfold only comes off in the Full version."));
 set(0,"You told us who you are.");
 const go=(ms,fn)=>rt.push(setTimeout(fn,ms)),end=()=>{set(4,f?$("rpics").dataset.title:"The blindfold lifts at one corner.");$("rend").style.visibility="";$("rskip").hidden=true};
 if(!slow){go(2200,()=>set(2,f?"Then you chose.":"One corner lifts."));go(4400,end);return}
 go(1500,()=>set(1,f?"Then you chose.":"Look closer."));go(3700,()=>set(2,f?"Something slips.":"One corner lifts."));go(5300,()=>set(3,f?"And the blindfold comes off.":"A little light gets in."));go(f?8300:7400,end)}
function leaveReveal(){stopReveal();if(!(S.r&bit()))S.d=Date.now();S.r|=bit();save();show(done())}
// ---- The Me page: history, look, backup, delete. Everything stays on the device.
// look: colors, text size, animations. past: finished tests that were followed by a new one, newest first, with their answers.
let look={theme:"auto",size:"normal",still:false},past=[],visit=null;
const LOOK=KEY+"-look",PAST=KEY+"-past",MOSTRUNS=30,dayOf=d=>d?new Date(d).toLocaleDateString("en",{day:"numeric",month:"long",year:"numeric"}):"Earlier";
const still=()=>look.still||matchMedia("(prefers-reduced-motion:reduce)").matches;
function applyLook(){const d=document.documentElement;look.theme==="auto"?delete d.dataset.theme:d.dataset.theme=look.theme;look.size==="large"?d.dataset.size="large":delete d.dataset.size;look.still?d.dataset.still="":delete d.dataset.still;
 document.querySelectorAll("meta[name=theme-color]").forEach((m,k)=>m.content=(look.theme==="auto"?k:look.theme==="dark")?"#141021":"#ECE7FB")}
function okLook(l){return{theme:["auto","light","dark"].includes(l&&l.theme)?l.theme:"auto",size:l&&l.size==="large"?"large":"normal",still:!!(l&&l.still===true)}}
const faceNames=l=>Array.isArray(l)&&l.length>0&&l.length<9&&l.every(n=>ALLF.some(f=>f[0]===n));
const okRun=x=>x&&typeof x==="object"&&typeof x.title==="string"&&x.title.length<200&&x.s&&Array.isArray(x.s.a)&&(!x.full||faceNames(x.M)&&faceNames(x.O))&&Array.isArray(x.t)&&x.t.length===5&&x.t.every(v=>v>=1&&v<=5);
const okPast=l=>Array.isArray(l)?l.filter(okRun).slice(0,MOSTRUNS).map(x=>({k:Number.isInteger(x.k)?x.k:0,d:Number.isFinite(x.d)&&x.d>0?x.d:0,full:!!x.full,title:x.title,M:x.M,O:x.O,t:x.t,s:x.s})):[];
// Questions from tests in the history are asked last in a new one.
let seenOf=null,seenN=-1;function countSeen(){if(seenOf===past&&seenN===past.length)return;seenOf=past;seenN=past.length;seen=new Map;for(const x of past)x.s.a.forEach((v,i)=>{if(v&&i>=N)seen.set(i,(seen.get(i)||0)+1)});stamp++}
function saveMe(){countSeen();try{JSON.stringify(look)===JSON.stringify(okLook())?localStorage.removeItem(LOOK):localStorage.setItem(LOOK,JSON.stringify(look));keep&&past.length?localStorage.setItem(PAST,JSON.stringify(past)):localStorage.removeItem(PAST)}catch(e){}}
// What the current test has to show for itself: a Full result, a Quick one, or nothing yet.
// enough: every theme has its first statements and choices. A finished test from an earlier version still counts as finished.
const enough=()=>T12.every(t=>told(t).k>2&&tally(t).asked>3);
function runOf(){const full=S.full&&(hole()<0||!!S.patch&&enough());if(!full&&S.a.slice(0,N).includes(0))return null;const P=full?pair():null;return{k:EDITION,d:S.d||0,full,title:full?P.title:"Quick: how you describe yourself",M:full?P.ms:null,O:full?P.os:null,t:[0,1,2,3,4].map(score),s:{...data(),full,deep:full&&S.deep}}}
const bars=t=>{const b=el("div","",null,"bars");t.forEach(v=>el("i","",b).style.height=Math.round((v-1)/4*24+6)+"px");return b};
function thumbs(x){const w=el("span","",null,"thumbs");w.setAttribute("aria-hidden","true");const few=l=>x.k>2?l.slice(0,1):l;if(x.full)w.append(pic(few(x.M),""),pic(few(x.O),""));else w.append(bars(x.t));return w}
function histRow(x,now,k){const w=el("div","",null,"hist"),b=el("button","",w,"rw"),s=el("span",x.title,b);el("small",(now?`${x.d?dayOf(x.d)+". ":""}Your latest result`:dayOf(x.d))+(x.full&&x.k>2?`. Second faces: ${x.M[1]}, ${x.O[1]}`:""),s);b.append(thumbs(x));b.setAttribute("aria-label",`${x.title}. ${now?"Latest result":dayOf(x.d)}. Open`);b.onclick=()=>!now?openOld(x):x.full&&!ready()?$("seefull").onclick():show(x.full?"full":S.full?"start":"result");
 if(!now){const z=el("button","×",w,"x");z.setAttribute("aria-label",`Remove the result from ${dayOf(x.d)}`);z.onclick=()=>{remember("Result removed.");past.splice(k,1);saveMe();draw.choices()}}return w}
function seg(id,list,key){$(id).replaceChildren(...list.map(([v,l,svg])=>{const b=el("button","");if(svg)b.innerHTML=svg;b.append(l);b.setAttribute("role","radio");b.setAttribute("aria-checked",look[key]===v);b.onclick=()=>{look[key]=v;applyLook();saveMe();[...$(id).children].forEach(y=>y.setAttribute("aria-checked",y===b))};return b}))}
const ic=p=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
function drawMe(){const c=$("mecard"),r=runOf(),h=any()?hole():0;c.replaceChildren();
 if(r&&r.full){c.append(pairPics(pair()));el("p",nb(r.title),c).id="metitle"}else if(r){const w=bars(r.t);w.style.margin="0 auto 12px";c.append(w);el("p","You have finished Quick",c).id="metitle"}else el("p",any()?"You are on your way":"Nothing here yet",c).id="metitle";
 if(any()&&h>=0){const n=count(),g=togo(),b=el("div","",c,"bar");el("i","",b).style.width=Math.round(100*n/(n+g))+"%";el("p",`${n} questions answered, about ${near(g)} left`,c,"soft")}else if(!any())el("p","Your faces will show up here after the Full test.",c,"soft");else if(r&&S.d)el("p",dayOf(S.d),c,"soft");
 const go=el("button",!any()?"Take the test":h>=0?"Continue":S.full?"See my results":"Go on to Full",c,"go");go.onclick=()=>!any()?show("intro"):h<0&&!S.full?deeper():$("start").onclick();
 const L=[...(r?[histRow(r,true)]:[]),...past.map((x,k)=>histRow(x,false,k))];$("hist").replaceChildren(...L);if(!L.length)el("p","Finished tests are listed here, so you can look back at them.",el("div","",$("hist"),"rw")).style.margin="0";
 seg("ltheme",[["auto","Auto",ic('<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>')],["light","Light",ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>')],["dark","Dark",ic('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>')]],"theme");seg("lsize",[["normal","Normal"],["large","Large"]],"size");
 $("lmove").setAttribute("aria-checked",!look.still);$("keep").setAttribute("aria-checked",keep);$("keeptxt").textContent=keep?"You can come back later. Anyone using this browser could see them.":"Off. If you close or reload the page, your answers and history are gone.";
 $("sure").hidden=true;$("again2").hidden=!any()}
// An old result opens in the normal results page, for reading only. Nothing is saved meanwhile.
function swap(s){Object.assign(S,blank(),{patch:false,edit:false,d:0});load(s)}
function openOld(x){visit={s:data()};swap(x.s);S.r=3;if(S.full&&!enough()){closeOld();$("ttxt").textContent="This result is from an older version and can only be shown in the list.";$("undo").hidden=true;$("toast").hidden=false;clearTimeout(timer);timer=setTimeout(closeUndo,5000);return}
 S.from="choices";document.body.classList.add("old");document.querySelectorAll(".oldnote b").forEach(b=>b.textContent="Result from "+(x.d?dayOf(x.d):"an earlier test")+(x.k===EDITION||!x.full?"":". Shown with today's rules, so it can differ a little."));show(done())}
function closeOld(){if(!visit)return;const s=visit.s;visit=null;swap(s);S.from="start";document.body.classList.remove("old")}
// Undo covers answers, history and settings together.
function remember(text){gone={s:data(),past:past.slice(),look:{...look}};$("ttxt").textContent=text;$("undo").hidden=false;$("toast").hidden=false;clearTimeout(timer);timer=setTimeout(closeUndo,10000)}
function newRun(){const r=runOf();remember(r?"New test. The last one is in your history.":"Answers cleared.");if(r){past.unshift(r);past=past.slice(0,MOSTRUNS)}const n=S.n+(S.q.length?1:0);Object.assign(S,blank(),{patch:false,edit:false,from:"start",d:0,n});save()}
function wipeAll(){remember("Everything deleted.");past=[];look=okLook();applyLook();Object.assign(S,blank(),{patch:false,edit:false,from:"start",d:0});save()}
function backup(){const u=URL.createObjectURL(new Blob([JSON.stringify({unmask:1,s:data(),past,look})],{type:"application/json"})),a=el("a","");a.href=u;a.download="unmask-backup.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1e4);$("bmsg").textContent="Look in your downloads. If nothing was saved, open Unmask in Safari or Chrome and try again."}
async function restore(f){let b=null;try{b=JSON.parse(await f.text())}catch(e){}const s=b&&b.unmask===1&&b.s,old={s:data(),past:past.slice(),look:{...look}};
 let ok=false;if(s){swap(blank());ok=load(s)===true;if(!ok)swap(old.s)}if(!ok){$("ttxt").textContent="That file is not an Unmask backup.";$("undo").hidden=true;$("toast").hidden=false;clearTimeout(timer);timer=setTimeout(closeUndo,5000);return}
 past=okPast(b.past);countSeen();look=okLook(b.look);applyLook();save();draw.choices();lift();remember("Backup opened.");gone=old}
const draw={
reveal,card(){choice("cthemes",Object.keys(THEMES2),"t",true);choice("cborders",BORDERS,"b");choice("cshapes",Object.keys(SHAPES),"s");$("csend").hidden=true;
 drawCard().then(()=>{try{$("csend").hidden=!(cardBlob&&navigator.canShare&&navigator.canShare({files:[fileOf()]}))}catch(e){}$("csave").className=$("csend").hidden?"go":""})},
start(){const h=hole(),done=any()&&h<0,d=S.deep&&h>=0&&Q[h].t>11;$("start").textContent=!any()?"Begin":done?"See my result":d?"Continue Go deeper":S.patch?"Answer the new questions":`Continue from question ${count()+1}`;$("seefull").hidden=!d&&!(S.patch&&!done&&enough());$("seefull").textContent=d?"See my results without it":"See my result without them";$("fresh").hidden=!any();$("patched").hidden=!S.patch||done;$("startfull").hidden=S.full||!done;$("quickres").hidden=!S.full||done||S.a.slice(0,N).includes(0)},
tour(){const sl=[...document.querySelectorAll("#v-tour .sl")];$("tbar").replaceChildren(...sl.map((x,k)=>el("i","",null,k<=T?"on":"")));sl.forEach((x,k)=>{x.hidden=k!==T;x.classList.toggle("go1",k===T)});
 if(!$("tex").children.length){$("tex").append(duo(["Keeper","Shapeshifter"],"Mask"),duo(["Pathfinder","Beacon"],"Soul"));$("tnar").append(...ALLF.map((f,k)=>{const i=el("img","",null,k===4||k===5?"in":"out");i.alt="";i.onerror=()=>i.remove();i.src=src(f[0]);i.style.setProperty("--d",[2,5,0,3,0,0,4,1][k]);return i}));$("tfour").append(...ALLF.map((f,k)=>{const p=pic([f[0]],f[0]);p.style.setProperty("--d",k);return p}))}
 $("tnext").textContent=T===TN-1?any()?"Back to my test":"Begin":"Next";$("tskip").textContent=T?"Previous":"Skip"},
intro(){},choose(){},
chapter(){const c=chapters(S.i).get(S.i),fits=c===2?fit(masks()):c===3||c===5?fit(souls()):null,k=fits?fits.list.length:0;$("chn").textContent=c===4?"Optional":c===5?"Extra round":`Chapter ${c+1} of 4`;$("cht").textContent=CH[c][0];$("chp").textContent=CH[c][1];
 $("fits").hidden=!fits;if(fits){$("fdots").replaceChildren(...ALLF.map((_,i)=>el("i","",null,i<k?"on":"")));$("fnum").textContent=`${k===8?"All 8 faces still fit":`${k} of 8 faces still fit`} what you ${c===2?"say about yourself":"choose"}.`}
 $("chd").textContent=c===4?"About 40 questions, 6 to 8 minutes. You can stop at any time and go back to your results.":c===5?"You can also skip this and see all of them now.":c?`${count()} questions done, about ${near(togo())} to go. This is a good place to rest. `+(keep?"Your answers are kept on this device, so you can close the page and come back.":"Keeping answers is off, so they are lost if you close the page."):"";$("chd").hidden=!c;$("chskip").hidden=c!==5;$("chgo").textContent=c===5?"Narrow it down":"Start this chapter";
 $("dots").replaceChildren(...CH.slice(0,4).map((x,k)=>el("i","",null,k<c?"done":k===c?"now":"")))},
quiz(){if(S.full&&S.i>=N&&!S.q.includes(S.i))S.q.push(S.i);const q=Q[S.i],o=q.opt,L=list(),m=chapters(),c=m.get(S.i),at=L.filter(i=>m.get(i)===c).indexOf(S.i)+1,go=togo(),p=L.indexOf(S.i);
 // chapter 3 has a known length. The others follow the answers, so their length is an estimate
 const had=L.filter(i=>m.get(i)===c&&S.a[i]).length,rest=c===0?[0,1,2,3,4].reduce((n,t)=>{const u=part(t);return n+(u.done?0:u.k<5?7.1-u.k:AFTER[u.k])},0):c===1?T12.reduce((n,t)=>n+Math.max(0,3-told(t).k),0)+(T12.some(t=>told(t).k<3)?18:36*[0,1,2].reduce((n,x)=>n+(wantMask(x)?1-masks()[x].sure:0),0)):0;
 $("count").textContent=!S.full?`Question ${S.i+1} of ${N}`:c===2?`Chapter 3 of 4: ${at} of 48`:c<2?`Chapter ${c+1} of 4: ${at} of about ${Math.max(at,near(had+rest))}`:`${CH[c][0]}: question ${at}, ${go>4?`about ${near(go)} left`:"almost done"}`;$("q").textContent=q.text;$("q").className=o?"long":"";$("hint").textContent=o?q.say?"Pick the closer one, and how much.":"Pick one, and how much it is you.":q.hint||"";$("hint").className=o?"soft tall":"soft";
 const now=S.a[S.i],mark=(b,on)=>{b.setAttribute("role","radio");b.setAttribute("aria-checked",on);return b};
 if(!o)$("opts").replaceChildren(...LABEL.map((l,k)=>{const b=mark(el("button",l),now===k+1);b.onclick=()=>pick(k+1);return b}));
 else{const cards=(q.flip?[1,0]:[0,1]).map(s=>{const d=el("div","",null,"op"+(sideIn(now)===s?" on":""));el("p",o[s],d);const h=el("div","",d,"how");["A bit","A lot"].forEach((l,k)=>{const v=codeOf(s,k),b=mark(el("button",l,h),now===v);b.setAttribute("aria-label",`${o[s]}: ${l.toLowerCase()}`);b.onclick=()=>pick(v)});return d}),sk=mark(el("button",q.say?SAME:SKIP,null,"skip"),now===3);sk.onclick=()=>pick(3);$("opts").replaceChildren(...cards,sk)}
 $("tip").textContent={w:"What you would really do, not what you should do.",d:"Think of the last real time.",c:"Go with the pull, not with the sensible answer.",p:"Both can be a little true."}[q.type]||"Answer as you generally are now, not as you wish to be.";
 $("back").hidden=S.edit||p<1;$("next").textContent=S.edit?"Done":S.a[S.i]&&p===L.length-1&&hole()<0?"See my result":"Next";$("next").style.visibility=S.a[S.i]?"":"hidden"},
result(){const same=sameAll(),cl=clash();$("same").hidden=!same&&cl.length<4;$("sametxt").textContent=same?"You gave nearly the same answer to almost every statement, including opposite ones, so the scores below do not say much.":"Many of your answers disagree with each other. Check them before trusting these scores.";
 drawTraits();$("slotq").append($("traits"),$("mixbox"));$("mixbox").hidden=same;pairBox()},
full(){const J=TS().map((_,t)=>judge(t)),of=k=>J.filter(j=>j.kind===k),g=of("gap"),w=of("depends"),h=of("holds"),u=of("unsaid"),o=of("open"),l=of("lean");
 const L=list(),picks=L.filter(i=>Q[i].opt&&!Q[i].say&&S.a[i]),pos=picks.map(i=>{const s=sideIn(S.a[i]);return s<0?3:1+(Q[i].flip?1-s:s)}),told=L.filter(i=>i>=N&&Q[i].say&&!Q[i].opt).map(i=>S.a[i]),skips=pos.filter(x=>x===3).length,skipped=skips*3>=picks.length,
  careless=sameAll()||most(told,[1,2,3,4,5])>=.91*told.length||most(pos,[1,2])>=.83*picks.length;
 $("fwarn").hidden=!careless&&clash().length<4&&!skipped;$("fwarntxt").textContent=careless?"You gave nearly the same answer over and over, or kept tapping the same button, so this report does not say much.":skipped?`You chose "${SKIP}" ${skips} times, so many themes could not be settled.`:"Many of your answers in chapter 1 disagree with each other. Read this report with care.";
 // what stood out: slips first, then new things, then who they choose, then what holds
 const say3=j=>{const T=THEMES[j.t],n=` (${j.n[j.kind==="lean"?j.tip:j.won]} of ${j.all})`;return j.kind==="gap"?`You said ${T.said[j.lean]}. You chose ${T.chose[j.won]}${n}.`:j.kind==="depends"?AREA.map((a,r)=>`${a} you chose ${partText(j,r)[1]}.`).join(" "):j.kind==="holds"?`You said ${T.said[j.lean]}, and your choices agree${n}.`:j.kind==="unsaid"?`You did not claim it, but you chose ${T.chose[j.won]}${n}.`:`You leaned toward ${T.ends[j.tip].toLowerCase()}${n}. Not sure.`};
 const pickd=[...g].sort((a,b)=>b.all-a.all).concat(w,u,h.filter(j=>j.t>7&&j.t<12),h.filter(j=>j.t<8||j.t>11),l).slice(0,3);
 $("top3").replaceChildren(...pickd.map(j=>{const li=el("li","");li.append(el("b",THEMES[j.t].name+". "),say3(j));return li}));if(!pickd.length)el("li","Nothing stood out clearly. Your answers went both ways in every theme.",$("top3"));
 [["gaps",g],["depends",w],["unsaid",u],["holds",h],["leans",l],["open",o]].forEach(([k,x])=>$(k+"n").textContent=`(${x.length})`);
 $("fsum").textContent=`We looked at ${J.length} themes. In ${g.length} of them, what you said and what you chose came apart. In ${h.length}, your story held.`+(w.length?` In ${w.length}, it depended on the part of life.`:"")+(u.length?` In ${u.length}, your choices showed something you had not claimed.`:"")+(l.length?` In ${l.length}, you leaned one way, but not clearly.`:"")+(o.length?` ${o.length} ${o.length===1?"is":"are"} not settled.`:"");$("fmost").hidden=o.length+l.length<J.length*.75||!$("fwarn").hidden;
 drawFace(J);
 $("map").replaceChildren(...J.map(j=>{const T=THEMES[j.t],r=el("div","",null,"mrow"),tot=j.n[0]+j.n[1];el("b",T.name,r);const tr=el("div","",r,"mtrack"),L=4+(2-j.at)/4*92,R=tot?4+j.n[1]/tot*92:null;
  if(j.kind==="gap"){const ln=el("u","",tr);ln.style.left=Math.min(L,R)+"%";ln.style.width=Math.abs(L-R)+"%"}
  el("i","",tr,"sd").style.left=L+"%";if(R!==null)el("i","",tr,"ch").style.left=R+"%";tr.setAttribute("role","img");tr.setAttribute("aria-label",`From ${T.ends[0]} to ${T.ends[1]}. Your statements averaged ${(3+j.at).toFixed(1)} of 5 toward ${T.ends[0]}. Your choices: ${j.n[0]} for ${T.ends[0]}, ${j.n[1]} for ${T.ends[1]}.`);
  const e=el("div","",r,"ends");el("small",T.ends[0],e);el("small",T.ends[1],e);return r}));
 const fill=(id,list)=>{$(id+"box").hidden=!list.length;$(id).replaceChildren(...list.map(j=>card(j)))};fill("gaps",g);fill("depends",w);fill("unsaid",u);fill("holds",h);fill("leans",l);$("nogap").hidden=!!g.length;
 const pull=J.filter(j=>j.t>7&&j.t<12&&(j.won>=0||j.dep>=0));$("more4").hidden=S.deep;$("deepbox").hidden=!S.deep;$("deep4").replaceChildren(...J.slice(12).map(j=>{const li=el("li","");li.append(el("b",THEMES[j.t].name+". "),j.kind==="open"?`Your choices went both ways (${j.n[0]} and ${j.n[1]}). Not settled.`:say3(j));return li}));$("pullnone").hidden=!!pull.length;$("pullsome").hidden=!pull.length;$("pulls").replaceChildren(...pull.map(j=>{const li=el("li","");if(j.dep>=0){li.append(AREA.map((a,r)=>`${a}: ${THEMES[j.t].chose[partText(j,r)[0]]}`).join(". ")+".");return li}li.append(el("b",THEMES[j.t].chose[j.won].replace(/^t/,"T")),` (${j.n[j.won]} of ${j.all})`);if(j.kind==="gap")li.append(`, though you said ${THEMES[j.t].said[j.lean]}`);return li}));
 $("openbox").hidden=!o.length;$("open").replaceChildren(...o.map(j=>{const b=el("div","",null,"trait");el("h3",THEMES[j.t].name,b);el("p",tallyText(THEMES[j.t],j.n)+(j.skip?`, neither ${j.skip}`:"")+".",b);proof(j,b);return b}));
 drawTraits();$("slotf").append($("traits"),$("mixbox"));$("mixbox").hidden=false;pairBox()},
review(){$("list").replaceChildren();const m=chapters();let c=-1;for(const i of list().filter(i=>S.a[i]).sort((a,b)=>m.get(a)-m.get(b))){if(S.full&&m.get(i)!==c){c=m.get(i);el("h3",CH[c][0],$("list"))}const b=el("button","",$("list"));el("span",say(i),b);el("b",answer(i),b);b.onclick=()=>{S.i=i;S.edit=true;show("quiz")}}},
choices:drawMe,
faces:drawFaces,
about(){if($("facelist").children.length)return;$("facelist").append(...ALLF.map(f=>{const d=el("details","",null,"fold"),h=el("summary","",d),i=el("img","",h);i.alt="";i.onerror=()=>i.remove();i.src=src(f[0]);el("span","The "+f[0],h);const t=el("div","",d);faceText(f,t);return d}))}};
// A picture for a result. To change one, replace its file in the img folder.
let T=0;const TN=8; // the tutorial: which slide, and how many
function pic(names,title,note){const f=el("figure","",null,"pic"),d=el("div","",f);d.style.setProperty("--c",names.length>4?4:names.length>1?2:1);names.forEach(n=>{const i=el("img","",d);i.alt=n;i.onerror=()=>i.remove();i.src=src(n)});const c=el("figcaption","",f);el("b",title,c);if(note)el("small",note,c);return f}

const near=n=>Math.max(5,Math.round(n/5)*5),ready=()=>!!visit||hole()<0,done=()=>S.full?"full":"result",side=["about","choices","review","faces"];
function show(v,focus=true){if(visit&&!["full","result","card","faces","about","reveal"].includes(v))closeOld();stopReveal();if(v==="card"&&!ready())v=done();if((v==="result"||v==="full")){v=done();if(!ready()){v="quiz";S.i=hole();S.edit=false}else if(!(S.r&bit()))v="reveal"}
 S.view=v;document.querySelectorAll("main>section").forEach(s=>s.hidden=s.id!=="v-"+v);$("up").hidden=v==="start";$("mebtn").hidden=v==="choices";$("ffoot").hidden=v==="quiz"||v==="chapter";$("inst").hidden=!HOME||alone;$("insthelp").hidden=true;draw[v]();
 lift();
 if(focus){scrollTo(0,0);const h=[...$("v-"+v).querySelectorAll("h1,h2")].find(x=>x.offsetParent);h&&h.focus({preventScroll:true})}guard()}
// The page's own Back, and the phone's: each goes one page up inside Unmask.
const HOME=/\/en\/(index\.html)?$/.test(location.pathname);
function up(){if(S.view==="start")return;if(visit&&(S.view==="full"||S.view==="result"))return show("choices");if(S.view==="tour"&&T>0){T--;return show("tour")}if(lock){clearTimeout(lock);lock=0}if(S.edit){S.edit=false;return show("review")}
 if(S.view==="reveal")return leaveReveal();if(S.view==="faces"&&viaAbout){viaAbout=false;return show("about")}const v=S.view;show(v==="review"||v==="card"?done():side.includes(v)?S.from:v==="choose"&&!any()?"intro":"start")}
let held=false;function guard(){if(S.view!=="start"&&!held)try{history.pushState({unmask:1},"");held=true}catch(e){}}
addEventListener("popstate",()=>{held=false;if(S.view!=="start")up()});
function go(){S.edit=false;const m=chapters(S.i),c=m.get(S.i);show(S.full&&![...m].some(([i,k])=>k===c&&S.a[i])?"chapter":"quiz")} // a page before every new chapter
// walk: the question already had an answer, so the person is leafing through. Otherwise the next open question comes.
function forward(walk){if(S.edit){S.edit=false;return show("review")}const L=list(),p=L.indexOf(S.i),h=walk&&p>=0&&p<L.length-1?L[p+1]:hole();if(h>=0){S.i=h;into(h);save();return go()}
 const d=S.deep&&Q[S.i].t>11;S.patch=false;save();show(done());if(d&&S.view==="full"){$("deepbox").scrollIntoView();$("deepbox").firstChild.focus({preventScroll:true})}}
function pick(k){if(lock)return;closeUndo();const walk=!!S.a[S.i];if(S.a[S.i]!==k){const q=Q[S.i];if(q.t!==undefined)delete S.g[q.t];for(const [a,b] of PAIRS)if(a===S.i||b===S.i)delete S.p[a]}put(S.i,k);save();draw.quiz();lift();if(!S.edit){lock=setTimeout(()=>{lock=0;if(S.view==="quiz"&&!S.edit)forward(walk)},260)}}
function closeUndo(){clearTimeout(timer);gone=null;$("toast").hidden=true}
let viaAbout=false; // the faces page opened from About goes back to About
function go2(g){if(lock){clearTimeout(lock);lock=0}viaAbout=g==="faces"&&S.view==="about";if(S.edit){S.edit=false;S.from="review"}else if(!side.includes(S.view)&&g!=="tour")S.from=S.view;show(g)}
function on(){const h=hole();if(h>=0){S.i=h;into(h)}save();h<0?show("full"):go()}
function deeper(){S.full=true;on()}
$("start").onclick=()=>{if(!any())return show("intro");const h=hole();if(h<0)return show(done());S.i=h;into(h);go()};
$("startfull").onclick=$("deeper").onclick=$("pfull").onclick=deeper;
$("godeep").onclick=()=>{S.deep=true;on()};
$("seefull").onclick=()=>{if(S.patch)S.x=2;else S.deep=false;S.patch=false;save();show("full")};
$("ready").onclick=()=>show("choose");
$("pquick").onclick=()=>{S.full=false;S.i=0;show("quiz")};
$("chgo").onclick=()=>show("quiz");$("chskip").onclick=()=>{S.x=1;S.q=S.q.filter(i=>S.a[i]);save();S.deep&&hole()>=0?on():show("full")};
$("fskip").onclick=()=>{S.x=0;S.e=-1;on()};
$("fresh").onclick=()=>{newRun();show("start")};
$("again2").onclick=()=>{newRun();show("start")};
$("back").onclick=()=>{const L=list(),p=L.indexOf(S.i);if(lock||p<1)return;S.i=L[p-1];save();show("quiz")};
$("next").onclick=()=>{if(!lock)forward(true)};
// Putting Unmask on the home screen: Android can ask by itself, iPhones need the steps.
const alone=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;let ask=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ask=e});
$("inst").onclick=()=>{if(ask){ask.prompt();ask=null}else{const h=$("insthelp");h.hidden=!h.hidden;if(!h.hidden)h.scrollIntoView({block:"nearest"})}};
$("up").onclick=up;
$("quickres").onclick=()=>{S.full=false;show("result")};$("rskip").onclick=$("rgo").onclick=leaveReveal;
document.querySelectorAll(".again").forEach(b=>b.onclick=()=>show("reveal"));
$("cname").oninput=()=>drawCard();
$("csave").onclick=()=>{if(!cardBlob)return;const a=el("a","");a.href=URL.createObjectURL(cardBlob);a.download="unmask-result.png";document.body.append(a);a.click();a.remove();$("ctip").textContent="Look in your downloads. If nothing was saved, press and hold the picture."};
$("csend").onclick=()=>{navigator.share({files:[fileOf()],title:"Unmask"}).catch(()=>{})};
$("tnext").onclick=()=>{if(T<TN-1){T++;show("tour")}else show(any()?"start":"intro")};
$("tskip").onclick=()=>{if(T){T--;show("tour")}else show(any()?"start":"intro")};
$("keep").onclick=()=>{keep=!keep;save();draw.choices()};
$("lmove").onclick=()=>{look.still=!look.still;applyLook();saveMe();$("lmove").setAttribute("aria-checked",!look.still)};
$("bsave").onclick=backup;$("bopen").onclick=()=>$("bfile").click();$("bfile").onchange=e=>{const f=e.target.files[0];if(f)restore(f);e.target.value=""};
$("delno").onclick=()=>{$("sure").hidden=true;$("del").focus()};
$("del").onclick=()=>{$("sure").hidden=!$("sure").hidden;if(!$("sure").hidden){$("sure").scrollIntoView({block:"nearest"});$("delno").focus({preventScroll:true})}};
$("delyes").onclick=()=>{wipeAll();draw.choices();lift();scrollTo(0,0)};
$("undo").onclick=()=>{if(gone){const v=S.view;swap(gone.s);S.view=v;past=gone.past;look=gone.look;applyLook();save()}closeUndo();show(S.view)};
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(!b)return;const g=b.dataset.go;if(g==="back")return up();if(g===S.view)return;if(g==="tour")T=0;go2(g)});
document.addEventListener("keydown",e=>{if(S.view==="quiz"&&/^[1-5]$/.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const b=$("opts").querySelectorAll("button")[e.key-1];b&&b.click()}});
try{look=okLook(JSON.parse(localStorage.getItem(LOOK)||"null"));applyLook()}catch(e){}
try{keep=localStorage.getItem(KEY+"-keep")!=="no";if(keep)past=okPast(JSON.parse(localStorage.getItem(PAST)||"null"));countSeen();if(keep)load(JSON.parse(localStorage.getItem(KEY)||"null"))}catch(e){}
show({"#about":"about","#faces":"faces","#tour":"tour","#me":"choices"}[location.hash]||"start",false);
}
