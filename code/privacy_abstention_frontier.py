"""Finite transcript-channel LP oracle for the privacy/abstention frontier.
Run: python code/privacy_abstention_frontier.py (NumPy, SciPy).
The LP relaxes adaptive ordering; the analytical construction attains its bound.
"""
from itertools import combinations
from math import isclose
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import coo_matrix


def oracle(r, k, q, e, delta):
    sets = [s for s in range(1 << r) if s.bit_count() <= k]
    keys = [(j, h, s, o) for j in range(r) for h in range(2)
            for s in sets for o in range(3)]  # 2 = abstain
    p = {key: n for n, key in enumerate(keys)}
    B = len(p)
    z = {(i,j,h,s,o): B+1+n for n,(i,j,h,s,o) in enumerate(
        (i,j,h,s,o) for i,j in combinations(range(r),2)
        for h in range(2) for s in sets for o in range(3))}
    n = B+1+len(z)
    eq, ub = [], []
    for j in range(r):
        for h in range(2):
            eq.append(({p[j,h,s,o]:1 for s in sets for o in range(3)},1))
            ub.append(({p[j,h,s,2]:1 for s in sets},1-q))
            ub.append(({p[j,h,s,1-h]:1 for s in sets},e))
            row = {p[j,h,s,o]:s.bit_count() for s in sets for o in range(3)}
            row[B] = -1
            ub.append((row,0))
        for s in sets:
            if not s & (1 << j):
                for o in range(3):
                    eq.append(({p[j,0,s,o]:1,p[j,1,s,o]:-1},0))
    for i,j in combinations(range(r),2):
        for h in range(2):
            for s in sets:
                for o in range(3):
                    a,b,c = p[i,h,s,o],p[j,h,s,o],z[i,j,h,s,o]
                    ub.extend([({a:1,b:-1,c:-1},0),({a:-1,b:1,c:-1},0)])
            ub.append(({z[i,j,h,s,o]:1 for s in sets for o in range(3)},2*delta))
    def pack(rows):
        ii,jj,vv = [],[],[]
        for i,(row,_) in enumerate(rows):
            for j,v in row.items():
                if v:
                    ii.append(i); jj.append(j); vv.append(v)
        return coo_matrix((vv,(ii,jj)),shape=(len(rows),n)).tocsr(), [b for _,b in rows]
    A,b = pack(ub); E,d = pack(eq)
    c = np.zeros(n); c[B] = 1
    ans = linprog(c,A_ub=A,b_ub=b,A_eq=E,b_eq=d,bounds=(0,None),method='highs')
    if ans.status == 2:
        return None
    assert ans.success, ans.message
    return ans.fun


def main():
    checks = feasible = infeasible = 0
    max_error = 0.
    for r in range(2,5):
        for k in range(1,r+1):
            for q,e in [(1,0),(.75,0),(.75,.125),(1,.25),(.5,.25)]:
                t = max(0,q-2*e)
                threshold = (r-k)*t/(r-1)
                for delta in sorted({0.,threshold/2,threshold,(threshold+1)/2,1.}):
                    got = oracle(r,k,q,e,delta)
                    checks += 1
                    if delta < threshold-1e-9:
                        assert got is None,(r,k,q,e,delta,got)
                        infeasible += 1
                    else:
                        want = max(t,r*t-(r-1)*delta)
                        assert got is not None and isclose(got,want,abs_tol=1e-8),(r,k,q,e,delta,got,want)
                        feasible += 1
                        max_error = max(max_error,abs(got-want))
    print(dict(checks=checks,feasible=feasible,infeasible=infeasible,max_abs_error=max_error))
    for q,e in [(1,0),(.75,0),(1,.125),(.5,0)]:
        r,k=8,4; t=max(0,q-2*e)
        print(dict(r=r,k=k,q=q,e=e,min_delta=(r-k)*t/(r-1)))


if __name__ == '__main__':
    main()
