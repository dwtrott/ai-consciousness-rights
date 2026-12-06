"""Exact-rational checks for ACR-001. Run: python3 code/check_bounds.py."""
from fractions import Fraction as F
from itertools import product

def bounds(v, a, hv, ha, ho, cost):
    assert 0 <= v <= 1 and 0 <= a <= 1
    assert 0 <= ho <= min(hv, ha) and cost >= 0
    low_overlap, high_overlap = max(0, v+a-1), min(v,a)
    return hv*v+ha*a-ho*high_overlap-cost, hv*v+ha*a-ho*low_overlap-cost

def payoff(v, a, overlap, hv, ha, ho, cost):
    q = (1-v-a+overlap, v-overlap, a-overlap, overlap)
    assert min(q) >= 0 and sum(q) == 1
    d = (-cost, hv-cost, ha-cost, hv+ha-ho-cost)
    return sum(p*x for p,x in zip(q,d))

def regret(interval):
    low, high = interval
    return max(0,-low), max(0,high)

def main():
    grid = [F(i, 10) for i in range(11)]
    count = 0
    for v,a,hv,ha,ho,cost in product(grid,grid,[F(1),F(2)],[F(1),F(2)],[F(0),F(1)],[F(0),F(1,2)]):
        values = [payoff(v,a,t,hv,ha,ho,cost) for t in grid if max(0,v+a-1)<=t<=min(v,a)]
        assert bounds(v,a,hv,ha,ho,cost) == (min(values),max(values))
        count += 1
    v,a = F(1,5),F(2,5)
    for c,expected in [(F(1,2),(F(-1,10),F(1,10))),(F(1,10),(F(3,10),F(1,2))),(F(7,10),(F(-3,10),F(-1,10)))]:
        result = bounds(v,a,1,1,1,c)
        assert result == expected
        print("cost",c,"bounds",result,"regrets",regret(result))
    assert payoff(v,a,v*a,1,1,1,F(1,2)) == F(1,50)
    # Check interval corners for arbitrary rectangular marginal subsets on the grid.
    for v0,v1 in [(F(0),F(1)),(F(1,10),F(3,10)),(F(6,10),F(9,10))]:
        for a0,a1 in [(F(0),F(1)),(F(2,10),F(5,10)),(F(7,10),F(8,10))]:
            vals = [bounds(v,a,2,1,1,F(1,2)) for v,a in product(grid,grid) if v0<=v<=v1 and a0<=a<=a1]
            assert min(x[0] for x in vals) == bounds(v0,a0,2,1,1,F(1,2))[0]
            assert max(x[1] for x in vals) == bounds(v1,a1,2,1,1,F(1,2))[1]
    print(f"Passed {count} fixed-marginal grid cases, 9 rectangle cases, and synthetic examples.")

if __name__ == "__main__":
    main()
