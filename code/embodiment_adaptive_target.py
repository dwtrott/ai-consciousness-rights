"""Exact rational negative controls for a transcript-selected target.
Run with Python 3, without -O; no dependencies or real data.
"""
from fractions import Fraction as F
from math import comb


def d(q):
    return q * (1-q)**2 * (2*q-1) / 20


def worst(m, p, w):
    return max(m*(1-w), p*w)


r = F(1, 2)
m, p = -d(F(2, 5)), d(F(3, 5))
assert (m, p) == (F(144, 100000), F(96, 100000))
assert m*p/(m+p) == F(9, 15625)
# Earlier exact policy: w=1 for s<=15, alpha at 16, beta above 16.
# Use deliberately loose upper bounds alpha<.184 and beta<.011 from
# the previously certified coefficient enclosure, not rounded equalities.
probs = [F(comb(30, s), 2**30) for s in range(31)]
assert sum(probs) == 1
low = sum(probs[s] * (p if s <= 15 else
                       m*(1-F(184, 1000) if s == 16 else 1-F(11, 1000)))
          for s in range(31))
assert low == F(7548492391977, 6710886400000000)
assert low > F(11248, 10**7)
# No-sampling optimum G=sqrt(17)/4335; exact bracket by squaring.
glo, ghi = F(9511, 10**7), F(9512, 10**7)
assert (4335*glo)**2 < 17 < (4335*ghi)**2
assert low > ghi
# Independent Jensen control, with exact arithmetic on a rational grid.
checks = strict = 0
for m0 in (F(1, 10), F(2, 5), F(1)):
    for p0 in (F(1, 10), F(2, 5), F(1)):
        for a in range(11):
            for b in range(11):
                for j in range(11):
                    u, v, t = F(a, 10), F(b, 10), F(j, 10)
                    adaptive = t*worst(m0,p0,u)+(1-t)*worst(m0,p0,v)
                    fixed = worst(m0,p0,t*u+(1-t)*v)
                    assert adaptive >= fixed
                    checks += 1
                    strict += adaptive > fixed
print('Jensen comparisons:', checks, 'strict:', strict)
print('30-trial adaptive lower bound:', low, float(low))
print('no-sampling optimum bracket:', float(glo), float(ghi))
