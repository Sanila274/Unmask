# Checks on REAL answers: 15,637 adults from the public Big Five data (see validate.py). No simulated people here.
# python tests/real_answers.py path/to/big5.rda
import numpy as np, pyreadr, re, json, sys, pathlib
h=(pathlib.Path(__file__).resolve().parent.parent/'en'/'index.html').read_text();items=json.loads(re.search(r'const ITEMS=(\[.*?\]);',h,re.S).group(1));sg=np.array([-1 if s[0]=='-' else 1 for s in items])
CUT={int(k):json.loads(v) for k,v in re.findall(r'(\d):(\[[^\]]*\])',re.search(r'const CUT=\{(.*?)\};',h).group(1))};FIRST=json.loads(re.search(r'FIRST=(\[\[.*?\]\]);',h).group(1))
d=list(pyreadr.read_r(sys.argv[1]).values())[0];d=d[(d.age>=18)&(d.age<=100)]
X=d[[f'{c}{k}' for k in range(1,11) for c in 'EACNO']].to_numpy(int);X=X[(X>0).all(1)];top=np.stack([(X==k).sum(1) for k in range(1,6)]).max(0);X=X[top<45]
K=np.where(sg>0,X,6-X);n=len(K);D=np.stack([K[:,t::5] for t in range(5)],1);print('real people',n);rng=np.random.default_rng(1)
print('\n1. The shorter chapter 1 of the Full version, with the limits in the page:',CUT)
E=np.stack([D[:,t][:,FIRST[t]] for t in range(5)],1);full=E.sum(2);cat=lambda m:np.where(m<2.5-1e-9,0,np.where(m>3.5+1e-9,2,1));asked=np.full((n,5),10)
for t in range(5):
    on=np.ones(n,bool)
    for k in range(5,10):
        s=E[:,t,:k].sum(1);a,b,c,e=CUT[k];stop=on&((s<=a)|(s>=b)|((s>=c)&(s<=e)));asked[stop,t]=k;on&=~stop
avg=np.stack([np.where(np.arange(10)[None]<asked[:,t:t+1],E[:,t],0).sum(1)/asked[:,t] for t in range(5)],1);q=asked.sum(1)
print(f'   questions {q.mean():.1f} of 50 on average, 9 in 10 people between {np.percentile(q,5):.0f} and {np.percentile(q,95):.0f}')
print(f'   same result as with all ten statements: {100*(cat(avg)==cat(full/10)).mean():.1f}% of {5*n} results; average difference of a score {abs(avg-full/10).mean():.2f} of 5')
print('   the short score follows the full one (correlation):',np.round([np.corrcoef(avg[:,t],full[:,t])[0,1] for t in range(5)],2))
print('\n2. Is "how strongly" worth asking? The same answers with five steps, and cut down to disagree / neutral / agree')
g=[];s=[];C=D-3
for rep in range(40):
    p=rng.permutation(10)
    for t in range(5):
        A,B=C[:,t][:,p[:5]],C[:,t][:,p[5:]];g.append(np.corrcoef(A.sum(1),B.sum(1))[0,1]);s.append(np.corrcoef(np.sign(A).sum(1),np.sign(B).sum(1))[0,1])
g,s=np.mean(g),np.mean(s);print(f'   two halves of five statements agree: with strength {g:.3f}, without {s:.3f}. One answer with strength is worth {(g/(1-g))/(s/(1-s)):.2f} without')
print('\n3. The double-check: three more statements before anything is called a slip')
E=D.reshape(-1,10);E=np.take_along_axis(E,np.argsort(rng.random(E.shape),1),1);a,b,h=E[:,:3].sum(1),E[:,:6].sum(1),E[:,6:].mean(1)-3;L3=np.where(a>=11,1,np.where(a<=7,-1,0));L6=np.where(b>=22,1,np.where(b<=14,-1,0));first=L3!=0;keep=first&(L6==L3)
c=E[:,6:].sum(1);opp=np.where(c>=14,1,np.where(c<=10,-1,0));s=first&(opp!=0)&(opp==-L3)
print(f'   when 4 other answers point the other way, the check drops {100*(s&~keep).sum()/s.sum():.0f}% of the claims, and only {100*((first&(opp==L3))&~keep).sum()/(first&(opp==L3)).sum():.0f}% of those that the other answers confirm')
