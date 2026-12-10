"""Independent OPB-subset parser, HiGHS cross-check, exact tiny refutations.
Run from any directory: python code/partition_pb_external_audit.py
Requires Node >=18, NumPy and SciPy >=1.9. No data or network access.
"""
import itertools as it
import json
from pathlib import Path
import random
import re
import subprocess

import numpy as np
import scipy
from scipy.optimize import Bounds, LinearConstraint, milp

ENCODER = Path(__file__).with_name('partition_pb_encoding.js')


def export(model):
    js = ('const p=require(process.argv[1]); const m=JSON.parse(process.argv[2]);'
          'const f=p.encode(m); console.log(JSON.stringify({opb:p.opb(f),R:f.R}));')
    return json.loads(subprocess.check_output(
        ['node', '-e', js, str(ENCODER), json.dumps(model)], text=True))


def parse(s):
    """Strict parser for this emitter's signed-integer, positive-variable subset."""
    lines = s.splitlines()
    n, m = map(int, re.fullmatch(r'\* #variable= (\d+) #constraint= (\d+)', lines[0]).groups())
    def terms(s):
        if not re.fullmatch(r'[+-]\d+ x\d+(?: [+-]\d+ x\d+)*', s):
            raise ValueError('terms')
        row = [0]*n
        for c, v in re.findall(r'([+-]\d+) x(\d+)', s):
            v = int(v)
            if not 1 <= v <= n:
                raise ValueError('variable range')
            row[v-1] += int(c)
        return tuple(row)
    c = terms(re.fullmatch(r'min: (.*) ;', lines[1])[1])
    rows = []
    for line in lines[2:]:
        a, b = re.fullmatch(r'(.*) >= (-?\d+) ;', line).groups()
        rows.append((terms(a), int(b)))
    if len(rows) != m:
        raise ValueError('row count')
    return c, rows


def dot(a, x):
    return sum(i*j for i, j in zip(a, x))


def solve(c, rows):
    a, b = zip(*rows)
    return milp(np.array(c, dtype=float), integrality=np.ones(len(c)),
                bounds=Bounds(0, 1), constraints=LinearConstraint(a, b, np.inf),
                options={'mip_rel_gap': 0.0})


def parts(n):
    # Independent restricted-growth sequence enumeration.
    return [p for p in it.product(range(n), repeat=n)
            if p[0] == 0 and all(p[i] <= 1+max(p[:i]) for i in range(1, n))]


def valid(m, P):
    for t, L in enumerate(m['layers']):
        for i, j in it.combinations(range(len(L)), 2):
            if P[t][i] != P[t][j]:
                continue
            a, b = L[i], L[j]
            if a['label'] != b['label']:
                return False
            if t+1 == len(P):
                continue
            aa = [P[t+1][k] for k in a['next']]
            bb = [P[t+1][k] for k in b['next']]
            if aa != bb:
                return False
            blocks = set(P[t+1])
            if sum(abs(sum(v for k,v in zip(aa,a['p']) if k == z)-
                       sum(v for k,v in zip(bb,b['p']) if k == z)) for z in blocks) > 2*m['e']:
                return False
    return True


def cost(m, P):
    return sum(w*len(set(p)) for w,p in zip(m['w'], P))


def refute(rows, n, prefix=()):
    # Fixed-order binary branching; leaf cites a row whose maximum is too small.
    for i,(a,b) in enumerate(rows):
        if dot(a, prefix) + sum(max(0,v) for v in a[len(prefix):]) < b:
            return i
    if len(prefix) == n:
        raise ValueError('satisfying assignment exists')
    return [refute(rows,n,prefix+(0,)), refute(rows,n,prefix+(1,))]


