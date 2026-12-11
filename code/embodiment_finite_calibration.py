"""Small-cube finite-sample minimax regret; Python 3, NumPy, SciPy.
Run directly for deterministic synthetic regression. No live-agent data.
"""
from itertools import product
from math import log, sqrt
import numpy as np
from scipy.optimize import linprog


def cube(t):
    k = len(t)
    assert 1 <= k <= 4 and all(0 < x <= 1 for x in t)
    n = 1 << k
    chi = np.array([[(-1)**((s & x).bit_count()) for x in range(n)]
                    for s in range(n)], dtype=float)
    w = np.array([np.prod([t[i] for i in range(k) if s & (1 << i)])
                  for s in range(n)])
    C = (chi.T * w) @ chi / n  # P(Y=y | H=+1,X=x)
    D = C[:n//2] - C[np.arange(n//2) ^ (n-1)]  # doubled signed mass
    return chi, w, D


def bounds(t, records):
    """records: mask -> (observed noisy moment estimate, radius).
    Return conservative spectral cap and confidence-polytope inequalities.
    """
    chi, w, D = cube(t)
    n = len(w)
    A, b = [], []
    lo_energy, known_var = 0., 0.
    B = 1.
    missing = []
    for s in range(1, n):
        odd = s.bit_count() % 2
        if s not in records:
            if odd:
                missing.append(w[s])
            else:
                B += 1.
            continue
        center, radius = records[s]
        assert radius >= 0
        l, u = max(-w[s], center-radius), min(w[s], center+radius)
        if l > u:
            raise ValueError('inconsistent individual moment interval')
        row = w[s] * chi[s]
        A.extend([row, -row]); b.extend([u, -l])
        if odd:
            lo_energy += (max(0., l, -u)/w[s])**2
            known_var += ((u-l)/2)**2
        else:
            B += (max(abs(l), abs(u))/w[s])**2
    A = np.array(A).reshape(-1, n); b = np.array(b)
    cap = min(.5, .5*sqrt(max(missing, default=0.)**2 *
                          max(0., B-lo_energy) + known_var))
    return cap, A, b, D


def solve(t, records):
    """Dualized robust LP; independently separate every oracle afterward.
    Raises on empty confidence set; no silent projection or certification.
    """
    cap, A, b, D = bounds(t, records)
    m, n = D.shape
    L = len(b)
    opts = dict(method='highs')
    kw = dict(A_ub=A if L else None, b_ub=b if L else None,
              A_eq=np.ones((1,n)), b_eq=[1.], bounds=(0,None), **opts)
    if not linprog(np.zeros(n), **kw).success:
        raise ValueError('empty or unsolved confidence set')
    H = np.array(list(product([-1.,1.], repeat=m)))
    N = m+1+len(H)*(L+1)
    rows, rhs = [], []
    for i,h in enumerate(H):
        start = m+1+i*(L+1)
        for x in range(n):
            row = np.zeros(N); row[:m] = -D[:,x]
            row[start:start+L] = -A[:,x]; row[start+L] = -1
            rows.append(row); rhs.append(-h @ D[:,x])
        row = np.zeros(N); row[m] = -2
        row[start:start+L] = b; row[start+L] = 1
        rows.append(row); rhs.append(0.)
    c = np.zeros(N); c[m] = 1
    res = linprog(c, A_ub=rows, b_ub=rhs,
                  bounds=[(-1,1)]*m+[(0,.5)]+([(0,None)]*L+[(None,None)])*len(H), **opts)
    if not res.success:
        raise RuntimeError(res.message)
    g = res.x[:m]
    worst = 0.
    for h in H:  # independent primal support LP
        check = linprog(-(h-g) @ D, **kw)
        if not check.success:
            raise RuntimeError(check.message)
        worst = max(worst, -check.fun/2)
    assert abs(worst-res.fun) < 2e-7 and worst <= cap+2e-7
    return worst, cap, g, len(H)


def radius(n, M, alpha=.05):
    return min(2., sqrt(2*log(2*M/alpha)/n))


def main():
    cases = supports = 0
    for t in [(.25,.5),(.5,.5),(.5,.8),(1.,1.)]:
        for e in [0.,.03,.1,.3,1.]:
            v, cap, _, h = solve(t, {1:(0,e),2:(0,e),3:(0,0)})
            assert abs(v-min(max(t),e)/2) < 2e-7
            cases += 1; supports += h
    for n in [100,1000,10000,100000]:
        r = radius(n,6)
        rec = {s:(0,r) for s in [1,2,3,4,5,6]}
        v, cap, _, h = solve((.5,)*3, rec)
        print('N per moment',n,'radius',round(r,6),'LP',round(v,6),'spectral',round(cap,6))
        cases += 1; supports += h
    rng = np.random.default_rng(610)
    for _ in range(60):
        t = tuple(rng.choice([.25,.5,.75,1.], size=3))
        chi,w,_ = cube(t)
        q = rng.dirichlet(np.ones(8))
        rec = {}
        for s in range(1,8):
            if rng.random() < .7:
                r = float(rng.choice([0.,.025,.1,.3]))
                mu = w[s]*(chi[s] @ q)
                rec[s] = (mu+r*rng.uniform(-1,1),r)
        _,_,_,h = solve(t,rec)
        cases += 1; supports += h
    try:
        solve((.5,.5), {1:(.5,0),2:(.5,0),3:(-.25,0)})
        raise AssertionError('empty set accepted')
    except ValueError:
        pass
    print('passed',cases,'feasible cases;',supports,'primal support checks; empty-set rejection passed')


if __name__ == '__main__':
    main()
