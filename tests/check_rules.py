# The page's rules against rules.py, a separate copy: the same next question at every step, and the same results, for many SIMULATED people.
# python tests/check_rules.py [how many people] [first number]
import json,subprocess,sys,tempfile,pathlib
from rules import *
here=pathlib.Path(__file__).resolve().parent;many=int(sys.argv[1]) if len(sys.argv)>1 else 100;first=int(sys.argv[2]) if len(sys.argv)>2 else 0
out=tempfile.mktemp('.json');print(subprocess.run(['node',str(here/'walk.js'),str(first),str(first+many),out],capture_output=True,text=True,check=True).stdout.strip())
T=Test(str(here.parent/'en'/'index.html'));R=json.load(open(out));n=bad=0;worst=0
for k,r in enumerate(R):
    p=Person(T,r['runs'],dict(map(tuple,r['seen'])),r['deep'])
    for i,v in r['steps']:
        if i<0:continue
        j=p.next();n+=1
        if j!=i:
            bad+=1
            if bad<6:print('person',k,'after',len(p.a),'answers: the page asks',i,T.Q[i],'and the rules say',j,T.Q[j] if j is not None else None)
            break
        p.put(i,v)
    else:
        if p.next() is not None:bad+=1;print('person',k,'the page stops, the rules ask',p.next())
        res=dict(kinds=[p.kind(x) for x in range(16 if r['deep'] else 12)],v=[p.verdict(x) for x in range(12)],M=p.faces(p.masks())[0],O=p.faces(p.souls())[0])
        for key in res:
            if res[key]!=r[key]:bad+=1;print('person',k,key,r[key],res[key])
        for a,b in zip([l['p'] for l in p.masks()+p.souls()],r['p']):worst=max(worst,abs(a-b))
print(len(R),'people,',n,'next questions compared,',bad,'differences; largest difference in the odds',worst)
