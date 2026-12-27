# Replay on REAL answers: adults from the public Big Five data, 5 traits x 10 statements. No simulated people here.
# Do stopping early and the double-check on statements work on real people? python tests/real_answers.py path/to/big5.rda
import numpy as np, pyreadr, re, json, sys, pathlib
h=(pathlib.Path(__file__).resolve().parent.parent/'en'/'index.html').read_text();items=json.loads(re.search(r'const ITEMS=(\[.*?\]);',h,re.S).group(1));sg=np.array([-1 if s[0]=='-' else 1 for s in items])
d=list(pyreadr.read_r(sys.argv[1]).values())[0];d=d[(d.age>=18)&(d.age<=100)]
X=d[[f'{c}{k}' for k in range(1,11) for c in 'EACNO']].to_numpy(int);X=X[(X>0).all(1)];top=np.stack([(X==k).sum(1) for k in range(1,6)]).max(0);X=X[top<45]
K=np.where(sg>0,X,6-X);n=len(K);D=np.stack([K[:,t::5] for t in range(5)],1).reshape(-1,10) # person-trait x 10
rng=np.random.default_rng(1);print('real people',n,'person-trait sets',len(D))
# every person-trait gets its own random order; the last 3 are held out and never used to decide
ordr=np.argsort(rng.random(D.shape),1);E=np.take_along_axis(D,ordr,1);use,held=E[:,:7],E[:,7:]
ab=np.where(use>3,1,np.where(use<3,-1,0));hs=np.sign(held.mean(1)-3)
def adaptive(first,step,mx):
    a=np.zeros(len(D),int);b=a.copy();q=a.copy();dec=a.copy();on=np.ones(len(D),bool)
    for j in range(mx):
        v=ab[:,j]*on;a+=v>0;b+=v<0;q+=on
        A=(a>b)&(a+b>=first+step*b)&on;B=(b>a)&(a+b>=first+step*a)&on;dec[A]=1;dec[B]=-1;on&=~(A|B)
        lo=np.minimum(a,b);on&=~((first+step*lo)>mx) # nothing can be settled any more
    return dec,q
def fixed(k,need):
    a=(ab[:,:k]>0).sum(1);b=(ab[:,:k]<0).sum(1);return np.where(a>=need,1,np.where(b>=need,-1,0)),np.full(len(D),k)
def rep(nm,r):
    dec,q=r;c=dec!=0;ok=c&(hs!=0);print(f'  {nm:36s} questions {q.mean():.2f}   settled {100*c.mean():5.1f}%   held-out answers agree {100*(dec[ok]==hs[ok]).mean():.2f}%   clearly disagree {100*(((held.mean(1)-3)*dec<=-1)&c).sum()/c.sum():.2f}%')
print('\n1. Stopping early, checked against 3 answers that were never used')
rep('fixed 4, all 4 agree',fixed(4,4));rep('fixed 5, all 5 agree',fixed(5,5));rep('fixed 5, 4 agree',fixed(5,4));rep('fixed 6, 5 agree',fixed(6,5));rep('fixed 7, 6 agree',fixed(7,6))
rep('adaptive 4 of 4, 6 of 7',adaptive(4,3,7));rep('adaptive 5 of 5, 6 of 7',adaptive(5,2,7));rep('adaptive 3 of 3, 5 of 6',adaptive(3,3,7))
print('\n2. Statements rated 1-5: three, and two more only when unclear (checked against 5 others)')
st,ho=E[:,:5],E[:,5:].mean(1)-3;s3=st[:,:3].sum(1);s5=st.sum(1);L3=np.where(s3>=11,1,np.where(s3<=7,-1,0))
def r2(nm,L,q):
    c=L!=0;ok=c&(ho!=0);print(f'  {nm:42s} statements {np.mean(q):.2f}   leans {100*c.mean():.1f}%   others agree {100*(np.sign(ho)[ok]==L[ok]).mean():.2f}%')
r2('three only (today)',L3,3)
for hi,lo in((18,12),(19,11)):
    L5=np.where(s5>=hi,1,np.where(s5<=lo,-1,0));L=np.where(L3!=0,L3,L5);r2(f'three, two more if unclear ({hi}+/{lo}-)',L,np.where(L3!=0,3,5));r2(f'always five ({hi}+/{lo}-)',L5,5)
o=np.argsort(rng.random(D.shape),1);E=np.take_along_axis(D,o,1);a,b,h=E[:,:3].sum(1),E[:,:6].sum(1),E[:,6:].mean(1)-3
L3=np.where(a>=11,1,np.where(a<=7,-1,0));L6=np.where(b>=22,1,np.where(b<=14,-1,0));first=L3!=0;keep=first&(L6==L3);hs=np.sign(h)
def rate(m):k=m&(hs!=0);return 100*(hs[k]==L3[k]).mean(),100*((h*L3)[m]<=-.5).mean()
print('\n3. The double-check: said clearly with 3 statements: %.1f%% of cases; 4 other answers agree %.2f%%, clearly say the opposite %.2f%%'%(100*first.mean(),*rate(first)))
print('still clear after 3 more: %.1f%% of those; 4 other answers agree %.2f%%, clearly say the opposite %.2f%%'%(100*keep.sum()/first.sum(),*rate(keep)))
print('dropped by the check: 4 other answers agree %.2f%%, clearly say the opposite %.2f%%'%rate(first&~keep))
# the situation the check is for: another set of answers already points the other way
c=E[:,6:].sum(1);opp=np.where(c>=14,1,np.where(c<=10,-1,0));s=first&(opp!=0)&(opp==-L3)
print('cases where 4 other answers point the other way: %d of %d; the check drops %.1f%% of them, and only %.1f%% of the ones that agree'%(s.sum(),first.sum(),100*(s&~keep).sum()/s.sum(),100*((first&(opp==L3))&~keep).sum()/(first&(opp==L3)).sum()))
# how spread out real people are: logit(p agree) = a*(theta) - b, marginal maximum likelihood per trait
from scipy.optimize import minimize
gx,gw=np.polynomial.hermite_e.hermegauss(31);gw=gw/gw.sum()
print('\n4. How strongly real people lean (used to make the simulated people realistic)')
for t in range(5):
    Y=K[:,t::5];A=(Y>3).astype(float);B=(Y<3).astype(float)
    def nll(p):
        b,a=p[:10],np.exp(p[10:]);z=gx[:,None]*a-b;lp=-np.logaddexp(0,-z);lq=-np.logaddexp(0,z);ll=A@lp.T+B@lq.T;m=ll.max(1,keepdims=True);return -(m[:,0]+np.log((np.exp(ll-m)*gw).sum(1))).mean()
    r=minimize(nll,np.zeros(20),method='L-BFGS-B',options=dict(maxiter=60));b,a=r.x[:10],np.exp(r.x[10:]);print(f'  trait {t}: spread of people (sd, logit) {a.mean():.2f}, range over statements {a.min():.2f}-{a.max():.2f}; how much statements pull everyone one way (sd) {b.std():.2f}, average pull {-b.mean():+.2f}; neutral answers {100*(Y==3).mean():.0f}%')
