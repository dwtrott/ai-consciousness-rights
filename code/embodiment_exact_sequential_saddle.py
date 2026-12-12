"""Exact rational certificate for a cap-five unrestricted saddle. Python 3 stdlib."""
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
def bern(a,l,h,k):
    n=len(a)-1
    for j in range(k):
        p=compose(a,[l+(h-l)*F(j,k),(h-l)/k])
        assert all(I.cast(x).norm()==0 for x in p[n+1:])
        for i in range(n+1): assert I.cast(sum(p[t]*F(comb(i,t),comb(n,t)) for t in range(i+1))).a>=0,(l,h,j,i)
    return k*(n+1)
def tree(t):
    if t=='A':return [1],[0]
    if t=='B':return [0],[0]
    a,n=tree(t[0]);b,m=tree(t[1]);return add(mul([1,-1],a),mul([0,1],b)),add([1],add(mul([1,-1],n),mul([0,1],m)))
T3=('A',(('A','B'),'B')); T5=('A',(('A',(('A','B'),'B')),'B'))
A,N=tree(T3); B,M=tree(T5)
D=[0,F(-1,20),F(1,5),F(-1,4),F(1,10)]; c=F(1,20000); e=F(1,10)
def loss(W,K,low):
    r=[e if low else -e,1];return add(mul(D,add(compose(W,r),[-int(low)])),scale(compose(K,r),c))
L3,L5=loss(A,N,True),loss(B,M,True); H3,H5=loss(A,N,False),loss(B,M,False)
DL=add(L3,scale(L5,-1)); DH=add(H3,scale(H5,-1))
def mix(x,y,w):return add(x,scale(y,w))
def equations(x):
    a,b,w,p=x; L=mix(L5,DL,w); H=mix(H5,DH,w)
    l,h=ev(DL,a),ev(DH,b); ld,hd=ev(der(DL),a),ev(der(DH),b)
    la,hb=ev(der(L),a),ev(der(H),b)
    f=[la,hb,ev(L,a)-ev(H,b),p*l+(1-p)*h]
    j=[[ev(der(der(L)),a),0,ld,0],[0,ev(der(der(H)),b),hd,0],[la,-hb,l-h,0],[p*ld,(1-p)*hd,0,l-h]]
    return f,j

def inverse(a):
    z=[[F(x) for x in row]+[F(i==j) for j in range(4)] for i,row in enumerate(a)]
    for i in range(4):
        k=next(k for k in range(i,4) if z[k][i]);z[k],z[i]=z[i],z[k];v=z[i][i];z[i]=[x/v for x in z[i]]
        for k in range(4):
            if k!=i:
                v=z[k][i];z[k]=[x-v*y for x,y in zip(z[k],z[i])]
    return [row[4:] for row in z]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
center=list(map(F,['.305511256240700','.653461172909227','.454592213728147','.319046190043558']))
radius=F(1,10**10); box=[I(x-radius,x+radius) for x in center]
f,j=equations(center); R=inverse(j); _,J=equations(box)
assert max(abs(dot(row,f)) for row in R)<radius/2
assert max(sum(I.cast((i==k)-dot(R[i],[J[t][k] for t in range(4)])).norm() for k in range(4)) for i in range(4))<F(1,2)
# Banach: x -> x - R f(x) maps box to itself and contracts.
a,b,w,p=box; W=mix(B,add(A,scale(B,-1)),w); K=mix(M,add(N,scale(M,-1)),w)
# Remove polynomial representation's redundant exact zeros.
def trim(poly):
    while len(poly)>1 and I.cast(poly[-1]).norm()==0:poly.pop()
    return poly
W,K=trim(W),trim(K)
L=mix(L5,DL,w); H=mix(H5,DH,w); U=ev(L,a)
assert U.a>F('0.000783991') and U.b<F('0.000783993')
checks=0
for poly,l,h in [(scale(der(W),-1),F(0),F(1)),(der(K),F(0),F(3,5)),(add([-F(1,2)],scale(der(W),-1)),F(2,5),F(1)),(add([3],scale(der(K),-1)),F(0),F(1))]:
    checks+=bern(poly,l,h,20)
assert 11*c<U.a
# At root, L'(a)=H'(b)=0 and L(a)=H(b). Strict concavity in contact neighborhoods;
# certify U-loss positive outside these neighborhoods, with interval coefficients.
for poly,l,x,y,h in [(L,F(0),F('0.29'),F('0.32'),F(1,2)),(H,F(1,2),F('0.64'),F('0.67'),F(1))]:
    checks+=bern(scale(der(der(poly)),-1),x,y,20)
    checks+=bern(add([U],scale(poly,-1)),l,x,100)
    checks+=bern(add([U],scale(poly,-1)),y,h,100)
assert F('.29')<a.a<a.b<F('.32') and F('.64')<b.a<b.b<F('.67')
# DP lower bound with a free oracle at 40. Intervals contain every exact value.
def imin(v):return I(min(x.a for x in v),min(x.b for x in v))
R0,R1=a+e,b-e;m,z=-ev(D,a),ev(D,b);v=[I(0)]*41;opts={}
for n in range(39,-1,-1):
    nxt=[]
    for s in range(n+1):
        x=p*R0**s*(1-R0)**(n-s);y=(1-p)*R1**s*(1-R1)**(n-s)
        opts[n,s]=o=[z*y,m*x,c*(x+y)+v[s]+v[s+1]];nxt.append(imin(o))
    v=nxt
# 0=A, 1=B, 2=continue. Strict at every reached node except (3,2).
strict={(0,0):2,(1,0):0,(1,1):2,(2,1):2,(2,2):1,(3,1):0,(4,2):2,(4,3):1,(5,2):0,(5,3):1}
for state,k in strict.items():
    o=opts[state];assert all(o[k].b<o[j].a for j in range(3) if j!=k),state
# At (3,2) the two trees differ only by stop B vs continue and follow certified children.
# f[3]=0 forces their exact Bayes losses equal; history 101 has positive mixture mass.
o=opts[3,2];assert o[0].a>max(o[1].b,o[2].b)
print('root contraction, continuous upper, unrestricted relaxed Bayes saddle certified')
print('root intervals',[(float(x.a),float(x.b)) for x in box])
print('value enclosure',float(U.a),float(U.b),'Bernstein checks',checks,'DP states',len(opts))
