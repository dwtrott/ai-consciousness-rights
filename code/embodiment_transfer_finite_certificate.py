from fractions import Fraction as F
from math import comb

# Exact loss functions, with probabilities represented as rationals.
def d(q):
    return q*(1-q)**2*(2*q-1)/20

def pmf(n,s,r):
    return comb(n,s)*r**s*(1-r)**(n-s)

def W(w,r):
    return sum(v*pmf(len(w)-1,s,r) for s,v in enumerate(w))

def mul(a,b):
    out=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): out[i+j]+=x*y
    return out

def affine(a,l,h):
    return [sum(a[i]*comb(i,j)*l**(i-j)*(h-l)**j
                for i in range(j,len(a))) for j in range(len(a))]

def bernstein(a):
    n=len(a)-1
    return [sum(a[j]*F(comb(k,j),comb(n,j)) for j in range(k+1))
            for k in range(n+1)]

def power(w):
    n=len(w)-1
    return [sum(w[s]*comb(n,s)*comb(n-s,k-s)*(-1)**(k-s)
                for s in range(k+1)) for k in range(n+1)]

def certify(b,depth=0):
    if min(b)>=0: return 1,depth
    assert depth<20, 'certificate failed'
    levels=[b]
    while len(levels[-1])>1:
        z=levels[-1]; levels.append([(x+y)/2 for x,y in zip(z,z[1:])])
    a,da=certify([z[0] for z in levels],depth+1)
    c,dc=certify([z[-1] for z in levels][::-1],depth+1)
    return a+c,max(da,dc)

def cap(poly,l,h,t):
    z=[-x for x in poly]; z[0]+=t
    return certify(bernstein(affine(z,l,h)))

w=[F(1)]*16+[F(177,1000)]+[F(13,1000)]*14
assert len(w)==31 and all(1>=a>=b>=0 for a,b in zip(w,w[1:]))
e=F(1,10); U=F(57625,10**8); L=F(57617,10**8)
# -d and +d have global maxima < .004 and .001261 respectively.
# Prove via exact Bernstein, not decimal estimates of the irrational extrema.
D=[F(0),F(-1,20),F(1,5),F(-1,4),F(1,10)]
print('global maxima certificates',cap([-x for x in D],F(0),F(1),F(4,1000)),cap(D,F(0),F(1),F(1261,10**6)))
# Peak locations: q_- < .18; q_+ > .695. Verify by rational squares.
assert (F(7)-16*F(18,100))**2<17
assert (16*F(695,1000)-7)**2<17
# For r<=.28, use global m bound and monotonic W; for r>=.595, similarly p.
assert F(4,1000)*(1-W(w,F(28,100)))<=U
assert F(1261,10**6)*W(w,F(595,1000))<=U
# On [.28,.6], m=-d(r-.1); on [.4,.595], p=d(r+.1).
# Outside r<=.6 or r>=.4 the corresponding sign-part is zero.
a=power(w); one_minus=[-x for x in a]; one_minus[0]+=1
m=affine([-x for x in D],-e,1-e); p=affine(D,e,1+e)
print('continuum certificates',cap(mul(m,one_minus),F(28,100),F(6,10),U),cap(mul(p,a),F(4,10),F(595,1000),U))
# Common reference r: the two target worlds are indistinguishable at every n.
r=F(49825,100000); m0=-d(r-e); p0=d(r+e)
assert m0*p0/(m0+p0)>L
print('universal floor lower',float(m0*p0/(m0+p0)))
# At n=40, no one-boundary threshold can achieve t, even with randomization at j.
# Two feasible worlds; all constraints on theta are affine.
n=40; rlo=F(506,1000); rhi=F(493,1000); t=F(5785,10**7)
mlo=-d(rlo-e); phi=d(rhi+e)
assert mlo>0 and phi>0
for j in range(n+1):
    a0=sum(pmf(n,s,rlo) for s in range(j)); b0=pmf(n,j,rlo)
    a1=sum(pmf(n,s,rhi) for s in range(j)); b1=pmf(n,j,rhi)
    lo=max(F(0),(1-t/mlo-a0)/b0)
    hi=min(F(1),(t/phi-a1)/b1)
    assert lo>hi,(j,float(lo),float(hi))
assert U<t
# Use n=30 rule at n=40, discarding ten trials, or average over a uniformly
# chosen 30-subset conditional on S=s. The latter yields a monotone count rule.
v=[sum(w[k]*F(comb(s,k)*comb(40-s,30-k),comb(40,30))
       for k in range(max(0,30-(40-s)),min(30,s)+1)) for s in range(41)]
assert all(1>=a>=b>=0 for a,b in zip(v,v[1:]))
for r in [F(0),F(1,10),F(1,2),F(9,10),F(1)]: assert W(v,r)==W(w,r)
print('30-trial upper',float(U),'40-trial threshold lower (strict)',float(t),'thresholds excluded',n+1)