def check_proof(rows, n, proof, prefix=()):
    if type(proof) is int:
        if not 0 <= proof < len(rows):
            return False
        a,b = rows[proof]
        # Alternative evaluation: full vector with each unset bit chosen to maximize row.
        x = prefix + tuple(int(v > 0) for v in a[len(prefix):])
        return dot(a,x) < b
    return (type(proof) is list and len(proof) == 2 and len(prefix) < n and
            check_proof(rows,n,proof[0],prefix+(0,)) and
            check_proof(rows,n,proof[1],prefix+(1,)))


def nodes(p):
    return 1 if type(p) is int else 1+sum(map(nodes,p))


def tiny(e, equal):
    return dict(D=1,e=e,w=[2,3],layers=[
        [dict(label='a',next=[0,1],p=[1,0]),dict(label='a',next=[0,1],p=[0,1])],
        [dict(label='b'),dict(label='b' if equal else 'c')]])


def models():
    yield from (tiny(e,q) for e in (0,1) for q in (False,True))
    r = random.Random(2209)
    for _ in range(48):
        D = r.randint(1,5)
        layers = []
        for n,k in ((3,3),(3,2),(2,0)):
            L = []
            for i in range(n):
                h = dict(label=str(r.randrange(2)))
                if k:
                    d = r.randint(1,3)
                    p = [0]*d
                    for _ in range(D): p[r.randrange(d)] += 1
                    h.update(next=[r.randrange(k) for _ in range(d)],p=p)
                L.append(h)
            layers.append(L)
        yield dict(D=D,e=r.randrange(D+1),w=[r.randint(1,4) for _ in layers],layers=layers)


def main():
    results = []
    proof_sizes = []
    for idx,m in enumerate(models()):
        e = export(m)
        c,rows = parse(e['opb'])
        expected = min(cost(m,P) for P in it.product(*(parts(len(L)) for L in m['layers'])) if valid(m,P))
        res = solve(c, rows)
        assert res.status == 0, res.message
        x = tuple(int(round(v)) for v in res.x)
        assert max(abs(v-z) for v,z in zip(res.x,x)) < 1e-6 and set(x) <= {0,1}
        assert all(dot(a,x)>=b for a,b in rows)
        P = [[next(k for k,v in enumerate(r) if x[v-1]) for r in L] for L in e['R']]
        assert valid(m,P) and cost(m,P) == dot(c,x) == expected
        cut = (tuple(-v for v in c), 1-expected)
        assert solve(c, rows+[cut]).status == 2
        results.append(expected)
        if idx < 4:
            p = refute(rows+[cut],len(c))
            assert check_proof(rows+[cut],len(c),p)
            assert not check_proof(rows+[cut],len(c),-1)
            assert not check_proof(rows+[cut],len(c),[p])
            assert not check_proof(rows+[cut],len(c),0) # no root contradiction in fixtures
            assert not check_proof(rows+[(cut[0],-expected)],len(c),p) # weaken cost bound
            proof_sizes.append(nodes(p))
    # Same domain, different ordering; both input names and masses must be aligned.
    m = tiny(0,False)
    m['layers'][0][1].update(next=[1,0],p=[0,1])
    c,rows = parse(export(m)['opb']); raw = round(solve(c,rows).fun)
    m['layers'][0][1].update(next=[0,1],p=[1,0])
    c,rows = parse(export(m)['opb']); aligned = round(solve(c,rows).fun)
    assert (raw,aligned) == (10,8)
    # Equal-length disjoint lawful input domains: raw positional model merges,
    # domain-aware required labels prevent that unauthorized merge.
    m['layers'][0][1]['label'] = 'a|different-domain'
    c,rows = parse(export(m)['opb']); protected = round(solve(c,rows).fun)
    assert protected == 10
    print(json.dumps(dict(scipy=scipy.__version__,models=len(results),tiny_optima=results[:4],
        exact_witnesses=len(results),infeasible_objective_cuts=len(results),
        exact_refutations=4,refutation_nodes=proof_sizes,rejected_proof_mutations=16,
        domain_order_raw=raw,domain_order_aligned=aligned,distinct_domains_protected=protected),indent=2))


if __name__ == '__main__':
    main()
