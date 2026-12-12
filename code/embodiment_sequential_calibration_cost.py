from fractions import Fraction as F
from itertools import product
from math import comb
E=F(1,10); C=F(1,20000)
def d(q): return q*(1-q)**2*(2*q-1)/20

def fixed_loss(k,w,q,r):
    W=sum(comb(k,s)*r**s*(1-r)**(k-s)*w[s] for s in range(k+1))
    return max(-d(q),0)+d(q)*W+C*k

def trees(n):
    if n==0:return ['A','B']
    t=trees(n-1)
    return ['A','B']+list(product(t,repeat=2))

def eval_tree(t,r):
    if isinstance(t,str):return (F(t=='A'),F(0))
    a,n=eval_tree(t[0],r); b,m=eval_tree(t[1],r)
    return ((1-r)*a+r*b,1+(1-r)*n+r*m)

def tree_loss(t,q,r):
    W,N=eval_tree(t,r)
    return max(-d(q),0)+d(q)*W+C*N

def dual(loss,ts,q0,q1,p):
    return min(p*loss(t,q0,q0+E)+(1-p)*loss(t,q1,q1-E) for t in ts)
fs=[(k,w) for k in range(3) for w in product([0,1],repeat=k+1)]
assert len(fs)==14 and len(trees(2))==38
lo=dual(lambda t,q,r:fixed_loss(*t,q,r),fs,F(279,1000),F(1323,2000),F(3328,10000))
la=dual(tree_loss,trees(2),F(559,2000),F(331,500),F(3098,10000))
print('lower fixed',float(lo),lo,'lower adapt',float(la),la)
# Exact polynomial arithmetic and monomial-to-Bernstein conversion.
def add(a,b):return [ (a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b))) ]
def scale(a,s):return [x*s for x in a]
def mul(a,b):
    t=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):t[i+j]+=x*y
    return t

def compose(a,b):
    out=[F(0)]
    for v in a[::-1]:out=add(mul(out,b),[v])
    return out

def bern(a,n=6):
    assert all(x==0 for x in a[n+1:]); a=a[:n+1]+[0]*max(0,n+1-len(a))
    return [sum(a[j]*F(comb(k,j),comb(n,j)) for j in range(k+1)) for k in range(n+1)]

def verify(w,U,adaptive):
    # d(q) = (-q +4q² -5q³ +2q⁴)/20
    D=[F(0),F(-1,20),F(4,20),F(-5,20),F(2,20)]
    W=[F(1),-w,-(1-w)]
    N=[F(1),1-w] if adaptive else [2-w]
    if adaptive:
        assert C*(1-w)/w+2*C<U
    for k in range(200):
        low=k<100
        r=[E if low else -E,F(1)]
        WP=compose(W,r); NP=compose(N,r)
        loss=add(mul(D,add(WP,[-1]) if low else WP),scale(NP,C))
        coeff=bern(compose(add([U],scale(loss,-1)),[F(k,200),F(1,200)]))
        assert min(coeff)>=0,(k,float(min(coeff)))
    return 1400
print('upper checks',verify(F(3633,10000),F(7966,10**7),True),verify(F(3578,10000),F(8125,10**7),False))
assert lo>F(8124,10**7) and la>F(7965,10**7)
