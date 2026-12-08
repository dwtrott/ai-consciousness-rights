"""Population robust policy LP; synthetic regressions. Requires numpy, scipy."""
from itertools import product
import numpy as np
from scipy.optimize import linprog


def solve_lp(c, A, b, bounds, eq, rhs):
    res = linprog(c, A_ub=A, b_ub=b, A_eq=eq, b_eq=rhs,
                  bounds=bounds, method='highs')
    if not res.success:
        raise RuntimeError(res.message)
    return res.x


def robust(ref, mass, success, error, fixed=None):
    """success[i,w,k] in [0,1]; -1 denotes missing reference.
    Rows are observable (report, reference) cells, not individual identities.
    Policies k must already be authorized and may only use deployment reports.
    Returns (value, mixture); raises if sufficient uniform positivity fails.
    """
    ref, mass, s = np.asarray(ref), np.asarray(mass), np.asarray(success)
    I, W, K = s.shape
    if (len(ref) != I or len(mass) != I or W < 2 or K < 1
            or np.any(mass < 0) or not np.isclose(mass.sum(), 1)
            or not 0 <= error <= 1 or np.any(s < 0) or np.any(s > 1)
            or np.any(~np.isin(ref, np.arange(-1, W)))):
        raise ValueError('invalid input')
    if any(mass[ref == w].sum() <= error + 1e-10 for w in range(W)):
        raise ValueError('uniform class positivity not certified')
    # Variables: mixture K, threshold t, W multipliers, W*I free cell values.
    n = K + 1 + W + W*I
    A, b = [], []
    for w in range(W):
        lam = K+1+w
        for i in range(I):
            u = K+1+W+w*I+i
            # u <= s_iw(p)-t + lambda * cost(assign w)
            row = np.zeros(n); row[u] = 1; row[:K] = -s[i,w]
            row[K] = 1; row[lam] = -int(ref[i] >= 0 and ref[i] != w)
            A.append(row); b.append(0)
            # u <= lambda * minimum cost(assign any non-w label)
            row = np.zeros(n); row[u] = 1; row[lam] = -int(ref[i] == w)
            A.append(row); b.append(0)
        row = np.zeros(n); row[lam] = error
        row[K+1+W+w*I:K+1+W+(w+1)*I] = -mass
        A.append(row); b.append(0)
    eq = np.zeros((1,n)); eq[0,:K] = 1
    c = np.zeros(n); c[K] = -1
    pb = [(0,1)]*K if fixed is None else [(float(k==fixed),)*2 for k in range(K)]
    z = solve_lp(c,A,b,pb+[(0,1)]+[(0,None)]*W+[(None,None)]*(W*I),eq,[1])
    return z[K], z[:K]


def exhaustive(ref, success, budget):
    """Independent finite-frame oracle: one equal-mass unit per row.
    Integer budget. The continuous assignment polytope is integral after
    scaling by frame size (unit row simplices cut by an integer 0/1 budget).
    """
    I,W,K = success.shape
    A=[]; worlds=0
    for labels in product(range(W), repeat=I):
        if sum(r>=0 and r!=w for r,w in zip(ref,labels)) > budget:
            continue
        worlds+=1
        for w in range(W):
            mask=np.array(labels)==w
            assert mask.any()
            A.append(np.r_[-success[mask,w,:].mean(axis=0),1])
    z=solve_lp(np.r_[np.zeros(K),-1],A,np.zeros(len(A)),[(0,1)]*(K+1),
               [np.r_[np.ones(K),0]],[1])
    return z[-1], worlds


def main():
    rng=np.random.default_rng(20261207)
    # Three worlds, one identical deployment report, each policy misses one world.
    s=np.broadcast_to(1-np.eye(3),(6,3,3)).copy()
    v,p=robust([0,0,1,1,2,2],np.ones(6)/6,s,1/6)
    assert abs(v-2/3)<1e-8 and np.max(abs(p-1/3))<1e-8
    assert all(abs(robust([0,0,1,1,2,2],np.ones(6)/6,s,1/6,k)[0])<1e-8 for k in range(3))
    games=worlds=improved=0; example=None
    for W in (2,3):
        for missing in (0,1):
            ref=np.repeat(np.arange(W),2).tolist()+[-1]*missing
            I=len(ref); mass=np.ones(I)/I
            for budget in (0,1):
                for _ in range(30):
                    # Two possible deployment reports; reference not an input to policies.
                    reports=rng.integers(0,2,size=I)
                    s=rng.integers(0,2,size=(2,W,3))[reports]
                    v,p=robust(ref,mass,s,budget/I)
                    oracle,n=exhaustive(ref,s,budget)
                    assert abs(v-oracle)<1e-8,(v,oracle)
                    det=max(robust(ref,mass,s,budget/I,k)[0] for k in range(3))
                    assert v+1e-8>=det
                    games+=1; worlds+=n
                    if v>det+1e-8:
                        improved+=1
                        if example is None and budget and missing and det>1e-8:
                            example=(ref,reports.tolist(),s.tolist(),v,det,p.tolist())
    try:
        robust([0,1],[.5,.5],np.ones((2,2,1)),.5)
    except ValueError:
        pass
    else:
        raise AssertionError('positivity guard failed')
    print('games',games,'latent assignments',worlds,'strict mixture gains',improved)
    print('example',example)


if __name__=='__main__':
    main()
