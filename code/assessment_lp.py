"""Sharp operational assessment bounds; synthetic examples only.
Run: python code/assessment_lp.py (requires numpy and scipy).
"""
from itertools import product
from math import log, sqrt
import numpy as np
from scipy.optimize import linprog


def bands(counts, alpha):
    """Simultaneous Hoeffding bands for a fixed exhaustive pattern alphabet."""
    n = sum(counts.values())
    if not n or not 0 < alpha < 1 or min(counts.values()) < 0:
        raise ValueError('invalid sample')
    r = sqrt(log(2 * len(counts) / alpha) / (2 * n))
    return {s: (max(0, k/n-r), min(1, k/n+r)) for s, k in counts.items()}


def calibration_caps(samples, alpha, transfer):
    """Independent reference-calibrated units; errors among answered units."""
    if not 0 < alpha < 1 or len(samples) != len(transfer) or not samples:
        raise ValueError('invalid calibration')
    out = []
    for (errors, answered), delta in zip(samples, transfer):
        if not 0 <= errors <= answered or not 0 <= delta <= 1:
            raise ValueError('invalid calibration count or allowance')
        out.append(min(1, errors/answered + sqrt(log(len(samples)/alpha)/(2*answered)) + delta) if answered else 1.)
    return out


def solve(bounds, caps, decision):
    """Pattern -> mass interval, per-source conditional-on-answer error cap.
    '-' means abstention; a correct partial reference can be another source with cap 0.
    Decision returns '0', '1', or '-'. Bounds must include all possible patterns.
    """
    patterns = sorted(bounds)
    if not patterns or any(len(s) != len(caps) or set(s)-set('01-') for s in patterns):
        raise ValueError('bad alphabet')
    if any(not 0 <= l <= u <= 1 for l, u in bounds.values()) or any(not 0 <= e <= 1 for e in caps):
        raise ValueError('bad bounds')
    atoms = list(product(patterns, '01'))
    m = len(atoms)
    A, b = [], []
    def vec(fn): return np.array([float(fn(s,h)) for s,h in atoms])
    def add(row, rhs): A.append(row); b.append(rhs)
    for s, (l,u) in bounds.items():
        row = vec(lambda t,h: t == s)
        add(row,u); add(-row,-l)
    for j,e in enumerate(caps):
        add(vec(lambda s,h: (s[j] != h)-e if s[j] != '-' else 0),0)
    A, b = np.array(A), np.array(b)
    ones = np.ones(m)
    def opt(c):
        r = linprog(c, A_ub=A,b_ub=b,A_eq=[ones],b_eq=[1],bounds=(0,None),method='highs')
        if r.status == 2: return None
        if not r.success: raise RuntimeError(r.message)
        return r
    if opt(np.zeros(m)) is None: return {'status':'infeasible'}
    def interval(c): return (float(opt(c).fun), float(-opt(-c).fun))
    labels = {s: decision(s) for s in patterns}
    if any(v not in '01-' or len(v) != 1 for v in labels.values()): raise ValueError('bad decision')
    cover = vec(lambda s,h: labels[s] != '-')
    wrong = vec(lambda s,h: labels[s] != '-' and labels[s] != h)
    C = interval(cover)
    result = {'status':'feasible','prevalence':interval(vec(lambda s,h: h == '1')),
              'coverage':C,'false_mass':interval(wrong),'risk':None}
    # With uniform positive coverage, Charnes-Cooper is bijective:
    # z=p/(cover.p), t=1/(cover.p). Avoid near-zero denominators numerically.
    if C[0] <= 1e-9: return result
    AA = np.column_stack((A,-b))
    EE = np.vstack((np.r_[ones,-1],np.r_[cover,0]))
    def ratio(sign):
        r = linprog(np.r_[sign*wrong,0],A_ub=AA,b_ub=np.zeros(len(b)),
                    A_eq=EE,b_eq=[0,1],bounds=(0,None),method='highs')
        if not r.success: raise RuntimeError(r.message)
        return float(sign*r.fun)
    result['risk'] = (ratio(1),ratio(-1))
    return result


def exact(q): return {s:(v,v) for s,v in q.items()}


