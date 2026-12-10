"""Synthetic finite-tree sequence-form assessment LP. Python 3 + numpy/scipy."""
from itertools import product
import numpy as np
from scipy.optimize import linprog

# A history is a sequence of (private information-set ID, action) pairs.
# A leaf is (world, sequence, chance product, public transcript,
#            correct, error, cost, delay, forbidden).
ROOT = ('root', ())
INFO = {ROOT[0]: (ROOT[1], ('A','B','inspect','stop')),
        's0': ((('root','inspect'),), ('A','B','stop')),
        's1': ((('root','inspect'),), ('A','B','stop'))}


def fixture(signal, accuracy, wrong, visible=True, forbid=False):
    leaves = []
    for w in range(2):
        for a in INFO['root'][1]:
            if a == 'inspect':
                branches = [(s, signal[w] if s == w else 1-signal[w]) for s in range(2)]
            else:
                branches = [(None, 1.)]
            for s, prob in branches:
                actions = INFO[f's{s}'][1] if s is not None else (a,)
                for b in actions:
                    seq = (('root',a),) + (((f's{s}',b),) if s is not None else ())
                    c = float(s is not None) + float(b != 'stop')
                    outcomes = [('unresolved',1.)] if b == 'stop' else [
                        ('correct',accuracy[w][int(b=='B')]),
                        ('wrong',wrong[w][int(b=='B')]),
                        ('unresolved',1-accuracy[w][int(b=='B')]-wrong[w][int(b=='B')])]
                    for outcome, p in outcomes:
                        transcript = (s is not None, b if visible else 'private',outcome)
                        leaves.append((w,seq,prob*p,transcript,float(outcome=='correct'),
                                       float(outcome=='wrong'),c,0.,forbid and w==1 and b=='A'))
    return leaves


def coefficients(leaves, weights):
    # weights maps a leaf sequence to its strategy-column vector.
    ts = sorted({l[3] for l in leaves}); n = len(next(iter(weights.values())))
    P = np.zeros((2,len(ts),n)); M = np.zeros((2,4,n)); unsafe = []
    for w,seq,ch,t,q,e,c,d,bad in leaves:
        v = ch*weights[seq]; P[w,ts.index(t)] += v
        M[w] += np.outer([q,e,c,d],v)
        if bad and ch>0: unsafe.append(weights[seq])
    return P,M,unsafe


def solve(leaves, cap, budget, error, normal=False, oracle=False):
    # World-dependent oracle is evaluated separately below, not here.
    if oracle: raise ValueError('not an implementable policy')
    if normal:
        plans = list(product(*(a for _,a in INFO.values())))
        maps = [dict(zip(INFO,p)) for p in plans]; n = len(maps)
        weights = {l[1]:np.array([all(m[i]==a for i,a in l[1]) for m in maps],float) for l in leaves}
        eq = [(np.ones(n),1.)]
    else:
        seqs = [()] + [parent+((i,a),) for i,(parent,actions) in INFO.items() for a in actions]
        n = len(seqs); basis = dict(zip(seqs,np.eye(n))); weights = basis
        eq = [(basis[()],1.)]
        for i,(parent,actions) in INFO.items():
            eq.append((sum(basis[parent+((i,a),)] for a in actions)-basis[parent],0.))
    P,M,unsafe = coefficients(leaves,weights)
    nt=P.shape[1]; size=n+1+nt; rows=[]; rhs=[]
    def add(v,b,z=0.,u=None):
        row=np.zeros(size); row[:n]=v; row[n]=z
        if u is not None: row[n+1+u]=-1
        rows.append(row); rhs.append(b)
    for w in range(2):
        add(-M[w,0],0,z=1); add(M[w,1],error); add(M[w,2],budget); add(M[w,3],0)
        # A correct terminal law normalizes without conditioning on success.
    for v in unsafe: add(v,0)
    for t,v in enumerate(P[0]-P[1]): add(v,0,u=t); add(-v,0,u=t)
    row=np.zeros(size); row[n+1:]=1; rows.append(row); rhs.append(2*cap)
    E=np.zeros((len(eq),size)); E[:,:n]=np.array([v for v,b in eq]); obj=np.zeros(size); obj[n]=-1
    res=linprog(obj,A_ub=rows,b_ub=rhs,A_eq=E,b_eq=[b for v,b in eq],bounds=(0,1),method='highs')
    assert res.success,res.message
    x=res.x[:n]; public=P@x; metrics=M@x
    assert np.allclose(public.sum(axis=1),1)
    assert np.abs(public[0]-public[1]).sum()/2 <= cap+1e-8
    assert min(metrics[:,0]) >= res.x[n]-1e-8
    assert max(metrics[:,1])<=error+1e-8 and max(metrics[:,2])<=budget+1e-8
    assert all(v@x<=1e-8 for v in unsafe)
    if not normal:
        # Recover common behavioral rule; compare direct path multiplication.
        policy={}
        for i,(parent,actions) in INFO.items():
            mass=basis[parent]@x
            policy[i]={a:(basis[parent+((i,a),)]@x/mass if mass>1e-10 else 1/len(actions)) for a in actions}
        direct={l[1]:np.array([np.prod([policy[i][a] for i,a in l[1]])]) for l in leaves}
        PP,MM,_=coefficients(leaves,direct)
        assert np.allclose(PP[:,:,0],public,atol=1e-8) and np.allclose(MM[:,:,0],metrics,atol=1e-8)
    return res.x[n]


def main():
    a=[[1,0],[0,1]]; e=[[0,0],[0,0]]
    hidden=fixture([.5,.5],a,e,False)
    assert abs(solve(hidden,1,1,0)-.5)<1e-8 # world-aware oracle chooses A/B and gets 1
    signal=fixture([.8,.8],a,e,False)
    assert abs(solve(signal,1,2,0)-.8)<1e-8
    public=fixture([.8,.8],a,e,True)
    assert abs(solve(public,0,2,0))<1e-8 # successful route supports disjoint
    rng=np.random.default_rng(53); diff=0
    for j in range(80):
        a=rng.random((2,2)); e=(1-a)*rng.random((2,2))
        leaves=fixture(rng.random(2),a,e,bool(j%2),bool(j%5==0))
        cap,budget,error=rng.random(),2*rng.random(),rng.random()/3
        v=solve(leaves,cap,budget,error); u=solve(leaves,cap,budget,error,normal=True)
        diff=max(diff,abs(v-u)); assert abs(v-u)<1e-8
    print(f'80 LP pairs, 3 analytic fixtures; max objective discrepancy {diff:.3g}; all checks passed')


if __name__=='__main__': main()
