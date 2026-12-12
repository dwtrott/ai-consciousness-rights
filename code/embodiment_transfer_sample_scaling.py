"""Numerical diagnostics only: not an exact certificate. Python 3 + numpy/scipy."""
import math
import numpy as np
from scipy.optimize import brentq
from scipy.stats import binom


def d(q):
    return q*(1-q)**2*(2*q-1)/20


def dp(q):
    return (q-1)*(8*q*q-7*q+1)/20


def contact(e):
    # For the small radii tested both branches are off their plateaus.
    def eq(r):
        m,p=-d(r-e),d(r+e)
        return -dp(r-e)*p*p+dp(r+e)*m*m
    r=brentq(eq,.5-e,.5+e,xtol=1e-15)
    m,p=-d(r-e),d(r+e)
    T=m*p/(m+p)
    return r,m/(m+p),-T*dp(r-e)/(m*m),T


def threshold(n,r,w):
    if n==0:
        return 0,w,0.
    k=int(binom.ppf(w,n,r))
    f=binom.cdf(k-1,n,r)
    theta=(w-f)/binom.pmf(k,n,r)
    assert -1e-7<=theta<=1+1e-7
    theta=float(np.clip(theta,0,1))
    slope=-n*((1-theta)*binom.pmf(k-1,n-1,r)+theta*binom.pmf(k,n-1,r))
    return k,theta,slope


def evaluate(n,rule,r):
    k,theta,_=rule
    return binom.cdf(k-1,n,r)+theta*binom.pmf(k,n,r)


def run(e):
    r,w,g,T=contact(e)
    lo,hi=0,max(1,math.ceil(1/e**2))
    while threshold(hi,r,w)[2]>g:
        hi*=2
    while hi-lo>1:
        n=(lo+hi)//2
        if threshold(n,r,w)[2]<=g:
            hi=n
        else:
            lo=n
    a,b=threshold(lo,r,w),threshold(hi,r,w)
    lam=(g-a[2])/(b[2]-a[2])
    assert 0<=lam<=1
    x=np.linspace(-12,12,24001)
    z=np.unique(np.r_[np.linspace(0,1,10001),np.clip(r+e*x,0,1),r])
    W=(1-lam)*evaluate(lo,a,z)+lam*evaluate(hi,b,z)
    qm,qp=(7-math.sqrt(17))/16,(7+math.sqrt(17))/16
    l,h=np.maximum(0,z-e),np.minimum(1,z+e)
    m=np.maximum(0,-d(np.clip(qm,l,h)))
    p=np.maximum(0,d(np.clip(qp,l,h)))
    excess=np.max(np.maximum(m*(1-W),p*W))-T
    print(f'{e:.5g} {hi:9d} {hi*e*e:.9f} {lam:.6f} {excess/T:+.3e}')
    return hi


if __name__=='__main__':
    print('epsilon  slope-min-n  n*eps^2  mix-high  sampled-relative-excess')
    for e in [.1,.05,.025,.0125,.00625,.003125,.0015625,.00078125]:
        run(e)
    print('limit pi/8 =',math.pi/8)
