# A second, separate copy of the rules of Unmask version 3, written from the description in TESTS.md and not from the app's code.
# If this file and the app ever disagree, one of them is wrong. check_rules.py compares them.
import json, math, re, sys, subprocess
from functools import lru_cache

def read(page):
    """questions, themes, lines and faces out of the page"""
    h=open(page,encoding='utf8').read();s=h[h.rindex('<script>')+8:h.rindex('</script>')];s=s[s.index('{')+1:s.index('const KEY=')]
    out=subprocess.run(['node','-e','const s=require("fs").readFileSync(0,"utf8");console.log(JSON.stringify(new Function(s+";return {ITEMS,THEMES,LINES,FACES,PAIRS}")()))'],input=s,capture_output=True,text=True);return json.loads(out.stdout)

class Test:
    def __init__(s,page):
        d=read(page);s.items,s.themes,s.lines,s.faces=d['ITEMS'],d['THEMES'],d['LINES'],d['FACES'];s.build()
    def build(s):
        """every question gets a number that never changes"""
        s.Q=[dict(kind='five',part=i%5,rev=x.startswith('-')) for i,x in enumerate(s.items)]
        s.situations=[{} for _ in range(16)];s.statements=[{} for _ in range(16)];s.own={k:[{} for _ in range(3)] for k in('situation','statement','pair')}
        def statement(t,j):s.statements[t][j]=len(s.Q);s.Q.append(dict(kind='statement',theme=t,j=j,rev=s.themes[t]['say'][j].startswith('-')))
        def situation(t,j):s.situations[t][j]=len(s.Q);s.Q.append(dict(kind='situation',theme=t,j=j,out=j in s.themes[t]['pool'][1]))
        def own(kind,x,j):
            s.own[kind][x][j]=len(s.Q);q=dict(kind=kind,line=x,j=j)
            if kind=='statement':q['rev']=s.lines[x]['say'][j].startswith('-')
            s.Q.append(q)
        for k in range(36):t=k*5%12;statement(t,(k//12+t)%3)
        for k in range(40):t=k*3%8;situation(t,(k//8+t)%5)
        for k in range(24):t=k*5%8;situation(t,5+(k//8+t)%3)
        for k in range(32):t=k*3%4;situation(8+t,(k//4+2*t)%8)
        for j in range(3):own('statement',0,j);own('statement',1,j)
        for j in range(8):own('situation',0,j);own('situation',1,j)
        for j in range(3):own('statement',2,j)
        for j in range(8):own('situation',2,j)
        for k in range(12):t=12+k%4;statement(t,(k//4+t)%3)
        for k in range(32):t=k*3%4;situation(12+t,(k//4+2*t)%8)
        for t in range(16):
            for j in range(8,16):situation(t,j)
        for t in range(16):
            for j in range(3,6):statement(t,j)
        six=(0,1,2,3,4,11)
        for t in six:
            for j in range(16,24):situation(t,j)
        for t in six:
            for j in range(6,12):statement(t,j)
        for x in range(3):
            for j in range(8):own('pair',x,j)
        s.total=len(s.Q)

# ---- numbers of the model
CDF=lambda x:.5*math.erfc(-x/math.sqrt(2))
S=lambda x:1/(1+math.exp(-x))
PLACES=[-4+i/4 for i in range(33)]            # where a person can be on a theme: side B at -4, side A at 4
SHIFTS=[-1.5+i/4 for i in range(13)]          # home is that much higher and outside that much lower
normal=lambda x,sd:math.exp(-.5*(x/sd)**2)/sd
PLACE0=[.8*normal(v,1.4)+.2*normal(v,.3) for v in PLACES]
SHIFT0=[.75*normal(d,.3)+.25*normal(d,1.2) for d in SHIFTS]
Z=[1.96,1.645,1.44,1.282,1.15,1.036,.935,.842,.755,.674,.598,.524,.454,.385,.319,.253,.189,.126,.063]
CUT={5:(8,21,None),6:(11,25,(18,18)),7:(14,28,(20,22)),8:(17,31,(22,26)),9:(20,34,(24,30))}
FIRST=[[4,8,0,7,5,1,2,3,6,9],[1,0,2,3,6,4,5,7,8,9],[3,0,1,2,6,4,5,7,8,9],[1,3,2,0,9,4,5,6,7,8],[2,0,1,3,5,4,6,7,8,9]]
ORDER1=[FIRST[p][r]*5+p for r in range(10) for p in range(5)]

@lru_cache(None)
def logp(u,habit):
    """log odds of the six possible answers for someone at place u: plain A, plain B, A a bit, A a lot, B a bit, B a lot"""
    a=S(.86*u);bar=2.08*Z[habit-1];A=S(.86*u-bar);B=S(-.86*u-bar)
    return tuple(math.log(p+1e-9) for p in(a,1-a,a-A,A,1-a-B,B))
KIND={1:0,2:1,4:2,5:3,6:4,7:5}                # answer number -> place in logp
SIDE={1:0,4:0,5:0,2:1,6:1,7:1}

@lru_cache(300000)
def theme_odds(home,out,habit):
    """home, out: how often each of the six answers was given"""
    table=[]
    for v in PLACES:
        for d in SHIFTS:
            h,o=logp(v+d,habit),logp(v-d,habit);table.append(sum(n*x for n,x in zip(home,h) if n)+sum(n*x for n,x in zip(out,o) if n))
    top=max(table);like=[];tot=0;p=dict(A=0,B=0,AB=0,BA=0);k=0
    for v,w in zip(PLACES,PLACE0):
        m=0
        for d,z in zip(SHIFTS,SHIFT0):
            e=z*math.exp(table[k]-top);k+=1;m+=e;e*=w;tot+=e
            if v>.3 and v+d>0 and v-d>0:p['A']+=e
            if v<-.3 and v+d<0 and v-d<0:p['B']+=e
            if v+d>.3 and v-d<-.3:p['AB']+=e
            if v+d<-.3 and v-d>.3:p['BA']+=e
        like.append(m)
    return tuple(like),{k:x/tot for k,x in p.items()}

def settled(p):return 'A' if p['A']>=.9 else 'B' if p['B']>=.9 else 'AB' if p['AB']>=.65 else 'BA' if p['BA']>=.65 else ''

@lru_cache(300000)
def hopeful(home,out,habit,asked):
    """could five more answers one way (seven for "it depends") still settle it, within 16?"""
    for goal in('A','B','AB','BA'):
        c=[list(home),list(out)]
        for _ in range(min(7 if len(goal)>1 else 5,16-asked)):
            part=0 if sum(c[0])<=sum(c[1]) else 1;side=dict(A=0,B=1,AB=part,BA=1-part)[goal];c[part][side]+=1
        if settled(theme_odds(tuple(c[0]),tuple(c[1]),habit)[1])==goal:return True
    return False

@lru_cache(300000)
def line_odds(c1,c2,own,flip1,flip2,habit):
    """the average of two themes, seen from the line's side A"""
    L1,L2=theme_odds(*c1,habit)[0],theme_odds(*c2,habit)[0]
    if flip1:L1=L1[::-1]
    if flip2:L2=L2[::-1]
    mine=[math.exp(sum(n*x for n,x in zip(own,logp(-4+k/8,habit)) if n)) for k in range(65)]
    s=m=q=0
    for i,a in enumerate(PLACES):
        if L1[i]<1e-12:continue
        for j,b in enumerate(PLACES):
            w=math.exp(-(a*a-.6*a*b+b*b)/(2*1.4**2*(1-.3**2)))*L1[i]*L2[j]*mine[i+j];u=(a+b)/2;s+=w;m+=w*u;q+=w*u*u
    return m/s,q/s-(m/s)**2

GH=[(-3.750439717725742,.000548268855972),(-2.366759410734541,.030757123967586),(-1.154405394739968,.240123178605013),(0,.457142857142857),(1.154405394739968,.240123178605013),(2.366759410734541,.030757123967586),(3.750439717725742,.000548268855972)]
def score(ps):
    q=[max(p,1-p) for p in ps];return .35*q[0]*q[1]*q[2]+.65*q[0]*q[1]*q[2]/min(q)
def gain(lines,x,info,floor,steps):
    mu,v=lines[x]['mu'],lines[x]['v'];v2=1/(1/v+steps*info);ps=[l['p'] for l in lines];e=0
    for z,w in GH:
        p=list(ps);p[x]=CDF((mu+math.sqrt(v-v2)*z)/math.sqrt(v2+floor));e+=w*score(p)
    return (e-score(ps))/steps

class Person:
    """one person's answers, and everything that follows from them"""
    def __init__(s,test,runs=0,seen=None,deep=False,skip=0,answers=None,asked=None):
        s.T,s.runs,s.seen,s.deep,s.skip=test,runs,seen or {},deep,skip;s.a=dict(answers or {});s.q=list(asked or []);s.begin=-1;s.fresh()
    def fresh(s):s.c={}
    def put(s,i,v):
        if i>=50 and s.begin<0 and not s.need(list(range(12)),[0,1,2]) and any(e[1]==i for e in s.wanted()) and s.topic(i)!='' and not (s.T.Q[i].get('theme',0)>11):s.begin=len(s.q)
        s.a[i]=v
        if i>=50 and i not in s.q:s.q.append(i)
        s.fresh()
    def once(s,k,f):
        if k not in s.c:s.c[k]=f()
        return s.c[k]
    # chapter 1
    def part(s,p):
        l=[(6-s.a[i] if s.T.Q[i]['rev'] else s.a[i]) for i in range(p,50,5) if i in s.a];k,t=len(l),sum(l)
        if k==10:return k,t,True
        if k<5:return k,t,False
        lo,hi,mid=CUT[k];return k,t,t<=lo or t>=hi or (mid is not None and mid[0]<=t<=mid[1])
    # choices
    def habit(s):
        def f():
            g=[v for i,v in s.a.items() if v>3 and s.T.Q[i]['kind']=='situation'];l=sum(v in(5,7) for v in g);return min(19,max(1,math.floor(20*(5+l)/(10+len(g))+.5)))
        return s.once('habit',f)
    def counts(s,t):
        def f():
            c=[[0]*6,[0]*6];skip=0
            for i in s.T.situations[t].values():
                v=s.a.get(i)
                if v==3:skip+=1
                elif v:c[s.T.Q[i]['out']][KIND[v]]+=1
            return tuple(c[0]),tuple(c[1]),skip
        return s.once(('counts',t),f)
    def verdict(s,t):
        def f():
            h,o,skip=s.counts(t);n=sum(h)+sum(o);asked=n+skip
            if asked<4:return ''
            k=settled(theme_odds(h,o,s.habit())[1]) if n>=6 else ''
            if k:return k
            if skip>=4 or asked>=16:return '-'
            return '-' if n>=5 and not hopeful(h,o,s.habit(),asked) else ''
        return s.once(('verdict',t),f)
    def count(s,i):return s.seen.get(i,0)
    def least(s,l):
        l=[i for i in l if i not in s.a];return min(l,key=s.count) if l else None # min keeps the first of equals
    def next_situation(s,t):
        pool=s.T.themes[t]['pool'];h,o,_=s.counts(t);n=(sum(h),sum(o));part=t%2 if n[0]==n[1] else int(n[1]<n[0]);l=[]
        for p in(0,1):
            order=[0,1,8,9,2,3,10,11,4,5,6,7] if len(pool[p])==12 else list(range(8));k=s.runs%(len(order)//4)*4;order=order[k:]+order[:k];l.append([s.T.situations[t][pool[p][z]] for z in order])
        if all(i in s.a for i in l[part]):part=1-part
        return s.least(l[part])
    # statements
    def said(s,t):
        l=[((6-s.a[i]) if s.T.Q[i]['rev'] else s.a[i])-3 for i in s.T.statements[t].values() if i in s.a];return len(l),sum(l)
    def leaning(s,t):
        n,z=s.said(t)
        if n<3:return -1
        return 0 if z/n>=2/3-1e-9 else 1 if z/n<=-2/3+1e-9 else -1
    def doubt(s,t):
        n=s.said(t)[0];v={'A':0,'B':1}.get(s.verdict(t),-1)
        if v<0 or not 3<=n<=5:return False
        return n>3 or (s.leaning(t)>=0 and s.leaning(t)!=v)
    def next_statement(s,t):
        l=[s.T.statements[t][j] for j in sorted(s.T.statements[t])];three=[l[k:k+3] for k in range(0,len(l),3)]
        if t==2:three=three[1:]+three[:1]
        k=s.runs%len(three);three=three[k:]+three[:k]
        for g in three:
            if any(i in s.a for i in g) and any(i not in s.a for i in g):return next(i for i in g if i not in s.a)
        left=[g for g in three if all(i not in s.a for i in g)]
        return min(left,key=lambda g:sum(map(s.count,g)))[0] if left else None
    # lines
    def soul(s,x):
        def f():
            (t1,f1),(t2,f2)=s.T.lines[x]['from'];own=[0]*6
            for i in s.T.own['situation'][x].values():
                v=s.a.get(i)
                if v and v!=3:own[KIND[v]]+=1
            c1,c2=s.counts(t1),s.counts(t2);mu,v=line_odds(c1[:2],c2[:2],tuple(own),f1,f2,s.habit());p=CDF(mu/math.sqrt(v+.1))
            asked=sum(map(sum,c1[:2]))+c1[2]+sum(map(sum,c2[:2]))+c2[2]+sum(i in s.a for i in s.T.own['situation'][x].values())
            return dict(mu=mu,v=v,p=p,side=0 if p>=.5-1e-9 else 1,sure=max(p,1-p),asked=asked)
        return s.once(('soul',x),f)
    def mask(s,x):
        def f():
            # least squares with a prior: two themes (sd 1.5, correlation .3), ratings 0.5 per step (variance 1.15), pairs 0.75 (variance 1.3) on the average of both
            (t1,f1),(t2,f2)=s.T.lines[x]['from'];V=1.5**2;d=V*V*(1-.09);P=[[V/d,-.3*V/d],[-.3*V/d,V/d]];h=[0,0];asked=0
            for k,(t,fl) in enumerate(((t1,f1),(t2,f2))):
                n,z=s.said(t);P[k][k]+=n*.25/1.15;h[k]+=.5*(-z if fl else z)/1.15;asked+=n
            pairs=0
            for i in s.T.own['pair'][x].values():
                v=s.a.get(i)
                if v:
                    pairs+=1;y=0 if v==3 else (1 if SIDE[v]==0 else -1)*(1.5 if v<3 else 2 if v in(5,7) else 1)
                    for r in(0,1):
                        h[r]+=.375*y/1.3
                        for c in(0,1):P[r][c]+=.375**2/1.3
            for i in s.T.own['statement'][x].values():
                v=s.a.get(i)
                if v:
                    asked+=1;y=(3-v if s.T.Q[i]['rev'] else v-3)
                    for r in(0,1):
                        h[r]+=.25*y/1.15
                        for c in(0,1):P[r][c]+=.25**2/1.15
            det=P[0][0]*P[1][1]-P[0][1]**2;I=[[P[1][1]/det,-P[0][1]/det],[-P[0][1]/det,P[0][0]/det]];m=[I[0][0]*h[0]+I[0][1]*h[1],I[1][0]*h[0]+I[1][1]*h[1]];mu=(m[0]+m[1])/2;v=(I[0][0]+I[1][1]+2*I[0][1])/4;p=CDF(mu/math.sqrt(v+.2))
            return dict(mu=mu,v=v,p=p,side=0 if p>=.5-1e-9 else 1,sure=max(p,1-p),asked=asked+pairs,pairs=pairs)
        return s.once(('mask',x),f)
    def souls(s):return [s.soul(x) for x in range(3)]
    def masks(s):return [s.mask(x) for x in range(3)]
    def faces(s,lines):
        """names, best first: the least clear line is always open, the others only below 80%"""
        nine=lambda v:math.floor(v*1e9+.5) # equal means equal to nine digits
        order=sorted(range(3),key=lambda x:(nine(lines[x]['sure']),x));open_=[x for k,x in enumerate(order) if k==0 or lines[x]['sure']<.8];out=[]
        for m in range(2**len(open_)): # equal odds: the face that turns the less clear line comes first
            turned={x for k,x in enumerate(open_) if m>>k&1};f=tuple(1-lines[x]['side'] if x in turned else lines[x]['side'] for x in range(3));odds=1
            for x in range(3):odds*=1-lines[x]['sure'] if x in turned else lines[x]['sure']
            out.append((-nine(odds),m,f))
        out.sort(key=lambda z:z[:2]);return [s.T.faces[f[0]][f[1]][f[2]][0] for _,_,f in out],open_
    # what comes next
    def want_soul(s,x):
        L=s.souls();n=L[x]['asked'];g=gain(L,x,.25*.86**2,.1,6)
        if n<34 and g>.0009:return 1
        return 2 if len(s.faces(L)[1])>1 and n<54 and g>.0004 else 0
    def want_mask(s,x):
        L=s.masks();left=[i for i in list(s.T.own['pair'][x].values())+list(s.T.own['statement'][x].values())+[i for t,_ in s.T.lines[x]['from'] for i in s.T.statements[t].values()] if i not in s.a]
        return bool(left) and L[x]['asked']<26 and gain(L,x,.75**2/1.3 if L[x]['pairs']<8 else .25/1.15,.2,3)>(.0004 if len(s.faces(L)[1])>1 else .0008)
    def halves(s,l):k=s.runs%2*4;return l[k:]+l[:k]
    def next_mask(s,x):
        i=s.least(s.halves([s.T.own['pair'][x][j] for j in range(8)]))
        if i is not None:return i
        a,b=[t for t,_ in s.T.lines[x]['from']]
        if s.said(b)[0]<s.said(a)[0]:a,b=b,a
        for t in(a,b):
            i=s.next_statement(t)
            if i is not None:return i
        return s.least([s.T.own['statement'][x][j] for j in range(3)])
    def next_soul(s,x):
        i=s.least(s.halves([s.T.own['situation'][x][j] for j in range(8)]))
        if i is not None:return i
        a,b=[t for t,_ in s.T.lines[x]['from']];n=lambda t:sum(map(sum,s.counts(t)[:2]))
        if n(b)<n(a):a,b=b,a
        i=s.next_situation(a);return i if i is not None else s.next_situation(b)
    def rank(s,k):
        if isinstance(k,int):return (5*k+6*s.runs)%12+(20 if k>11 else 0)
        return 40+int(k[1])
    def topic(s,i):
        q=s.T.Q[i];return q['theme'] if 'theme' in q else ('x' if q['kind']=='situation' else 'm')+str(q['line'])
    def need(s,themes,lines):
        asked=lambda t:sum(map(sum,s.counts(t)[:2]))+s.counts(t)[2]
        w=[(t,s.next_statement(t),3-s.said(t)[0]) for t in themes if s.said(t)[0]<3]
        if w:return w
        first=[(t,s.next_situation(t),4-asked(t)) for t in themes if asked(t)<4]
        if s.skip>1 and themes[0]==0:return first
        m=[('m%d'%x,s.next_mask(x),max(1,(.95-s.mask(x)['sure'])*24)) for x in lines if s.want_mask(x)]
        if m and not any(asked(t) for t in themes):return m
        if first:return first
        w=[]
        for t in themes:
            if not s.verdict(t):h,o,_=s.counts(t);w.append((t,s.next_situation(t),max(1,1+(16-asked(t))*(1-max(theme_odds(h,o,s.habit())[1].values()))*.75)))
        w+=[(t,s.next_statement(t),6-s.said(t)[0]) for t in themes if s.doubt(t)]
        w+=[('x%d'%x,s.next_soul(x),max(1,(.95-s.soul(x)['sure'])*30)) for x in lines if any(s.verdict(t) for t,_ in s.T.lines[x]['from']) and s.want_soul(x)==1]
        return w+m
    def wanted(s):
        w=s.need(list(range(12)),[0,1,2])
        if w:return w
        if not s.skip and not (s.begin>=0 and sum(i in s.a for i in s.q[s.begin:])>=30): # the extra round, at most 30 questions
            w=[('x%d'%x,s.next_soul(x),max(1,(.95-s.soul(x)['sure'])*30)) for x in range(3) if s.want_soul(x)==2]
            if w:return w
        return s.need([12,13,14,15],[]) if s.deep else []
    def next(s):
        for i in ORDER1:
            if i not in s.a and not s.part(i%5)[2]:return i
        w=s.wanted()
        if not w:return None
        last=[s.topic(i) for i in s.q[-2:]];c=[e for e in w if s.topic(e[1]) not in last] or [e for e in w if s.topic(e[1])!=last[-1]] or w;best=c[0]
        for e in c[1:]:
            if e[2]>best[2]+1e-9 or (abs(e[2]-best[2])<1e-9 and s.rank(e[0])<s.rank(best[0])):best=e
        return best[1]
    # the report
    def kind(s,t):
        v=s.verdict(t)
        if v in('AB','BA'):return 'depends'
        l=s.leaning(t)
        if v in('A','B'):return 'unsaid' if l<0 else 'holds' if l=='AB'.index(v) else 'gap'
        h,o,sk=s.counts(t);p=theme_odds(h,o,s.habit())[1] if sum(h)+sum(o)+sk else dict(A=0,B=0);return 'lean' if p['A']>=.7 or p['B']>=.7 else 'open'
    def title(s):
        m,o=s.faces(s.masks())[0][0],s.faces(s.souls())[0][0];return f'Unmasked: {o}' if m==o else f'{m} mask, {o} soul'
