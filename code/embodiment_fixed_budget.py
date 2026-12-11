"""Exact lower-bound certificates for five-draw fixed schedules and joint-first policies."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import product
from math import comb, prod

C = ((1,-1,-1,1),(1,-1,1,-1),(1,1,-1,-1),(1,1,1,1))
# Moment and target-mean numerators share denominator 256.
W = (48,48,48,27)
B, D = 256, 512
FLOOR = F(27,128)
N = 5
V = tuple(product((-1,1),repeat=4))
MOM = tuple(tuple(w*sum(c[j]*x for c,x in zip(C,u))
                  for j,w in enumerate(W)) for u in V)
MEAN = tuple(tuple(sum(c[j]*b[j] for j in range(4)) for c in C) for b in MOM)
ORACLE = tuple(sum(map(abs,m)) for m in MEAN)
SINGLE = tuple(tuple(MOM.index(tuple(s*192 if j==i else 0 for j in range(4)))
                     for s in (-1,1)) for i in range(3))

def prior_for(ns):
    # Weights on six signed singleton worlds; common scale cancels.
    counts = ns[:3]
    if min(counts)==0:
        return tuple(int(k in SINGLE[counts.index(0)]) for k in range(16))
    if sorted(counts)==[1,2,2]:
        weights = tuple(2 if n==1 else 1 for n in counts)
    else:
        # For five total draws, positive counts other than (2,2,1)
        # always have at least two singleton arms with exactly one draw.
        assert counts.count(1)>=2
        pair = [i for i,n in enumerate(counts) if n==1][:2]
        weights = tuple(int(i in pair) for i in range(3))
    return tuple(sum(w for w,ids in zip(weights,SINGLE) if k in ids) for k in range(16))

def fixed_bound(ns,p):
    gain, mass = 0, [0]*16
    for h in product(*(range(n+1) for n in ns)):
        weights = [prod(comb(n,k)*(B+b)**k*(B-b)**(n-k)
                        for n,k,b in zip(ns,h,v)) for v in MOM]
        for i,w in enumerate(weights): mass[i]+=w
        gain += sum(abs(sum(q*w*m[i] for q,w,m in zip(p,weights,MEAN))) for i in range(4))
    assert all(x==D**N for x in mass)
    return F(sum(q*o for q,o in zip(p,ORACLE))*D**N-gain, sum(p)*8*B*D**N)

def first_bound(j,p):
    @lru_cache(None)
    def rec(h):
        if sum(h)==N:
            weights=[q*prod((B+b)**h[2*i]*(B-b)**h[2*i+1] for i,b in enumerate(v))
                     for q,v in zip(p,MOM)]
            return sum(abs(sum(w*m[i] for w,m in zip(weights,MEAN))) for i in range(4))
        return max(rec(step(h,i,0))+rec(step(h,i,1)) for i in range(4))
    def step(h,i,s):
        h=list(h); h[2*i+s]+=1; return tuple(h)
    h=(0,)*8
    gain=rec(step(h,j,0))+rec(step(h,j,1))
    return F(sum(q*o for q,o in zip(p,ORACLE))*D**N-gain,sum(p)*8*B*D**N),rec.cache_info().currsize

def main():
    schedules=[ns for ns in product(range(6),repeat=4) if sum(ns)==N]
    bounds={ns:fixed_bound(ns,prior_for(ns)) for ns in schedules}
    groups={}
    for ns,r in bounds.items():
        key=tuple(sorted(ns[:3],reverse=True))+(ns[3],)
        assert key not in groups or groups[key]==r
        groups[key]=r
    assert len(bounds)==56 and len(groups)==16
    assert min(bounds.values())==F(111,512)>FLOOR
    assert set(bounds.values())=={F(3,8),F(15,64),F(111,512)}
    first,states=first_bound(3,(1,)*16)
    assert first>FLOOR
    for ns,r in sorted(groups.items()): print(ns,r,float(r))
    print('fixed schedules:',len(bounds),'orbits:',len(groups),'minimum lower bound:',min(bounds.values()))
    print('joint-first lower bound:',first,float(first),'DP states:',states)
    print('all assertions passed')
if __name__=='__main__': main()
