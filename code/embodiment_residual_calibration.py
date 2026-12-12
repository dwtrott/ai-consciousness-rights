"""Exact certificate for the 4x5 residual calibration benchmark; Python 3 stdlib."""
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement
from math import comb

A = (0,2,26,6,6,0,0)
B = (0,4,18,16,2,0,0)
ROWS = tuple(combinations(range(4),3))
COLS = tuple(sum(1<<j for j in c) for c in combinations(range(5),2))

def histograms(b):
    laws=set(); count=0
    for ms in combinations_with_replacement(range(32),4):
        if sum(m.bit_count() for m in ms)!=b: continue
        count+=1; h=[0]*7
        for rr in ROWS:
            for c in COLS:
                h[sum((ms[i]&c).bit_count() for i in rr)]+=1
        laws.add(tuple(h))
    return count,laws

def bern(poly,lo,hi):
    n=len(poly)-1
    a=[sum(poly[i]*comb(i,j)*lo**(i-j)*(hi-lo)**j
           for i in range(j,n+1)) for j in range(n+1)]
    return [sum(a[j]*F(comb(k,j),comb(n,j)) for j in range(k+1))
            for k in range(n+1)]

def risk(h,q): return sum(c*q**i for i,c in enumerate(h))/40

def d(q): return q*(1-q)**2*(2*q-1)/20

def main():
    n,H=histograms(8)
    assert (n,len(H))==(6225,101) and A in H and B in H
    counts=[0,0,0]; checks=0
    for h in sorted(H):
        for j,w in enumerate((F(0),F(1,2),F(1))):
            poly=[h[i]-w*A[i]-(1-w)*B[i] for i in range(7)]
            coef=bern(poly,F(0),F(1,2))+bern(poly,F(1,2),F(1))
            checks+=len(coef)
            if min(coef)>=0:
                counts[j]+=1; break
        else: raise AssertionError(h)
    assert counts==[99,1,1]
    # One-trial strategy: choose A surely after success, with 281/1000 after miss.
    # d(q) = (-q + 4q^2 - 5q^3 + 2q^4)/20.
    dp=[F(c,20) for c in (0,-1,4,-5,2)]
    u=F(281,1000); upper=F(644,1000000)
    # Regret lower half = -(1-u)q*d; upper half = (1-(1-u)q)*d.
    for k in range(100):
        p=[F(0)]*6
        for i,c in enumerate(dp):
            if k>=50: p[i]+=c
            p[i+1]-=(1-u)*c
        p=[-x for x in p];p[0]+=upper
        assert min(bern(p,F(k,100),F(k+1,100)))>=0
    l,h=F(276,1000),F(669,1000); m,P=-d(l),d(h)
    a=P*h/(m*l+P*h)
    # Weighted two-world regret minimized at w0=1; w1 cancels.
    assert -a*m*l+(1-a)*P*h==0
    assert -a*m*(1-l)+(1-a)*P*(1-h)<0
    lower=a*m*l+(1-a)*P*(1-h)
    assert F(642,1000000)<lower<upper
    n7,H7=histograms(7)
    best7=min(risk(x,F(1,2)) for x in H7)
    best8=min(risk(x,F(1,2)) for x in H)
    assert (n7,best7,best8)==(3925,F(169,640),F(69,320))
    assert best7-best8==F(31,640)
    print('8-read designs, histograms, dominance counts, coefficients:',n,len(H),counts,checks)
    print('one-trial lower, upper:',lower,float(lower),upper,float(upper))
    print('100 interval upper-bound certificates; 7-read designs:',n7)
    print('7-read and 8-read optimal risks at q=1/2:',best7,best8)

if __name__=='__main__': main()
