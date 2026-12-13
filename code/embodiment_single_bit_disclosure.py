"""Synthetic one-bit disclosure: exact identities and floating-point diagnostics.
Run python3 code/embodiment_single_bit_disclosure.py (NumPy/SciPy needed only for diagnostics).
"""
from fractions import Fraction as F
from itertools import product


def exact_checks():
    checks = strict = 0
    for n in (1, 2, 3):
        xs = list(product((0, 1), repeat=n))
        for mask in range(1 << len(xs)):
            ws = [(mask >> i) & 1 for i in range(len(xs))]
            for r in (F(1, 4), F(1, 2), F(3, 4)):
                probs = [r**sum(x) * (1-r)**(n-sum(x)) for x in xs]
                W = sum(v*w for v, w in zip(probs, ws))
                D = sum(v*w*(sum(x)-n*r)/(r*(1-r))
                        for v, w, x in zip(probs, ws, xs))
                for f, j in ((F(0), F(1)), (F(1, 10), F(9, 10)),
                             (F(2, 5), F(3, 5)), (F(1, 2), F(1, 2))):
                    eta = j-f
                    t = f+eta*r
                    joint = sum(v*w*(f+eta*F(sum(x), n))
                                for v, w, x in zip(probs, ws, xs))
                    W1, W0 = joint/t, (W-joint)/(1-t)
                    assert W1-W0 == eta*r*(1-r)*D/(n*t*(1-t))
                    assert (1-t)*W0+t*W1 == W
                    m, p = F(2, 7), F(3, 11)
                    T = m*p/(m+p)
                    loss = lambda w: max(m*(1-w), p*w)
                    risk = (1-t)*loss(W0)+t*loss(W1)
                    assert risk >= loss(W)
                    if W1 <= W0:
                        bound = min(m*t, p*(1-t))*(W0-W1)
                    else:
                        bound = min(p*t, m*(1-t))*(W1-W0)
                    assert risk >= T+bound
                    strict += risk > loss(W)
                    checks += 1
    # Known public coordinate 1 is independent of the decision based on coordinate 2.
    # An unlabelled uniformly selected coordinate is not.
    r = F(1, 2)
    xs = list(product((0, 1), repeat=2))
    W = sum(F(1-x[1], 4) for x in xs)
    known_joint = sum(F((1-x[1])*x[0], 4) for x in xs)
    random_joint = sum(F((1-x[1])*sum(x), 8) for x in xs)
    assert known_joint == r*W
    assert random_joint/r-(W-random_joint)/(1-r) == -F(1, 2)
    print(f'exact policy/rate/channel cases={checks}; strict Jensen cases={strict}')


def diagnostics():
    import numpy as np
    from scipy.optimize import brentq, minimize_scalar
    from scipy.stats import binom
    e = .1
    qm, qp = (7-np.sqrt(17))/16, (7+np.sqrt(17))/16
    def d(q):
        return q*(1-q)**2*(2*q-1)/20
    def dp(q):
        return (1-q)*(-8*q*q+7*q-1)/20
    def m(r):
        return max(0, -d(np.clip(qm, max(0, r-e), min(1, r+e))))
    def p(r):
        return max(0, d(np.clip(qp, max(0, r-e), min(1, r+e))))
    r = brentq(lambda x: -dp(x-e)*p(x)**2+dp(x+e)*m(x)**2,
               .49, .51, xtol=1e-15)
    M, P = m(r), p(r)
    T, w = M*P/(M+P), M/(M+P)
    g = -T*dp(r-e)/M**2
    print('contact', r, M, P, T, w, g)
    s = np.arange(31)
    base = np.where(s <= 15, 1, np.where(s == 16, .1831317649999, .0101536103147))
    def W(x):
        return np.dot(base, binom.pmf(s, 30, x))
    def D(x):
        return 30*np.dot(np.diff(base), binom.pmf(s[:-1], 29, x))
    grid = np.linspace(0, 1, 1001)
    for f, eta in ((0, 1), (.1, .8), (.4, .2), (.5, 0)):
        t = f+eta*r
        delta = eta*r*(1-r)*g/(t*(1-t))
        C = min(M*t, P*(1-t))*abs(delta)
        b = t*delta if M*t <= P*(1-t) else -(1-t)*delta
        a0 = 1 if b >= 0 else 0
        theta = abs(b)/abs(a0-w)
        print('channel', f, eta, 'limit', C, 'shift', b, 'theta', theta)
        for n in (100, 300, 1000, 3000, 10000):
            def risk(x):
                u = f+eta*x
                U = (1-theta/n)*W(x)+theta/n*a0
                cov = eta*x*(1-x)*(1-theta/n)*D(x)/n
                v0 = U-cov/(1-u) if u < 1 else U
                v1 = U+cov/u if u > 0 else U
                return (1-u)*max(m(x)*(1-v0), p(x)*v0)+u*max(m(x)*(1-v1), p(x)*v1)
            vals = np.array([risk(x) for x in grid])
            candidates = [max(vals), risk(r)]
            for i in np.where((vals[1:-1] >= vals[:-2]) & (vals[1:-1] >= vals[2:]))[0]+1:
                z = minimize_scalar(lambda x: -risk(x), bounds=(grid[i-1], grid[i+1]),
                                    method='bounded', options={'xatol': 1e-14})
                candidates.append(-z.fun)
            print(n, n*(max(candidates)-T))
    print('Floating-point candidate diagnostics only; not a finite-n optimum or continuous certificate.')


if __name__ == '__main__':
    exact_checks()
    diagnostics()
