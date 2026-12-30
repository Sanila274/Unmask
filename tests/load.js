// Takes the questions and the rules straight out of the page, without a browser. node: const E=require("./load.js")("../en/index.html")
const fs=require("fs"),path=require("path");
const names="Q,N,ALL,CI,SI,XC,XS,XP,THEMES,LINES,FACES,PAIRS,ITEMS,LABEL,blank,hole,wanted,usual,extra,inExtra,into,put,togo,judge,verdict,tally,odds,told,leanOf,check,soul,mask,souls,masks,fit,style,sideIn,much,T12,T4".split(",");
module.exports=(page=path.join(__dirname,"../en/index.html"))=>{const h=fs.readFileSync(page,"utf8"),s=h.slice(h.lastIndexOf("<script>")+8,h.lastIndexOf("</script>")),src=s.slice(s.indexOf("{")+1,s.indexOf("const CH=["));
 const E=new Function("document",src+`\nreturn {get S(){return S},set S(v){S=v},${/let seen=/.test(src)?"get seen(){return seen},set seen(v){seen=v},":""}${names.map(n=>`${n}:typeof ${n}==="undefined"?undefined:${n}`).join(",")}}`)({getElementById(){return null}});
 E.version=E.XP?3:2;if(!E.put)E.put=(i,v)=>{E.S.a[i]=v};return E};
