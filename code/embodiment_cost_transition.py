"""Exact certificates at two costs; no floating-point proof decisions.
Run with Python 3 (standard library only), without -O.
"""
from fractions import Fraction as F
from math import comb

class I:
    def __init__(self,a,b=None): self.a,self.b=F(a),F(a if b is None else b); assert self.a<=self.b
    @staticmethod
    def cast(x): return x if isinstance(x,I) else I(x)
    def __add__(self,y): y=I.cast(y); return I(self.a+y.a,self.b+y.b)
    __radd__=__add__
    def __neg__(self): return I(-self.b,-self.a)
    def __sub__(self,y): return self+-I.cast(y)
    def __rsub__(self,y): return I.cast(y)+-self
    def __mul__(self,y):
        y=I.cast(y); z=[a*b for a in (self.a,self.b) for b in (y.a,y.b)]; return I(min(z),max(z))
    __rmul__=__mul__
    def __pow__(self,n):
        z=I(1)
        for _ in range(n): z=z*self
        return z
    def norm(self): return max(abs(self.a),abs(self.b))

def add(a,b): return [(a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b)))]
def scale(a,s): return [x*s for x in a]
def mul(a,b):
    z=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): z[i+j]+=x*y
    return z
def compose(a,b):
    z=[0]
    for x in reversed(a): z=add(mul(z,b),[x])
    return z
def ev(a,x):
    z=0
    for v in reversed(a): z=z*x+v
    return z
def der(a): return [i*a[i] for i in range(1,len(a))]
def trim(a):
    while len(a)>1 and I.cast(a[-1]).norm()==0: a.pop()
    return a
def bern(a,l,h,k):
    a=trim(a[:]); n=len(a)-1
    for j in range(k):
        p=compose(a,[l+(h-l)*F(j,k),(h-l)/k]); assert all(I.cast(x).norm()==0 for x in p[n+1:])
        for i in range(n+1): assert I.cast(sum(p[t]*F(comb(i,t),comb(n,t)) for t in range(i+1))).a>=0,(l,h,j,i)
    return k*(n+1)
def tree(t):
    if t=='A': return [1],[0]
    if t=='B': return [0],[0]
    a,n=tree(t[0]); b,m=tree(t[1]); return trim(add(mul([1,-1],a),mul([0,1],b))),trim(add([1],add(mul([1,-1],n),mul([0,1],m))))
def inv(a):
    n=len(a); z=[[F(x) for x in row]+[F(i==j) for j in range(n)] for i,row in enumerate(a)]
    for i in range(n):
        k=next(k for k in range(i,n) if z[k][i]); z[k],z[i]=z[i],z[k]; v=z[i][i]; z[i]=[x/v for x in z[i]]
        for k in range(n):
            if k!=i:
                v=z[k][i]; z[k]=[x-v*y for x,y in zip(z[k],z[i])]
    return [row[n:] for row in z]
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def mix(base,diffs,weights):
    for d,w in zip(diffs,weights): base=add(base,scale(d,w))
    return base
T3=('A',(('A','B'),'B')); T5=('A',(('A',(('A','B'),'B')),'B'))
D=[0,F(-1,20),F(1,5),F(-1,4),F(1,10)]; e=F(1,10)

