"""Zero-error privacy/coverage LP; Python 3.10+, NumPy, SciPy."""
from itertools import combinations
import random
import numpy as np
from scipy.optimize import linprog


def solve(allowed, costs, weights, delta, budget, floors, objective, full=False):
    # allowed[j] contains masks including zero; costs[j] is mask -> nonnegative cost.
    r = len(allowed)
    sets = sorted(set().union(*allowed))
    ids, rows, rhs = {}, [], []

    def var(key):
        if key not in ids:
            ids[key] = len(ids)
        return ids[key]

    def row(terms, bound):
        d = {}
        for i, c in terms:
            d[i] = d.get(i, 0) + c
        rows.append(d)
        rhs.append(bound)

    p = {(j, s, 1): var(('p', j, s, 1)) for j in range(r)
         for s in allowed[j] if s & (1 << j)}
    if full:
        p.update({(j, s, 0): var(('p', j, s, 0)) for j in range(r) for s in allowed[j]})
    q = [[(v, 1) for (i, s, o), v in p.items() if i == j and o] for j in range(r)]
    for j in range(r):
        norm = [(v, 1) for (i, s, o), v in p.items() if i == j]
        row(norm, 1)
        if full:
            row([(v, -c) for v, c in norm], -1)
        row([(v, -c) for v, c in q[j]], -floors[j])
    row([(v, weights[j] * costs[j][s]) for (j, s, o), v in p.items()], budget)
    for i, j in combinations(range(r), 2):
        if full:
            absolute = []
            for s in sets:
                for o in (0, 1):
                    u = var(('abs', i, j, s, o))
                    absolute.append((u, 1))
                    diff = [(p[k, s, o], c) for k, c in ((i, 1), (j, -1)) if (k, s, o) in p]
                    row(diff + [(u, -1)], 0)
                    row([(v, -c) for v, c in diff] + [(u, -1)], 0)
            row(absolute, 2 * delta[i, j])
        else:
            overlap = []
            for s in sets:
                if (i, s, 1) in p and (j, s, 1) in p:
                    m = var(('overlap', i, j, s))
                    overlap.append((m, -1))
                    row([(m, 1), (p[i, s, 1], -1)], 0)
                    row([(m, 1), (p[j, s, 1], -1)], 0)
            row(q[i] + overlap, delta[i, j])
            row(q[j] + overlap, delta[i, j])
    t = var(('floor',))
    row([(t, 1)], 1)
    if objective == 'floor':
        for terms in q:
            row([(t, 1)] + [(v, -c) for v, c in terms], 0)
        obj = [(t, -1)]
    else:
        obj = [(v, -weights[j]) for j, terms in enumerate(q) for v, _ in terms]
    A = np.zeros((len(rows), len(ids)))
    c = np.zeros(len(ids))
    for n, d in enumerate(rows):
        for v, a in d.items():
            A[n, v] = a
    for v, a in obj:
        c[v] += a
    res = linprog(c, A_ub=A, b_ub=rhs, bounds=(0, None), method='highs')
    if res.status == 2:
        return None
    assert res.success, res.message
    coverage = [sum(res.x[v] for v, _ in terms) for terms in q]
    return -res.fun, coverage


def instance(allowed, unit_cost, delta, budget, floors, objective):
    r = len(allowed)
    costs = [{s: sum(unit_cost[k] for k in range(r) if s & (1 << k)) for s in a} for a in allowed]
    weights = [1 / r] * r
    ds = {(i, j): delta for i, j in combinations(range(r), 2)} if isinstance(delta, (int, float)) else delta
    args = (allowed, costs, weights, ds, budget, floors, objective)
    a, b = solve(*args), solve(*args, full=True)
    assert (a is None) == (b is None), (args, a, b)
    if a is not None:
        assert abs(a[0] - b[0]) < 1e-8, (args, a, b)
    return a, b


def main():
    star = [set((0, 1, 2, 4, 3, 5)) for _ in range(3)]
    a, _ = instance(star, [1, 1, 1], .25, 3, [0]*3, 'mean')
    b, _ = instance(star, [1, 1, 1], .25, 3, [0]*3, 'floor')
    assert np.allclose(a[1], [.5, .25, .25]) and abs(a[0] - 1/3) < 1e-8
    assert abs(b[0] - .25) < 1e-8
    print('star mean / floor:', a, b)
    small = [{0, 1, 2}, {0, 1, 2}]
    a, _ = instance(small, [1, 4], .5, .25, [0, 0], 'mean')
    b, _ = instance(small, [1, 4], .5, .25, [0, 0], 'floor')
    assert np.allclose(a[1], [.5, 0]) and np.allclose(b[1], [.1, .1])
    print('cost mean / floor:', a, b)
    rng = random.Random(20261208)
    feasible = infeasible = 0
    gap = 0.0
    for _ in range(80):
        r = rng.choice([2, 3, 4])
        allowed = []
        for j in range(r):
            maximal = [rng.randrange(1 << r) for _ in range(r+1)]
            allowed.append({s for s in range(1 << r) if any(s & m == s for m in maximal)})
        costs = [rng.randint(1, 5) for _ in range(r)]
        delta = {(i, j): rng.choice([0, .25, .5, 1]) for i, j in combinations(range(r), 2)}
        budget = rng.choice([0, .25, 1, 3, 10])
        floors = [rng.choice([0, 0, .125, .5]) for _ in range(r)]
        for obj in ('mean', 'floor'):
            a, b = instance(allowed, costs, delta, budget, floors, obj)
            if a is None:
                infeasible += 1
            else:
                feasible += 1
                gap = max(gap, abs(a[0] - b[0]))
    print('seeded comparisons:', feasible+infeasible, 'feasible:', feasible,
          'infeasible:', infeasible, 'max objective gap:', gap)


if __name__ == '__main__':
    main()
