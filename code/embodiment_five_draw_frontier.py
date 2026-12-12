"""Exact finite-horizon frontier regression. Python >=3.9, standard library only."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import product

D = F(27, 64)
R = 1 - D*D
K = D*D/2
H3 = 1 + R/2
HM = H3 + R*R/4
H5 = H3 + 3*R*R/8
AD = [(F(0), F(0)), (F(1), F(1)), (F(5,2), H3),
      (F(13,4), HM), (F(33,8), H5)]
FIXED = [(F(0), F(0)), (F(1), F(1)), (F(3), H3), (F(5), H5)]


def hull(points):
    best = {}
    for c, g in points:
        best[c] = max(g, best.get(c, g))
    out = []
    for c, g in sorted(best.items()):
        if out and g <= out[-1][1]:
            continue
        while len(out) > 1:
            a, b = out[-2:]
            if (b[1]-a[1])*(c-b[0]) > (g-b[1])*(b[0]-a[0]):
                break
            out.pop()
        out.append((c, g))
    return out


@lru_cache(None)
def dp(n, s):
    if n == 5:
        return [(F(0), F(0))]
    gain = R**(n//2) if s == 0 else F(0)
    return hull([(F(0), F(0))] + [
        (1+(a+c)/2, gain+(b+d)/2)
        for a,b in dp(n+1,s+1) for c,d in dp(n+1,s-1)])


def count(path, mode):
    if mode == 1:
        return 1
    if mode in (3, 4):
        if path[0] == path[1]:
            return 2
        if mode == 3:
            return 3
        return 5 if sum(path[:4]) == 0 else 4
    if mode == 5:
        return 3 if abs(sum(path[:3])) == 3 else (5 if sum(path[:4]) == 0 else 4)
    raise ValueError(mode)


def sign(x):
    return (x > 0) - (x < 0)


def evaluate(d, mode):
    gain = cost = F(0)
    for path in product((-1,1), repeat=5):
        mass = F(1)
        for z in path:
            mass *= (1+z*d)/2
        n = count(path, mode)
        cost += n*mass
        gain += d*sign(sum(path[:n]))*mass/2
    return cost, gain


def interp(h, x):
    for (a,g),(b,j) in zip(h,h[1:]):
        if x <= b:
            return g+(j-g)*(x-a)/(b-a)
    return h[-1][1]


def main():
    assert dp(0,0) == AD
    assert hull([(F(0),F(0)),(F(1),F(1)),(F(2),F(1)),
                 (F(3),H3),(F(4),H3),(F(5),H5)]) == FIXED
    for i in range(-27,28):
        d = F(i,64)
        s = d*d
        w = (1-s)/2
        gains = {1:s/2, 3:s/2*(1+w), 4:s/2*(1+w+w*w),
                 5:s/2*(1+w+F(3,2)*w*w)}
        costs = {1:F(1),3:2+w,4:2+2*w+w*w,
                 5:3+F(3,2)*w+F(3,2)*w*w}
        for mode, (c,g) in zip((1,3,4,5),AD[1:]):
            assert evaluate(d,mode) == (costs[mode],gains[mode])
            assert costs[mode] <= c
            assert 0 <= gains[mode] <= F(15,8)*s/2
            assert 0 <= K*g-gains[mode] <= F(15,8)*(K-s/2)
    for i in range(501):
        x = F(i,100)
        a,f = interp(AD,x),interp(FIXED,x)
        assert a >= f
        assert (a > f) == (1 < x < 5)
    # Intermediate vertex is not the chord between 3-vote and 5-vote curtailment.
    a,g = AD[2]; c,h = AD[3]; b,j = AD[4]
    assert h > g+(j-g)*(c-a)/(b-a)
    print('Adaptive hull:', AD)
    print('Fixed hull:', FIXED)
    print('All assertions passed: 220 policy/world pairs; 501 frontier comparisons; exact DP.')


if __name__ == '__main__':
    main()
