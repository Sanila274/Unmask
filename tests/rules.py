# The adaptive rules, written a second time from their description (PLAN.md), to check the app against.
import json,subprocess,functools,math,pathlib
PAGE=str(pathlib.Path(__file__).resolve().parent.parent/"en"/"index.html")
def content():
    js='''const h=require("fs").readFileSync(process.argv[1],"utf8");const a=h.lastIndexOf("const ITEMS=["),b=h.indexOf("const CH=[");
console.log(JSON.stringify(new Function(h.slice(a,b)+";return{Q,THEMES,LINES,FACES,GROUPS,CI,SI,XC,XS}")()))'''
    return json.loads(subprocess.run(['node','-e',js,PAGE],capture_output=True,text=True,check=True).stdout)
C=content();Q,TH,LN,FC=C['Q'],C['THEMES'],C['LINES'],C['FACES']
CHOICE={t:[i for i,q in enumerate(Q) if q.get('t')==t and q.get('opt')] for t in range(16)}
SAID={t:sorted([i for i,q in enumerate(Q) if q.get('t')==t and q.get('say')],key=lambda i:Q[i]['j']) for t in range(16)}
LCH={x:sorted([i for i,q in enumerate(Q) if q.get('x')==x and q.get('opt')],key=lambda i:Q[i]['j']) for x in range(3)}
LSAY={x:sorted([i for i,q in enumerate(Q) if q.get('x')==x and q.get('say')],key=lambda i:Q[i]['j']) for x in range(3)}
LINE={1:(0,0),11:(0,1),0:(1,0),3:(1,1),4:(2,0),2:(2,0)} # theme -> line, and whether its side A is the line's side B
def settle(home,out):
    n=sum(home)+sum(out)
    if min(sum(home),sum(out))>=3:
        for s in(0,1):
            other=home[1-s]+out[1-s]
            if n-other>other and n>=7+3*other and home[s]/sum(home)>=2/3-1e-12 and out[s]/sum(out)>=2/3-1e-12:return 'AB'[s]
    if min(sum(home),sum(out))>=5:
        for s in(0,1):
            miss=home[1-s]+out[s]
            if n-miss>miss and n>=12+2*miss and home[s]/sum(home)>=2/3-1e-12 and out[1-s]/sum(out)>=2/3-1e-12:return ('AB','BA')[s]
    return None
def turn(cnt,first):
    r=min((0,1),key=lambda k:(cnt[k],k!=first))
    return r if cnt[r]<8 else 1-r
@functools.lru_cache(None)
def reach(goal,home,out,first):
    s=settle(home,out)
    if s:return float(s==goal)
    if sum(home)+sum(out)>=16:return 0.
    strong={'A':(.85,.85),'B':(.15,.15),'AB':(.88,.12),'BA':(.12,.88)}[goal];r=turn((sum(home),sum(out)),first);p=strong[r]
    up=lambda k:((home[0]+(k==0),home[1]+(k==1)),out) if r==0 else (home,(out[0]+(k==0),out[1]+(k==1)))
    return p*reach(goal,*up(0),first)+(1-p)*reach(goal,*up(1),first)
@functools.lru_cache(None)
def over(home,out,first):
    n=sum(home)+sum(out);return settle(home,out) is not None or n>=16 or n>=6 and max(reach(g,home,out,first) for g in('A','B','AB','BA'))<.5
@functools.lru_cache(None)
def still(home,out,first): # about how many more
    if over(home,out,first):return 0.
    r=turn((sum(home),sum(out)),first);me,he=(home,out) if r==0 else (out,home);p=(me[0]+1+he[0]/2)/(sum(me)+2+sum(he)/2)
    a=((home[0]+1,home[1]),out) if r==0 else (home,(out[0]+1,out[1]));b=((home[0],home[1]+1),out) if r==0 else (home,(out[0],out[1]+1))
    return 1+p*still(*a,first)+(1-p)*still(*b,first)
