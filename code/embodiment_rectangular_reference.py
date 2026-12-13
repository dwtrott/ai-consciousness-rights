from fractions import Fraction as F
# Closed rational interval helpers; no floats in acceptance checks.
def I(x): return (F(x), F(x))
def add(a,b): return (a[0]+b[0],a[1]+b[1])
def neg(a): return (-a[1],-a[0])
def sub(a,b): return add(a,neg(b))
def mul(a,b):
    z=[x*y for x in a for y in b]; return min(z),max(z)
def clip(a): return tuple(max(F(0),min(F(1),x)) for x in a)
def pos(a): return tuple(max(F(0),x) for x in a)
def maximum(a,b): return max(a[0],b[0]),max(a[1],b[1])
ONE=I(1); C=I('0.00005'); E=I('0.1')
wc=F('0.454592213728147'); rad=F('0.0000000001'); W=(wc-rad,wc+rad)
U_LO=F('0.000783991')
def d(q): return mul(I('0.05'),mul(mul(q,mul(sub(ONE,q),sub(ONE,q))),sub(mul(I(2),q),ONE)))
def blend(r,x,y): return add(mul(sub(ONE,r),x),mul(r,y))
def eval_policy(q, stationary=None):
    # A/B terminal regret. Nature's choice is at each public history.
    A=pos(d(q)); B=pos(neg(d(q)))
    lo=clip(sub(q,E)); hi=clip(add(q,E)); signs=[]
    def step(x,y):
        signs.append(sub(y,x))
        if stationary is not None: return add(C,blend(stationary,x,y))
        return add(C,maximum(blend(lo,x,y),blend(hi,x,y)))
    after101=blend(W,step(step(A,B),B),B)
    root=step(A,step(step(A,after101),B))
    return root,signs

def certify():
    # On the contact neighborhoods, certify all local comparisons at the
    # stationary endpoint. Backward induction then proves it is robust-optimal.
    nsign=0; nbound=0; maxdepth=0
    def visit(a,b,mode,depth=0):
        nonlocal nsign,nbound,maxdepth
        q=(a,b)
        if mode:
            r=clip(add(q,E) if mode==1 else sub(q,E))
            _, signs=eval_policy(q,r)
            good=all(s[0]>=0 for s in signs) if mode==1 else all(s[1]<=0 for s in signs)
            if good: nsign+=1
        else:
            good=eval_policy(q)[0][1]<U_LO
            if good: nbound+=1
        if good:
            maxdepth=max(depth,maxdepth); return
        assert depth<24,(a,b,mode)
        mid=(a+b)/2
        visit(a,mid,mode,depth+1);visit(mid,b,mode,depth+1)
    pieces=[('0','.29',0),('.29','.32',1),('.32','.5',0),('.5','.64',0),('.64','.67',-1),('.67','1',0)]
    for a,b,mode in pieces:visit(F(a),F(b),mode)
    # Strict negative control: q=.5, d=0, stationary maximum is r=.6
    # by the earlier K' >= 0 certificate on [0,.6].
    # K(r)=1+2r+(1-2w)r^2-3(1-w)r^3+(1-w)r^4.
    assert W[1]<F(1,2) and 2-9*(1-W[0])*F(3,5)**2>0
    q=I('.5'); robust=eval_policy(q)[0]; iid=eval_policy(q,I('.6'))[0]
    assert robust[0]>iid[1]
    print('contact cells',nsign,'outer cells',nbound,'max depth',maxdepth)
    print('q=.5 rectangular',*[float(x) for x in robust])
    print('q=.5 iid',*[float(x) for x in iid])
    # A direct negative control on the policy's total risk, not merely a
    # different transcript distribution.
    assert robust[0]>F('0.0001074') and iid[1]<F('0.0000975')
if __name__=='__main__': certify()
