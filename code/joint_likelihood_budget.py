"""Symmetric 3-cell joint likelihood enclosure; Python 3.10+, NumPy.
Integer decisions; floating-point root proposals checked exactly.
"""
from functools import lru_cache
from fractions import Fraction as F
from math import comb, log, prod
import numpy as np

S, D, STEP = 16384, 1024, 2

def budget(c):
    n, left, coeff = sum(c), sum(c), 1
    for k in c:
        coeff *= comb(left, k)
        left -= k
    num = n**n
    den = 50 * comb(n+len(c)-1, len(c)-1)*coeff*prod(k**k for k in c)
    L = 0
    while num << (STEP*(L+1)) <= den:
        L += 1
    return L

@lru_cache(None)
def root(k,n,A,C):
    if not k or not n:
        return 0
    right = A*S**n*k**k*(n-k)**(n-k)
    left = C*n**n
    def reject(j):
        return left*j**k*(S-j)**(n-k) <= right
    target, p = log(A)-log(C), k/n
    lo, hi = 0., p
    for _ in range(40):
        t = (lo+hi)/2
        val = k*log(t/p)+(0 if k==n else (n-k)*log((1-t)/(1-p)))
        if val <= target:
            lo = t
        else:
            hi = t
    j = min(k*S//n, int(lo*S))
    if not reject(j):
        a,b = 0,j
        while b-a>1:
            m=(a+b)//2
            if reject(m): a=m
            else: b=m
        j=a
    assert reject(j)
    return j

def low(k,n,L):
    return np.minimum.accumulate([root(k,n,1,1<<(STEP*(b+1))) for b in range(L+1)])

def cell(q,t,p,e,G):
    m=q*t//S
    if not m: return 0
    s=max(0,p-e*(S//D)*S//m-1) # outward floor, including exact divisions
    f=S*s//(G*S-(G-1)*s)
    return (m*s+(q-m)*f)//S

def arm_lower(arm,L,E,G):
    assert len(arm)==3 and arm[0][:2]==[0,0]
    q0,q1,q2=map(sum,arm); n=q0+q1+q2
    rem=low(q1+q2,n,L); aa=low(q1,q1+q2,L); bb=low(q2,q1+q2,L)
    fac=[(low(y+v,y+v+u,L),low(y,y+v,L)) for y,v,u in arm[1:]]
    es=np.arange(E+1,dtype=np.int64)
    @lru_cache(None)
    def table(i,q):
        t,p=fac[i]; out=np.full((L+1,E+1),2*S,dtype=np.int64)
        for l in range(L+1):
            js=np.arange(l+1); m=q*t[js]//S
            mm=np.maximum(m,1)[:,None]
            ss=np.maximum(0,p[l-js,None]-(es*(S//D)*S)//mm-1)
            ff=S*ss//(G*S-(G-1)*ss)
            vv=(m[:,None]*ss+(q-m)[:,None]*ff)//S
            vv[m==0,:]=0
            out[l]=vv.min(axis=0)
        return out
    out=np.full(E+1,2*S,dtype=np.int64)
    for l0 in range(L+1):
        for l1 in range(L-l0+1):
            a=table(0,int(rem[l0]*aa[l1]//S)); b=table(1,int(rem[l0]*bb[l1]//S)); r=L-l0-l1
            for e in range(E+1):
                out[e]=min(out[e],int((a[:r+1,:e+1]+b[r::-1,e::-1]).min()))
    return np.minimum.accumulate(out)

def feasible_p(k,n,b):
    if not b or k in (0,n): return F(k,n)
    C=1<<(STEP*b); j=min(k*S//n,root(k,n,1,C)+1)
    if C*n**n*j**k*(S-j)**(n-k)>=S**n*k**k*(n-k)**(n-k):
        return F(j,S)
    return F(k,n)

def upper(arm,L,B,G):
    n=sum(map(sum,arm)); cs=arm[1:]
    pp=[[feasible_p(y,y+v,b) for b in range(L+1)] for y,v,u in cs]
    best=F(1)
    for b in range(L+1):
        for j in range(9):
            h=F(0)
            for i,(y,v,u) in enumerate(cs):
                m=F(y+v,n); p=pp[i][b if i==0 else L-b]
                d=min(m*p,B*F(j if i==0 else 8-j,16))
                s=p-d/m
                h+=m*s+F(u,n)*s/(G-(G-1)*s)
            best=min(best,2*h-1)
    return best

def cert(arm,e,M,G):
    L=budget(sum(arm,[])); B=2*(1-F(root(M-e,M,1,100),S)); E=int(B*D)+4
    if not any(y+v for y,v,u in arm): return L,E,B,F(-1),F(-1)
    a=arm_lower(arm,L,E,G)
    l=max(F(-1),F(int((a+a[::-1]).min()),S)-1); u=upper(arm,L,B,G)
    assert l<=u
    return L,E,B,l,u

def tests():
    checks=0
    for n in range(1,8):
        for m in range(1,n+1):
            for y in range(m+1):
                for x in range(m+1):
                    for z in range(n-m+1):
                        for G in (1,2,4):
                            if G*z*(m-x)<x*(n-m-z): continue
                            e=(max(0,y-x)*D+n-1)//n
                            assert cell(S,m*S//n,y*S//m,e,G)*n<=S*(x+z)
                            checks+=1
    # Independent enumeration of all six loss bins and two error allocations.
    arm=[[0,0,1],[2,1,1],[1,1,2]]; L,E=3,2
    q0,q1,q2=map(sum,arm); n=q0+q1+q2
    arrays=[low(q1+q2,n,L),low(q1,q1+q2,L),low(q2,q1+q2,L)]
    for y,v,u in arm[1:]: arrays.extend([low(y+v,y+v+u,L),low(y,y+v,L)])
    def comp(k,total):
        if k==1: yield (total,); return
        for i in range(total+1):
            for tail in comp(k-1,total-i): yield (i,)+tail
    dpchecks=0
    for G in (1,2,4):
        got=arm_lower(arm,L,E,G)
        for e in range(E+1):
            best=2*S
            for a,b,c,d,f,g in comp(6,L):
                r=arrays[0][a]; qA=int(r*arrays[1][b]//S); qB=int(r*arrays[2][b]//S)
                for e1 in range(e+1):
                    best=min(best,cell(qA,int(arrays[3][c]),int(arrays[4][d]),e1,G)+cell(qB,int(arrays[5][f]),int(arrays[6][g]),e-e1,G))
            assert best==got[e]
            dpchecks+=1
    return checks,dpchecks

if __name__=='__main__':
    print('latent and DP checks',tests(),flush=True)
    fixtures=[('high',[[0,0,40],[845,37,98],[790,43,147]],8,4000),('selective',[[0,0,200],[171,9,720],[191,34,675]],4,4000),('selective x4',[[0,0,800],[684,36,2880],[764,136,2700]],16,16000),('zero-reference',[[0,0,2000]],0,4000)]
    for name,a,e,M in fixtures:
        for G in (1,4):
            L,E,B,l,u=cert(a,e,M,G)
            print(name,G,'bins',L,'error units',E,'B',float(B),'interval',float(l),float(u),'exact',l,u,flush=True)