def union(results):
    """Extremal envelope, not a claim that intermediate values are possible."""
    good = [r for r in results if r['status']=='feasible']
    if not good: return {'status':'infeasible'}
    def span(k): return (min(r[k][0] for r in good),max(r[k][1] for r in good))
    return {'status':'feasible','feasible_scenarios':len(good),
            **{k:span(k) for k in ('prevalence','coverage','false_mass')},
            'risk':span('risk') if all(r['risk'] is not None for r in good) else None}


def main():
    def near(a,b): np.testing.assert_allclose(a,b,atol=1e-8,rtol=0)
    unanimous = lambda s:s[0] if s[0]==s[1]==s[2] else '-'
    # Two independent roots with 10% errors, first root duplicated; balanced H.
    q = {'000':.41,'001':.09,'110':.09,'111':.41}
    d = solve(exact(q),[.1]*3,unanimous)
    near(d['coverage'],(.82,.82)); near(d['risk'],(0,.01/.82))
    print('full patterns duplicate',d)
    # A reviewer is perfect WHEN answering; no extrapolation to missing cases.
    a = solve(exact({'0':.4,'1':.1,'-':.5}),[0],lambda s:s)
    near(a['prevalence'],(.1,.6)); near(a['risk'],(0,0))
    print('perfect selective reviewer',a)
    # Unknown which dissenting source has defensible calibration; no averaging.
    q = exact({'01':.5,'10':.5})
    x = solve(q,[.1,1],lambda s:s[0]); y = solve(q,[1,.1],lambda s:s[0])
    near(x['risk'],(0,.1)); near(y['risk'],(.9,1))
    near(union([x,y])['risk'],(0,1))
    assert solve(q,[.1,.1],lambda s:s[0])['status']=='infeasible'
    print('uncertain provenance',x['risk'],y['risk'],union([x,y])['risk'])
    # Positive reference labels on 20% of units in the abstention stratum.
    q = exact({'0-':.4,'1-':.1,'-1':.2,'--':.3})
    d = solve(q,[0,0],lambda s:s[0]); near(d['prevalence'],(.3,.6))
    print('partial reference',d)
    # All possible patterns, including unobserved patterns. Deterministic synthetic counts.
    for n in (100,1000,10000):
        q = bands({'0':4*n//10,'1':n//10,'-':n//2},.025)
        cap = calibration_caps([(0,n)],.025,[0])[0]
        d = solve(q,[cap],lambda s:s)
        print('finite sample sensitivity',n,cap,d)
        assert d['prevalence'][0]<=.1 and d['prevalence'][1]>=.6
        near(d['risk'],(0,cap))
    # Known synthetic sampling law, independent target and calibration draws.
    # Check simultaneous region containment, not empirical AI accuracy.
    rng = np.random.default_rng(20261206)
    covered = 0
    for _ in range(10000):
        k = rng.multinomial(200,[.4,.1,.5])
        q = bands(dict(zip('01-',k)),.025)
        answered = rng.binomial(200,.5)
        errors = rng.binomial(answered,.05)
        cap = calibration_caps([(errors,answered)],.025,[0])[0]
        covered += all(q[s][0]<=v<=q[s][1] for s,v in zip('01-',(.4,.1,.5))) and cap>=.05
    print('simultaneous region containment',covered,'of 10000 synthetic draws')
    z = solve({'0':(0,1),'-':(0,1)},[0],lambda s:s)
    near(z['coverage'],(0,1)); assert z['risk'] is None
    # Compare sharp prevalence against the previous two-reviewer closed form.
    checks=0
    for a,b,c,d in product(range(5),repeat=4):
        if a+b+c+d!=4: continue
        q=exact(dict(zip(('00','01','10','11'),np.array([a,b,c,d])/4)))
        for e,f in product((0,.25,.5,1),repeat=2):
            r=solve(q,[e,f],lambda s:'-')
            if (b+c)/4>e+f: assert r['status']=='infeasible'
            else:
                p1,p2=(c+d)/4,(b+d)/4
                near(r['prevalence'],(max(0,p1-e,p2-f),min(1,p1+e,p2+f)))
                assert r['risk'] is None
            checks+=1
    print('two-reviewer closed-form checks',checks,'passed')

if __name__=='__main__': main()