class Person:
    def __init__(s,run=0,deep=False):s.a={};s.seq=[];s.run=run;s.deep=deep
    def counts(s,t):
        n=[[0,0],[0,0]];skip=0
        for i in CHOICE[t]:
            v=s.a.get(i)
            if v==3:skip+=1
            elif v:n[Q[i]['r']][v-1]+=1
        return tuple(map(tuple,n)),skip
    def asked(s,t):return sum(i in s.a for i in CHOICE[t])
    def verdict(s,t):
        (h,o),skip=s.counts(t);v=settle(h,o)
        if v:return v
        return '-' if s.asked(t)>=16 or skip>=4 or over(h,o,t%2) else None
    def lean(s,t):
        v=[6-s.a[i] if Q[i]['rev'] else s.a[i] for i in SAID[t] if i in s.a]
        if len(v)<3:return None
        m=sum(v)*3-9*len(v) # three times the distance from the middle, times the number of statements
        return 0 if m>=2*len(v) else 1 if m<=-2*len(v) else None
    def level(s,t):
        v=[6-s.a[i] if Q[i]['rev'] else s.a[i] for i in SAID[t] if i in s.a];return sum(v)/len(v)-3 if v else 0
    def slipcheck(s,t):
        k=sum(i in s.a for i in SAID[t]);v={'A':0,'B':1}.get(s.verdict(t))
        return k in(4,5) or k==3 and v is not None and s.lean(t) is not None and s.lean(t)!=v
    def pair(s,x):return [(t,f) for t,(l,f) in LINE.items() if l==x]
    def torn(s,x,of):
        v=[of(t) for t,_ in s.pair(x)];return None not in v and (v[0]^s.pair(x)[0][1])!=(v[1]^s.pair(x)[1][1])
    def soul(s,x):
        n=[0,0]
        for t,f in s.pair(x):
            (h,o),_=s.counts(t)
            for v in(0,1):n[v^f]+=h[v]+o[v]
        grade=lambda n:0 if sum(n)<8 else 2 if abs(n[0]-n[1])>=2*math.sqrt(sum(n))-1e-9 else 1 if abs(n[0]-n[1])>=.8*math.sqrt(sum(n))-1e-9 else 0
        if s.torn(x,lambda t:{'A':0,'B':1}.get(s.verdict(t))):return dict(side=None,level=0,n=n,done=True,split=True)
        k=sum(i in s.a for i in LCH[x]);g=grade(n);n=n[:]
        for i in LCH[x]:
            if s.a.get(i) in(1,2):n[s.a[i]-1]+=1
        l=grade(n);return dict(side=None if not l else int(n[1]>n[0]),level=l,n=n,done=k==8 if k else g==2,split=False)
    def mask(s,x):
        m=sum((-1 if f else 1)*s.level(t) for t,f in s.pair(x))/2;k=[i for i in LSAY[x] if i in s.a]
        if s.torn(x,s.lean):return dict(side=None,level=0,done=True,split=True)
        if abs(m)>=2/3-1e-9:return dict(side=int(m<0),level=2,done=True,split=False)
        if len(k)==3:m=(6*m+sum((3-s.a[i]) if Q[i]['rev'] else s.a[i]-3 for i in k))/9
        return dict(side=None if abs(m)<1/3-1e-9 else int(m<0),level=2 if abs(m)>=2/3-1e-9 else 1 if abs(m)>=1/3-1e-9 else 0,done=len(k)==3,split=False)
    def pick(s,t):
        (h,o),_=s.counts(t);r=turn((sum(h),sum(o)),t%2);free=[]
        for k in(0,1):
            js=TH[t]['pool'][k];js=js[4:]+js[:4] if s.run%2 else js;free.append([i for j in js for i in CHOICE[t] if Q[i]['j']==j and i not in s.a])
        return (free[r] or free[1-r])[0]
    def jobs(s,themes,lines):
        un=lambda l:[i for i in l if i not in s.a]
        a=[(t,un(SAID[t][:3])[0],len(un(SAID[t][:3]))) for t in themes if un(SAID[t][:3])]
        if a:return a
        m=[('m%d'%x,un(LSAY[x])[0],len(un(LSAY[x]))) for x in lines if not s.mask(x)['done'] and un(LSAY[x])]
        if m and not any(s.asked(t) for t in themes):return m
        a=[(t,s.pick(t),4-s.asked(t)) for t in themes if s.asked(t)<4]
        if a:return a
        a=[(t,s.pick(t),still(*s.counts(t)[0],t%2)) for t in themes if s.verdict(t) is None]
        a+=[(t,un(SAID[t])[0],len(un(SAID[t]))) for t in themes if s.slipcheck(t)]
        a+=[('x%d'%x,un(LCH[x])[0],len(un(LCH[x]))) for x in lines if any(s.verdict(t) for t,_ in s.pair(x)) and not s.soul(x)['done'] and un(LCH[x])]
        return a+m
    def key(s,i):q=Q[i];return q['t'] if 't' in q else ('m' if q.get('say') else 'x')+str(q['x'])
    def next(s):
        for i in range(86):
            if i not in s.a:return i
        j=s.jobs(range(12),range(3)) or (s.jobs(range(12,16),[]) if s.deep else [])
        if not j:return None
        last=[s.key(i) for i in s.seq[-2:]]
        c=[e for e in j if e[0] not in last] or [e for e in j if e[0]!=last[-1]] or j
        order=lambda k:(k*5+6*s.run)%12+(20 if k>11 else 0) if isinstance(k,int) else 40+int(k[1:])
        big=max(e[2] for e in c);return min((e for e in c if e[2]>big-1e-7),key=lambda e:order(e[0]))[1]
    def put(s,i,v):
        s.a[i]=v
        if i>=86 and i not in s.seq:s.seq.append(i)
    # what the results page should say
    def kind(s,t):
        v=s.verdict(t);l=s.lean(t);(h,o),_=s.counts(t);n=[h[0]+o[0],h[1]+o[1]]
        if v in('AB','BA'):return 'depends'
        if v in('A','B'):w='AB'.index(v);return 'unsaid' if l is None else 'holds' if l==w else 'gaps'
        return 'leans' if abs(n[0]-n[1])>=3 and max(n)/max(1,sum(n))>=.7-1e-12 else 'open'
    def title(s):
        def nm(p):
            c=[FC[x][y][z][0] for x in(0,1) for y in(0,1) for z in(0,1) if all(p[i]['side'] in(None,v) for i,v in enumerate((x,y,z)))]
            return ('Light ' if any(l['level']==1 for l in p) else '')+c[0] if len(c)==1 else f'between {c[0]} and {c[1]}' if len(c)==2 else 'a mix of four faces' if len(c)==4 else 'a mix of all eight faces'
        M=[s.mask(x) for x in range(3)];O=[s.soul(x) for x in range(3)];full=all(l['side'] is not None for l in M+O);a,b=nm(M),nm(O)
        return f'Unmasked: {b}' if full and [l['side'] for l in M]==[l['side'] for l in O] else f'{a} mask, {b} soul' if full else f'Mask: {a}. Soul: {b}.'
    def saved(s,**k):
        return dict(a=[s.a.get(i,0) for i in range(len(Q))],q=s.seq,n=s.run,p={},g={},i=0,full=True,deep=s.deep,v=4,r=3)|k
