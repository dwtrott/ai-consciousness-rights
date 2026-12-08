"""Synthetic regression: python code/tree_welfare_bounds.py (NumPy, SciPy)."""
from itertools import product
from fractions import Fraction as F
import numpy as np
from scipy.optimize import linprog


def lower_tree(p, edges, selected):
    """edges: list of (i,j,P(X_i=X_j=1)); forest only, exact data assumed."""
    n = len(p)
    assert n and all(0 <= a <= 1 for a in p)
    assert set(selected) <= set(range(n))
    parent = list(range(n))
    def root(i):
        while parent[i] != i:
            i = parent[i]
        return i
    for i,j,q in edges:
        assert 0 <= i < n and 0 <= j < n and root(i) != root(j)
        assert max(0,p[i]+p[j]-1)-1e-12 <= q <= min(p[i],p[j])+1e-12
        parent[root(i)] = root(j)
    d = 1+n+len(edges)
    rows, rhs = [], []
    def cap(coeff, upper):
        a = np.zeros(d)
        for idx,val in coeff.items():
            a[idx] = val
        rows.extend([a,-a]); rhs.extend([upper,0])
    for i,pi in enumerate(p):
        cap({i+1:1},pi)
        cap({0:1,i+1:-1},1-pi)
    for e,(i,j,q) in enumerate(edges):
        a,b,z = i+1,j+1,1+n+e
        cap({z:1},q)
        cap({a:1,z:-1},p[i]-q)
        cap({b:1,z:-1},p[j]-q)
        cap({0:1,a:-1,b:-1,z:1},1-p[i]-p[j]+q)
    bounds = [(0,1)]+[(0,0) if i in selected else (0,None) for i in range(n)]+[(0,None)]*len(edges)
    c = np.zeros(d); c[0] = -1
    r = linprog(c,A_ub=rows,b_ub=rhs,bounds=bounds,method='highs')
    assert r.success, r.message
    return 1+r.fun


def atom_lower(p, edges, selected):
    X = np.array(list(product([0,1],repeat=len(p))))
    A = np.vstack([np.ones(len(X)),X.T,*[X[:,i]*X[:,j] for i,j,q in edges]])
    c = np.any(X[:,list(selected)],axis=1).astype(float)
    r = linprog(c,A_eq=A,b_eq=[1,*p,*[q for i,j,q in edges]],bounds=(0,None),method='highs')
    assert r.success, r.message
    return r.fun


def main():
    rng = np.random.default_rng(146)
    queries = 0
    for n in range(1,7):
        X = np.array(list(product([0,1],repeat=n)))
        for case in range(12):
            w = rng.multinomial(8,np.ones(len(X))/len(X))/8
            p = w@X
            edges = []
            for j in range(1,n):
                if case%3==0 and j%2==0: continue
                i = int(rng.integers(j))
                edges.append((i,j,w@(X[:,i]*X[:,j])))
            for mask in range(1<<n):
                T = {i for i in range(n) if mask>>i&1}
                l = lower_tree(p,edges,T)
                assert abs(l-atom_lower(p,edges,T))<1e-8
                queries += 1
                if len(T)==n:
                    assert abs(l-max([*p,*[p[i]+p[j]-q for i,j,q in edges]]))<1e-8
    # Unselected node can force disjoint selected events.
    assert abs(lower_tree([.5]*3,[(0,1,.5),(1,2,0)],{0,2})-1)<1e-8
    # Exact rational witnesses for the non-submodularity example.
    p = [F(4,8),F(5,8),F(4,8),F(2,8)]
    qs = [F(2,8),F(2,8),F(1,8)]
    witnesses = [({'0000':1,'0100':2,'0101':1,'1010':1,'1011':1,'1110':2},[{0,2},{0,2,3}],[F(1,2),F(5,8)]),
                 ({'0010':1,'0100':3,'1001':1,'1011':1,'1110':2},[{0,3}],[F(1,2)])]
    for counts,sets,values in witnesses:
        assert sum(counts.values())==8
        assert [sum(F(c,8) for x,c in counts.items() if x[i]=='1') for i in range(4)]==p
        assert [sum(F(c,8) for x,c in counts.items() if x[i:i+2]=='11') for i in range(3)]==qs
        for T,val in zip(sets,values):
            assert sum(F(c,8) for x,c in counts.items() if any(x[i]=='1' for i in T))==val
            assert abs(lower_tree(list(map(float,p)),[(i,i+1,float(q)) for i,q in enumerate(qs)],T)-float(val))<1e-8
    assert F(1,2)+F(1,2)<F(1,2)+F(5,8)
    print(f'Passed {queries} full-atom comparisons, 72 all-vertex checks, path fixture and exact rational witnesses.')

if __name__=='__main__':
    main()
