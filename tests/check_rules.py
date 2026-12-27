# The app's rules against rules.py: the same next question and the same results, step by step, for many SIMULATED people.
# python tests/check_rules.py [how many]
import json,subprocess,sys,pathlib
from rules import *
js='''const X=require(process.argv[1]),{E,W,items,person,reply}=X,out=[];let n=0;for(const wn of Object.keys(W))for(let g=0;g<%d;g++){const I=items(W[wn]);for(let h=0;h<4;h++){const p=person(W[wn]);const run=n%%3,deep=n%%4===1,rnd=n%%5===4;n++;E.S={...E.blank(),n:run,full:true};const S=E.S,seq=[];for(;;){let i=E.hole();if(i<0&&deep&&!S.deep){S.deep=true;i=E.hole()}if(i<0)break;if(i>=E.BASE&&!S.q.includes(i))S.q.push(i);S.a[i]=i<50?1+(i*7+n)%%5:rnd?1+Math.floor(X.U()*(E.Q[i].opt?3:5)):reply(p,I,W[wn],i);seq.push([i,S.a[i]])}
out.push({run,deep,seq,left:E.togo(),v:E.THEMES.map((_,t)=>E.verdict(t)),k:E.THEMES.map((_,t)=>E.judge(t).kind),soul:[0,1,2].map(E.soul),mask:[0,1,2].map(E.mask)})}}console.log(JSON.stringify(out))'''%int(sys.argv[1] if len(sys.argv)>1 else 12)
R=json.loads(subprocess.run(['node','-e',js,str(pathlib.Path(__file__).resolve().parent/'simulate.js')],capture_output=True,text=True,check=True).stdout);bad=0;steps=0
for n,r in enumerate(R):
    s=Person(r['run'],False)
    for i,v in r['seq']:
        e=s.next()
        if e is None and r['deep']:s.deep=True;e=s.next()
        steps+=1
        if e!=i:bad+=1;print('person',n,'step',len(s.a),'app asks',i,Q[i]['text'],'| rules say',e,e is not None and Q[e]['text']);break
        s.put(i,v)
    else:
        if s.next() is not None:bad+=1;print('person',n,'app stopped, rules go on')
        K={'gap':'gaps','lean':'leans'}
        for t in range(16 if r['deep'] else 12):
            if (s.verdict(t) or '')!=r['v'][t] or s.kind(t)!=K.get(r['k'][t],r['k'][t]):bad+=1;print('person',n,'theme',t,s.verdict(t),r['v'][t],s.kind(t),r['k'][t])
        for x in range(3):
            for a,b in((s.soul(x),r['soul'][x]),(s.mask(x),r['mask'][x])):
                if (-1 if a['side'] is None else a['side'],a['level'],a['split'])!=(b['side'],b['level'],bool(b.get('split'))):bad+=1;print('person',n,'line',x,a,b)
print('people',len(R),'questions',steps,'differences',bad,'| retakes',sum(r['run']>0 for r in R),'with Go deeper',sum(r['deep'] for r in R))
