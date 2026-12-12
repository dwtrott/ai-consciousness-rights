"""Covariance-tolerant synthetic fusion; exact certificates and optional LP.
Run: python code/embodiment_covariance_floor.py [--lp]
Only --lp requires numpy/scipy. LP comparisons are numerical, not proofs.
"""
from fractions import Fraction as F
from sys import argv


def floor(p, c):
    d = F(1, 2) - p
    return min(p, c / (2 * (d*d + c)))


def upper(p, c, n):
    return floor(p, (p*(1-p)+(n-1)*c)/n)


def saturation(p, n):
    return p*(F(1, 2)-p)-p/(2*(n if n % 2 else n-1))


def bayes(q):
    return sum(min(x, y) for x, y in zip(q, reversed(q)))/2


def check(p, c, n):
    d = F(1, 2)-p
    t = min(c, p*d)
    a = p-t/d
    mass = t/(t+d*d)
    assert 0 <= a <= p and 0 <= mass <= 1
    assert (1-mass)*a+mass/2 == p
    assert (1-mass)*(a-p)**2+mass*d*d == t
    assert mass/2 == floor(p, c)
    v = (p*(1-p)+(n-1)*c)/n
    assert floor(p, c) <= upper(p, c, n)
    assert upper(p, c, n)-floor(p, c) <= (p*(1-p)-c)/(2*n*d*d)
    # Exact pointwise quadratic upper certificate (no optimization tolerance).
    A = p-v/d
    Q = lambda x: (x-A)**2/(2*(F(1, 2)-A)**2)
    assert ((p-A)**2+v)/(2*(F(1, 2)-A)**2) == v/(2*(v+d*d))
    for j in range(n+1):
        x = F(j,n)
        assert Q(x)+Q(1-x) >= 1
    # Central ambiguous count witness and exact odd/even saturation criterion.
    q = [F(0)]*(n+1)
    q[0] = 1-2*p
    q[n//2] += p
    q[(n+1)//2] += p
    C = saturation(p,n)
    assert sum(q)==1 and sum(j*x for j,x in enumerate(q))==n*p
    assert sum(j*(j-1)*x for j,x in enumerate(q))/(n*(n-1))-p*p==C
    assert bayes(q)==p
    if C < 0:  # Preserve saturation even for an absolute covariance tolerance.
        w = -C/(p*(1-p)-C)
        q = [(1-w)*x for x in q]
        q[0] += w*(1-p)
        q[n] += w*p
        assert sum(q)==1 and sum(j*x for j,x in enumerate(q))==n*p
        assert sum(j*(j-1)*x for j,x in enumerate(q))/(n*(n-1))==p*p
        assert bayes(q)==p
    delta = F(n%2,2*n)
    assert (p*p+v)/(F(1,2)+2*delta*delta) < p if c<C else (p*p+v)/(F(1,2)+2*delta*delta) >= p


def lp(p,c,n):
    import numpy as np
    from scipy.optimize import linprog
    N=n+1; k=np.arange(N); I=np.eye(N); Z=np.zeros(N)
    Aub=np.vstack([np.hstack([-I,I]),np.hstack([-I[::-1],I]),np.r_[k*(k-1),Z]])
    b=np.r_[np.zeros(2*N),n*(n-1)*float(p*p+c)]
    res=linprog(np.r_[Z,-.5*np.ones(N)],A_ub=Aub,b_ub=b,
                A_eq=np.array([np.r_[np.ones(N),Z],np.r_[k,Z]]),
                b_eq=[1,n*float(p)],bounds=(0,None),method='highs')
    assert res.success
    R=-res.fun
    assert float(floor(p,c))-1e-8 <= R <= float(upper(p,c,n))+1e-8
    assert (abs(R-float(p))<1e-8)==(c>=saturation(p,n))


def main():
    total=saturated=points=0
    for n in range(2,31):
        for p in [F(1,10),F(1,4),F(1,3),F(2,5),F(9,20)]:
            for c in [F(0),p*(F(1,2)-p)/2,p*(F(1,2)-p),p*(1-p)/2,p*(1-p)]:
                check(p,c,n)
                if '--lp' in argv: lp(p,c,n)
                total+=1; saturated+=c>=saturation(p,n); points+=n+1
    print(f'{total} exact configurations; {points} quadratic point checks; {saturated} saturation cases; all passed')
    if '--lp' in argv: print(f'{total} numerical overlap LP comparisons passed')
    for rho in [F(0),F(1,1000),F(1,100),F(1,25),F(1,20),F(1,3)]:
        p=F(1,4); c=rho*p*(1-p)
        print(f'rho={rho}: floor={float(floor(p,c)):.9f}, upper_1001={float(upper(p,c,1001)):.9f}')

if __name__=='__main__': main()
