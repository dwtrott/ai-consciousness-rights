"""Finite-sample robust policy certificate; synthetic tests only. Python 3, NumPy, SciPy."""
import numpy as np
from scipy.optimize import linprog
from math import log, sqrt


def radii(n, cells, alpha, errors, calibration_n, beta, shift):
    """Unconditional answered-error mass; shift is a justified transfer allowance."""
    assert n > 0 and cells >= 2 and 0 < alpha < 1 and 0 < beta < 1
    assert 0 <= errors <= calibration_n and 0 <= shift <= 1
    rho = min(1., sqrt((cells*log(2) + log(1/alpha))/(2*n)))
    e = (min(1., errors/calibration_n + sqrt(log(1/beta)/(2*calibration_n)) + shift)
         if calibration_n else 1.)
    return rho, e


def optimize(m, r, s, rho, e, dense=False):
    """m[i] empirical cell mass, r[i]=-1 for missing, s[i,w,k] fixed scores.
    dense=True: direct transport dual oracle; otherwise compressed counterpart.
    Returns None when uniform class positivity is not certified.
    """
    m, r, s = np.asarray(m), np.asarray(r), np.asarray(s)
    I, W, K = s.shape
    assert W >= 2 and len(m) == len(r) == I and K >= 1
    assert np.all(m >= 0) and abs(m.sum()-1) < 1e-9
    assert np.all((r >= -1) & (r < W)) and np.all(r == r.astype(int))
    assert np.all((s >= 0) & (s <= 1)) and 0 <= rho <= 1 and 0 <= e <= 1
    if min(m[r == w].sum() for w in range(W)) <= rho + e + 1e-9:
        return None
    c = ((r[:, None] != -1) & (r[:, None] != np.arange(W))).astype(float)
    block = 2+I if dense else 3+2*I
    D = K+1+W*block
    A, b = [], []
    bounds = [(0, 1)]*(K+1) + [(None, None)]*(D-K-1)
    def row(terms, rhs=0.):
        z = np.zeros(D)
        for j, v in terms:
            z[j] += v
        A.append(z); b.append(rhs)
    for w in range(W):
        L = K+1+w*block; G = L+1
        bounds[L] = bounds[G] = (0, None)
        if dense:
            u = np.arange(L+2, L+2+I)
            for i in range(I):
                for j in range(I):
                    for h in range(W):
                        terms = [(u[i], 1), (L, -c[j,h]), (G, -int(i != j))]
                        if h == w:
                            terms += [(K, 1)] + [(k, -s[j,w,k]) for k in range(K)]
                        row(terms)
        else:
            v = L+2; h = np.arange(L+3, L+3+I); u = h+I
            for j in range(I):
                row([(h[j], 1), (K, 1), (L, -c[j,w])] + [(k, -s[j,w,k]) for k in range(K)])
                row([(h[j], 1), (L, -int(r[j] == w))])
                row([(v, 1), (h[j], -1)])
                row([(u[j], 1), (h[j], -1)])
                row([(u[j], 1), (v, -1), (G, -1)])
        row([(L, e), (G, rho)] + [(u[i], -m[i]) for i in range(I)])
    obj = np.zeros(D); obj[K] = -1
    eq = np.zeros(D); eq[:K] = 1
    sol = linprog(obj, A_ub=A, b_ub=b, A_eq=[eq], b_eq=[1], bounds=bounds, method='highs')
    assert sol.success, sol.message
    return sol.x[K], sol.x[:K]


def primal_min(m, r, s, p, t, rho, e, w):
    """Independent primal adversary: transport from empirical cells to latent atoms."""
    I, W, K = s.shape
    i, j, h = np.indices((I, I, W))
    err = ((r[j] != -1) & (r[j] != h)).ravel()
    move = (i != j).ravel()
    payoff = ((h == w)*((s[:,w,:]@p)[j]-t)).ravel()
    eq = np.array([(i == a).ravel() for a in range(I)])
    sol = linprog(payoff, A_ub=[err, move], b_ub=[e,rho], A_eq=eq,
                  b_eq=m, bounds=(0,None), method='highs')
    assert sol.success, sol.message
    return sol.fun


def main():
    rng = np.random.default_rng(20261207)
    checks = primal_checks = gains = 0
    for W in (2, 3):
        for _ in range(60):
            I = 2*W+1; K = 3
            r = np.array(list(range(W))*2+[-1])
            m = rng.dirichlet(np.full(I, 4.))
            cap = min(m[r==w].sum() for w in range(W))
            rho, e = rng.uniform(0,.4,2)*cap
            # Reports are parity of the cell index; reference is validation only.
            by_report = rng.integers(0,2,(2,W,K))
            s = by_report[np.arange(I)%2]
            t,p = optimize(m,r,s,rho,e)
            td,_ = optimize(m,r,s,rho,e,dense=True)
            assert abs(t-td) < 1e-8
            checks += 1
            for w in range(W):
                assert primal_min(m,r,s,p,t,rho,e,w) >= -1e-8
                primal_checks += 1
            det = max(optimize(m,r,s[:,:,k:k+1],rho,e)[0] for k in range(K))
            assert t >= det-1e-8
            gains += t > det+1e-8
    # Analytic fixture: reference label and report coincide in two equal cells.
    # Policy 0 follows the report, policy 1 flips it. Cross-label mass <= e.
    m=np.array([.5,.5]); r=np.array([0,1]); s=np.array([[[1,0],[0,1]],[[0,1],[1,0]]])
    for rho,e in [(0,.1),(.1,.1),(.2,.1),(.25,.2),(.4,.1)]:
        ans=optimize(m,r,s,rho,e)
        if .5-rho-e <= 1e-9:
            assert ans is None
        else:
            # Worst conditional error is e/(.5-rho+e) under positivity.
            # Adding erroneous target units alone is worst; deleting correct units costs budget.
            expected=max(.5, 1-e/(.5-rho+e))
            assert abs(ans[0]-expected)<1e-8
        print('fixture',rho,e,None if ans is None else ans[0])
    # Sample-size illustration with zero observed calibration errors (not real data).
    for n in (100,1000,10000,100000):
        rho,e=radii(n,2,.025,0,n,.025,0)
        ans=optimize(m,r,s,rho,e)
        print('sample',n,rho,e,None if ans is None else ans[0])
    # Joint confidence-set containment, not a claim of empirical calibration.
    n=200; true_m=np.array([.1,.2,.3,.4]); true_e=.08
    rho,_=radii(n,4,.025,0,n,.025,0)
    counts=rng.multinomial(n,true_m,size=10000)
    err=rng.binomial(n,true_e,size=10000)
    upper=np.minimum(1,err/n+sqrt(log(40)/(2*n)))
    covered=np.sum((np.abs(counts/n-true_m).sum(axis=1)/2<=rho)&(upper>=true_e))
    print('checks',checks,'primal',primal_checks,'gains',gains,'coverage',covered,'/10000')

if __name__ == '__main__':
    main()
