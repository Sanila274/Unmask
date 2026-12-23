"""Tests Unmask's scoring and its gap rule.

Real data: Open Psychometrics Big Five answers (IPIP 50 items), adults only, as
published in the CRAN package "frequency" 0.4.1. The data file is not in this repo.
Anything simulated is labelled SIMULATED.

Run: python validate.py path/to/big5.rda
"""
import sys, re, json, itertools, pathlib
import numpy as np, pyreadr
from scipy.stats import norm
rng = np.random.default_rng(20261223)
html = (pathlib.Path(__file__).parent.parent/'en/index.html').read_text()
items = json.loads(re.search(r'const ITEMS=(\[.*?\]);', html, re.S).group(1))
sign = np.array([-1 if s[0]=='-' else 1 for s in items])
T = ['Extraversion','Agreeableness','Conscientiousness','Emotional steadiness','Imagination and ideas']
d = list(pyreadr.read_r(sys.argv[1]).values())[0]
print('1. DATA (real)'); print('  rows', len(d))
d = d[(d.age>=18)&(d.age<=100)]; print('  after dropping impossible ages', len(d))
X = d[[f'{c}{k}' for k in range(1,11) for c in 'EACNO']].to_numpy(int)   # same order as the app
X = X[(X>0).all(1)]; print('  after dropping unanswered items', len(X))
top = np.stack([(X==k).sum(1) for k in range(1,6)]).max(0)
print('  same answer to 45+ of 50 (our "not enough evidence" rule):', (top>=45).sum(), f'= {100*(top>=45).mean():.2f}%')
X = X[top<45]; n=len(X); print('  people used', n)
K = np.where(sign>0, X, 6-X)
S = np.stack([K[:,t::5].mean(1) for t in range(5)],1)

print('\n2. IS EVERY ITEM SCORED THE RIGHT WAY ROUND?')
bad=0; low=9
for t in range(5):
    B=K[:,t::5]
    for j in range(10):
        r=np.corrcoef(B[:,j], np.delete(B,j,1).sum(1))[0,1]; low=min(low,r); bad+= r<=0
        if r<.3: print(f'  weak: {T[t]}: {items[t+5*j]!r} r={r:.2f}')
print(f'  items pointing the wrong way: {bad} of 50; weakest link r={low:.2f}')

print('\n3. RELIABILITY AND SPREAD')
def alpha(B): k=B.shape[1]; return k/(k-1)*(1-B.var(0,ddof=1).sum()/B.sum(1).var(ddof=1))
for t in range(5):
    s=S[:,t]; print(f'  {T[t]:24} alpha={alpha(K[:,t::5]):.2f} mean={s.mean():.2f} sd={s.std(ddof=1):.2f} | old cut-offs: low {100*(s<2.5).mean():.0f}% middle {100*((s>=2.5)&(s<=3.5)).mean():.0f}% high {100*(s>3.5).mean():.0f}%')

print('\n4. DO THE QUESTIONS FORM FIVE TRAITS? (principal components, varimax)')
R=np.corrcoef(K.T); w,v=np.linalg.eigh(R); L=v[:,-5:]*np.sqrt(w[-5:]); Q=np.eye(5)
for _ in range(500):
    Z=L@Q; u,_,vt=np.linalg.svd(L.T@(Z**3-Z*(Z**2).sum(0)/50)); Q=u@vt
A=np.abs(L@Q); own=np.stack([A[t::5].mean(0) for t in range(5)]); perm=max(itertools.permutations(range(5)),key=lambda p:sum(own[i,p[i]] for i in range(5)))
hit=[A[i].argmax()==perm[i%5] for i in range(50)]
print(f'  {sum(hit)} of 50 items load most on their own trait; misses:', [items[i] for i in range(50) if not hit[i]])

print('\n5. FALSE GAPS (real answers). Each trait is split in two halves that measure the')
print('   same thing, so every "gap" found here is a false alarm.')
halves=[]
for t in range(5):
    B=K[:,t::5]; pos=[j for j in range(10) if sign[t+5*j]>0]; neg=[j for j in range(10) if sign[t+5*j]<0]
    o=pos+neg; h1=o[0::2]; h2=o[1::2]; halves.append((B[:,h1],B[:,h2]))
z=lambda x:(x-x.mean())/x.std(ddof=1)
def noise(a,b): return np.sqrt(2-a-b)
D=np.stack([(z(a.mean(1))-z(b.mean(1)))/noise(alpha(a),alpha(b)) for a,b in halves],1)
def rates(c): h=np.abs(D)>c; return 100*h.mean(), 100*h.any(1).mean()
sid=lambda k,f=.05: norm.ppf(1-(1-(1-f)**(1/k))/2)
print('   first rule  (1.645): %.1f%% of comparisons, %.1f%% of people get at least one'%rates(1.645))
print('   stricter (%.2f, allows for 5 comparisons): %.1f%% of comparisons, %.1f%% of people'%((sid(5),)+rates(sid(5))))

print('\n6. FALSE GAPS IN THE FULL VERSION (SIMULATED, 12 traits, reliability 0.80)')
N=200000
def people(rho,shift=0,r=.8,k=12,N=N):
    a=rng.standard_normal((N,k)); b=rho*a+np.sqrt(1-rho**2)*rng.standard_normal((N,k))
    e=lambda:np.sqrt(1-r)*rng.standard_normal((N,k))
    x=np.sqrt(r)*a+e(); y=np.sqrt(r)*b+e(); y[:,0]+=shift; return x,y
nz=np.sqrt(2-1.6)
for rho,name in ((1,'say and choose agree perfectly'),(.6,'they normally agree only partly')):
    x,y=people(rho); g=np.abs(x-y)/nz
    for c,l in ((1.645,'first rule'),(sid(12),'stricter  ')): print(f'   {name:34} {l}: {100*(g>c).any(1).mean():.0f}% of people told they have a gap, {(g>c).sum(1).mean():.2f} each')
def new(x,y,rho,r=.8):
    b=rho*r; res=np.abs(y-b*x)/np.sqrt(1-b*b)        # how unusual y is, given x
    return (np.abs(x-y)/nz>1.96)&(res>sid(12))
print('   new rule: bigger than noise AND unusual compared with how people normally differ')
for rho in (1,.8,.6,.4):
    x,y=people(rho); h=new(x,y,rho); print(f'     true agreement {rho}: {100*h.any(1).mean():.1f}% of people get a gap by chance')
for sh in (1,1.5,2,2.5,3):
    x,y=people(.6,sh); h=new(x,y,.6); print(f'     a real hidden gap of {sh} SD is found {100*h[:,0].mean():.0f}% of the time')
print('\n7. BAD ANSWERS (SIMULATED)')
rand=rng.integers(1,6,(20000,50)); t=np.stack([(rand==k).sum(1) for k in range(1,6)]).max(0)
print(f'   random clicking caught by the same-answer rule: {100*(t>=45).mean():.0f}%')

print('\n8. MIXED PAIRS IN THE APP (statements that pull against each other)')
pairs=json.loads(re.search(r'const PAIRS=(\[.*?\]);',html).group(1))
def mixed(X): return np.stack([((X[:,a]>3)&(X[:,b]>3))|(bool(d)&(X[:,a]<3)&(X[:,b]<3)) for a,b,d in pairs],1).sum(1)
for l,x in (('real people',X),('random clicking (SIMULATED)',rand)): c=mixed(x); print(f'   {l}: at least one {100*(c>0).mean():.0f}%, four or more {100*(c>3).mean():.1f}%')