def certify(c,center,optional):
    ts=[T3]+(['A'] if optional else []); base=tree(T5); pairs=[tree(t) for t in ts]; k=len(ts); dim=k+3
    def loss(pair,low):
        W,K=pair; r=[e if low else -e,1]
        return add(mul(D,add(compose(W,r),[-int(low)])),scale(compose(K,r),c))
    L0,H0=loss(base,True),loss(base,False)
    DL=[add(loss(t,True),scale(L0,-1)) for t in pairs]; DH=[add(loss(t,False),scale(H0,-1)) for t in pairs]
    def equations(x):
        a,b,*wp=x; w,p=wp[:-1],wp[-1]; L=mix(L0,DL,w); H=mix(H0,DH,w)
        l=[ev(t,a) for t in DL]; h=[ev(t,b) for t in DH]; ld=[ev(der(t),a) for t in DL]; hd=[ev(der(t),b) for t in DH]
        la,hb=ev(der(L),a),ev(der(H),b); dif=[u-v for u,v in zip(l,h)]
        f=[la,hb,ev(L,a)-ev(H,b)]+[p*u+(1-p)*v for u,v in zip(l,h)]
        j=[[ev(der(der(L)),a),0,*ld,0],[0,ev(der(der(H)),b),*hd,0],[la,-hb,*dif,0]]+[[p*u,(1-p)*v,*([0]*k),d] for u,v,d in zip(ld,hd,dif)]
        return f,j
    center=list(map(F,center)); rad=F(1,10**8) if c==F('.000062') else F(1,10**10); box=[I(x-rad,x+rad) for x in center]; f,j=equations(center); R=inv(j); _,J=equations(box)
    assert max(abs(dot(row,f)) for row in R)<rad/2
    assert max(sum(I.cast((i==z)-dot(R[i],[J[t][z] for t in range(dim)])).norm() for z in range(dim)) for i in range(dim))<F(1,2)
    a,b,*wp=box; w,p=wp[:-1],wp[-1]; assert all(x.a>0 for x in w) and sum(x.b for x in w)<1 and 0<p.a<p.b<1
    assert F('.29')<a.a<a.b<F('.32') and F('.64')<b.a<b.b<F('.67')
    W,K=[trim(mix(base[i],[add(t[i],scale(base[i],-1)) for t in pairs],w)) for i in range(2)]
    L=mix(L0,DL,w); H=mix(H0,DH,w); U=ev(L,a); checks=0
    assert U.a>F('.00079') and U.b<F('.00082') and 11*c<U.a
    for poly,l,h in [(scale(der(W),-1),F(0),F(1)),(der(K),F(0),F(3,5)),(add([-F(1,2)],scale(der(W),-1)),F(2,5),F(1)),(add([3],scale(der(K),-1)),F(0),F(1))]: checks+=bern(poly,l,h,20)
    for poly,l,x,y,h in [(L,F(0),F('.29'),F('.32'),F(1,2)),(H,F(1,2),F('.64'),F('.67'),F(1))]:
        checks+=bern(scale(der(der(poly)),-1),x,y,20)
        checks+=bern(add([U],scale(poly,-1)),l,x,100); checks+=bern(add([U],scale(poly,-1)),y,h,100)
    R0,R1=a+e,b-e; m,z=-ev(D,a),ev(D,b); v=[I(0)]*41; opts={}
    for n in range(39,-1,-1):
        nxt=[]
        for s in range(n+1):
            x=p*R0**s*(1-R0)**(n-s); y=(1-p)*R1**s*(1-R1)**(n-s)
            opts[n,s]=o=[z*y,m*x,c*(x+y)+v[s]+v[s+1]]; nxt.append(I(min(t.a for t in o),min(t.b for t in o)))
        v=nxt
    strict={(1,0):0,(1,1):2,(2,1):2,(2,2):1,(3,1):0,(4,2):2,(4,3):1,(5,2):0,(5,3):1}
    if not optional: strict[0,0]=2
    for state,i in strict.items():
        o=opts[state]; assert all(o[i].b<o[j].a for j in range(3) if j!=i),state
    o=opts[3,2]; assert o[0].a>max(o[1].b,o[2].b)
    if optional:
        o=opts[0,0]; assert o[1].a>max(o[0].b,o[2].b)
        l=[ev(t,a) for t in DL]; h=[ev(t,b) for t in DH]
        # At the saddle both difference vectors have weighted mean zero, so
        # their determinant vanishes. Use low-world equality and stationarity instead.
        det=l[0]*ev(der(DL[1]),a)-l[1]*ev(der(DL[0]),a)
        assert det.a>0 or det.b<0
    else:
        dl=ev(DL[0],a); assert dl.a>0 or dl.b<0
    print('cost',str(c),'root box radius',str(rad),'center',[float(x) for x in center], 'value enclosure',float(U.a),float(U.b),'Bernstein checks',checks,'DP states',len(opts))

if __name__=='__main__':
    certify(F('0.000060'),['.305705074781313','.653671073994476','.467760630365708','.332996635835196'],False)
    certify(F('0.000062'),['.303435676590684','.654915050788940','.635327948008089','.019466566453510','.332774555316695'],True)
    certify(F('0.0000603'),['.305710848652189','.653677364129427','.468154485819891','.333414178839322'],False)
    certify(F('0.0000604'),['.305612737869320','.653731486316087','.475482364772455','.000846377155635','.333422384651930'],True)
