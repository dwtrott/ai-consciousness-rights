from fractions import Fraction as F
from math import comb
E=F(1,10); C=F(1,20000)
def d(q): return q*(1-q)**2*(2*q-1)/20

def worlds(q0,q1,p):
    return q0+E,q1-E,p, -d(q0),d(q1)
def mass(n,s,r,p): return p*r**s*(1-r)**(n-s)

def fixed_lower():
    a,b,p,m,z=worlds(F(279,1000),F(1323,2000),F(3328,10000))
    vals=[]
    for n in range(17):
        vals.append(C*n+sum(comb(n,s)*min(m*mass(n,s,a,p),z*mass(n,s,b,1-p)) for s in range(n+1)))
    assert 17*C>F(8124,10**7)
    assert min(vals)>F(8124,10**7)
    print('unrestricted fixed lower',float(min(vals)), 'count',vals.index(min(vals)))

def free_oracle_lower(H):
    a,b,p,m,z=worlds(F(3053,10000),F(6533,10000),F(31885,100000))
    v=[F(0)]*(H+1)
    for n in range(H-1,-1,-1):
        u=[]
        for s in range(n+1):
            x,y=mass(n,s,a,p),mass(n,s,b,1-p)
            u.append(min(m*x,z*y,C*(x+y)+v[s]+v[s+1]))
        v=u
    assert v[0]>F(78398,10**8)
    print('unrestricted sequential lower',float(v[0]),'oracle horizon',H)

def add(a,b): return [(a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0) for i in range(max(len(a),len(b)))]
def scale(a,s): return [x*s for x in a]
def mul(a,b):
    v=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): v[i+j]+=x*y
    return v
def compose(a,b):
    v=[F(0)]
    for x in reversed(a): v=add(mul(v,b),[x])
    return v
def derivative(a): return [i*a[i] for i in range(1,len(a))]
def certify(poly,l,h,parts):
    n=len(poly)-1
    for k in range(parts):
        a=compose(poly,[l+(h-l)*F(k,parts),(h-l)/parts])
        assert all(x==0 for x in a[n+1:])
        b=[sum(a[j]*F(comb(i,j),comb(n,j)) for j in range(i+1)) for i in range(n+1)]
        assert min(b)>=0,(l,h,k,float(min(b)))
    return parts*(n+1)
def eval_tree(t):
    if t=='A': return [F(1)],[F(0)]
    if t=='B': return [F(0)],[F(0)]
    a,n=eval_tree(t[0]);b,m=eval_tree(t[1])
    return add(mul([1,-1],a),mul([0,1],b)),add([1],add(mul([1,-1],n),mul([0,1],m)))
def upper():
    w=F(4546,10000); U=F(78401,10**8)
    a,n=eval_tree(('A', (('A', 'B'), 'B')))
    b,m=eval_tree(('A', (('A', (('A', 'B'), 'B')), 'B')))
    W=add(scale(a,w),scale(b,1-w)); N=add(scale(n,w),scale(m,1-w))
    # Tree recursion may produce redundant trailing zero coefficients.
    while W[-1]==0: W.pop()
    while N[-1]==0: N.pop()
    print('W',W,'N',N)
    dw,dn=derivative(W),derivative(N)
    checks=certify(scale(dw,-1),F(0),F(1),20)
    checks+=certify(dn,F(0),F(3,5),20)
    checks+=certify(add([-F(1,2)],scale(dw,-1)),F(2,5),F(1),20)
    checks+=certify(add([3],scale(dn,-1)),F(0),F(1),20)
    assert 6*C+5*C<U
    D=[F(0),F(-1,20),F(4,20),F(-5,20),F(2,20)]
    for low,l,h in [(True,F(0),F(1,2)),(False,F(1,2),F(1))]:
        r=[E if low else -E,F(1)]
        WP,NP=compose(W,r),compose(N,r)
        loss=add(mul(D,add(WP,[-1]) if low else WP),scale(NP,C))
        checks+=certify(add([U],scale(loss,-1)),l,h,100)
    print('sequential upper',float(U),'Bernstein checks',checks)

if __name__=='__main__':
    fixed_lower(); free_oracle_lower(40); upper()
