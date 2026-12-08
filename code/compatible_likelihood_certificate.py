"""Exact sign certificate for PR #52's selective x4 fixture. Python 3.10+.
Float root proposals are verified with integer powers; no float decides sign.
"""
from math import log, comb, prod
from fractions import Fraction as F
from functools import lru_cache
from itertools import product

S = 100000
ARM = ((0,0,800),(684,36,2880),(764,136,2700))
B = F(66,16384)
G = 4


def threshold(arm):
    c = [k for row in arm for k in row]
    n = left = sum(c)
    coeff = 1
    for k in c:
        coeff *= comb(left,k)
        left -= k
    return F(n**n,50*comb(n+len(c)-1,len(c)-1)*coeff*prod(k**k for k in c))


def ratio(k,n,p):
    return (p/F(k,n))**k*((1-p)/F(n-k,n))**(n-k)


@lru_cache(None)
def root(k,n,A,C):
    assert 0 < k < n and 0 < A < C
    right = A*S**n*k**k*(n-k)**(n-k)
    left = C*n**n
    def ok(j):
        return left*j**k*(S-j)**(n-k) <= right
    lo,hi = 0.,k/n
    target = log(A)-log(C)
    for _ in range(40):
        t = (lo+hi)/2
        v = k*log(t/(k/n))+(n-k)*log((1-t)/(1-k/n))
        if v <= target: lo=t
        else: hi=t
    j = min(k*S//n,int(lo*S))
    if not ok(j):
        a,b=0,j
        while b-a>1:
            m=(a+b)//2
            if ok(m): a=m
            else: b=m
        j=a
    assert 0 <= j <= k*S//n and ok(j)
    return j


def tangent(s0):
    a=F(G)/(G-(G-1)*s0)**2
    b=s0/(G-(G-1)*s0)-a*s0
    return a,b


def cell_table(t,p,a,b):
    f=[(x*a.numerator*b.denominator+S*b.numerator*a.denominator)//(a.denominator*b.denominator) for x in p]
    # lower scores can be clipped at zero before charging errors
    return [max(0,min((t[j]*p[l-j]+(S-t[j])*f[l-j])//S for j in range(l+1))) for l in range(len(t))]


def compatible_min(r,w,v,A,C,L):
    best=S
    for i in range(L+1):
        for j in range(L-i+1):
            k=L-i-j
            for h in range(k+1):
                a,b=A[h],C[k-h]
                x=min(w[j]*a+(S-w[j])*b,(S-v[j])*a+v[j]*b)//S
                best=min(best,r[i]*x//S)
    return best


def bound(base):
    z=threshold(ARM)
    L=0
    while base**(L+1)*z<=1: L+=1
    assert base**L*z<=1<base**(L+1)*z
    def low(k,n):
        return [root(k,n,base.denominator**(b+1),base.numerator**(b+1)) for b in range(L+1)]
    r=low(7200,8000); w=low(3600,7200); v=low(3600,7200)
    co=[]; penalties=[]
    for (y,no,u),s0 in zip(ARM[1:],(F(17,20),F(3,4))):
        t=low(y+no,y+no+u); p=low(y,y+no)
        a,b=tangent(s0)
        co.append(cell_table(t,p,a,b))
        assert t[-1]>0
        penalties.append(1+(F(S,t[-1])-1)*a)
    best=compatible_min(r,w,v,*co,L)
    lower=2*F(best,S)-max(penalties)*B-1
    return L,F(best,S),max(penalties)*B,lower


def witness():
    # Exact lower one-sided Chernoff inversion for calibration agreement.
    assert ratio(15984,16000,1-B/2)<=F(1,100)
    N=(8000,7200,3600,720,3600,900); K=(7200,3600,720,684,900,764)
    vs=list(map(F,('0.8954','0.4972','0.1941','0.873','0.2453','0.774')))
    lr=prod(ratio(k,n,p) for k,n,p in zip(K,N,vs))
    assert lr>=threshold(ARM)
    r,w,t,p,T,P=vs
    q1=r*w; q2=r*(1-w); m1=q1*t; m2=q2*T
    s1=p-B/2/m1; s2=P
    assert 0<=s1<=p<=1 and 0<=s2<=1
    upper=2*(m1*s1+(q1-m1)*s1/(G-(G-1)*s1)+m2*s2+(q2-m2)*s2/(G-(G-1)*s2))-1
    return upper


def tests():
    checks=0
    for s0 in (F(17,20),F(3,4)):
        a,b=tangent(s0)
        for it,ip,id in product(range(1,11),range(11),range(11)):
            t,p,d=F(it,10),F(ip,10),F(id,10)
            s=max(F(0),p-d/t)
            h=t*s+(1-t)*s/(G-(G-1)*s)
            assert h>=t*p+(1-t)*(a*p+b)-(1+(1-t)*a/t)*d
            checks+=1
    # Independent brute enumeration: all six loss bins, using exact fixed-grid arithmetic.
    L=3
    r=[90000,87000,82000,76000]; w=[49000,46000,43000,40000]; v=[48000,45000,42000,39000]
    t=[[20000,18000,16000,14000],[25000,23000,21000,19000]]
    p=[[95000,92000,89000,86000],[85000,82000,79000,76000]]
    ab=[tangent(F(17,20)),tangent(F(3,4))]
    dp=compatible_min(r,w,v,cell_table(t[0],p[0],*ab[0]),cell_table(t[1],p[1],*ab[1]),L)
    brute=S; comparisons=0
    for i,j,k,l,m,n in product(range(L+1),repeat=6):
        if i+j+k+l+m+n!=L: continue
        cs=[]
        for h,x,y in ((0,k,l),(1,m,n)):
            a,b=ab[h]
            ff=int((a*p[h][y]+b*S).__floor__())
            cs.append(max(0,(t[h][x]*p[h][y]+(S-t[h][x])*ff)//S))
        for ww in (w[j],S-v[j]):
            brute=min(brute,r[i]*((ww*cs[0]+(S-ww)*cs[1])//S)//S)
            comparisons+=1
    assert dp==brute
    return checks,comparisons


if __name__=='__main__':
    print('tangent inequalities and brute allocations',tests())
    u=witness()
    print('feasible upper',float(u),u)
    for base in (F(4),F(2),F(3,2),F(5,4)):
        L,m,penalty,l=bound(base)
        assert 0<l<=u
        print('base',base,'bins',L,'arm lower',float(m),'error penalty',float(penalty),'effect lower',float(l),l)
