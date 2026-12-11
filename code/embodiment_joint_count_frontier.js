// Exact rational regression for Embodiment XIX; run with Node >=18.
function certificate(){
  const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
  const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
  const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>F(-a[0],a[1]), sub=(a,b)=>add(a,neg(b)), mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]), div=(a,b)=>F(a[0]*b[1],a[1]*b[0]), abs=a=>a[0]<0n?neg(a):a, le=(a,b)=>a[0]*b[1]<=b[0]*a[1], eq=(a,b)=>le(a,b)&&le(b,a), max=(a,b)=>le(a,b)?b:a, pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n)), show=a=>a.join("/");
  const zero=F(0),one=F(1),two=F(2),half=F(1,2),D=F(27,64),L=mul(D,half),q0=F(1,50);
  const assert=(v,msg)=>{if(!v)throw Error(msg)};
  function choose(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
  function majority(n,d){
    const p=mul(half,add(one,d)),r=sub(one,p);let v=zero;
    for(let k=0;k<=n;k++){const sign=Math.sign(2*k-n);v=add(v,mul(F(BigInt(sign)*choose(n,k)),mul(pow(p,k),pow(r,n-k))))}
    return v;
  }
  const gain=(n,d)=>mul(half,mul(d,majority(n,d)));
  const K=n=>{const m=n%2?n:n-1;return F(BigInt(m)*choose(m-1,(m-1)/2),2n**BigInt(m-1))};
  let updateChecks=0,majorityChecks=0,transferChecks=0,treeChecks=0;
  for(let j=-64;j<=64;j++){
    const m=F(j,64);let next=zero;
    for(const z of [-1,1]){const zd=mul(F(z),D),p=mul(half,add(one,mul(m,zd)));const post=div(add(m,zd),add(one,mul(m,zd)));next=add(next,mul(p,abs(post)))}
    assert(eq(next,max(abs(m),D)),"posterior update");updateChecks++;
  }
  for(let n=1;n<=16;n++){
    const k=K(n);assert(le(one,k),"K >= 1");
    for(let i=0;i<=64;i++){
      const d=mul(D,F(i,64)),gn=gain(n,d),delta=sub(gain(n,D),gn),delta1=sub(gain(1,D),gain(1,d));
      assert(le(zero,delta)&&le(delta,mul(k,delta1)),"gain deficit");
      if(n%2===0)assert(eq(gn,gain(n-1,d)),"even tie");majorityChecks++;
      // Direct algebra of the transferred bound for nonnegative A and delta1.
      for(const a of [zero,F(1,100),F(3,8)]){
        const q=div(q0,k);assert(le(mul(q,add(a,delta)),mul(q0,add(a,delta1))),"transfer");transferChecks++;
      }
    }
  }
  // Exhaust all deterministic stop/continue trees of depth <=4; branch on joint signs.
  function trees(n){if(!n)return [null];const t=trees(n-1);return [null,...t.flatMap(a=>t.map(b=>[a,b]))]}
  function evaluate(tree,m){
    if(tree===null)return [abs(m),zero,zero];let v=zero,c=one,repeat=zero;
    for(const [i,z] of [[0,-1],[1,1]]){const zd=mul(F(z),D),p=mul(half,add(one,mul(m,zd))),post=div(add(m,zd),add(one,mul(m,zd)));const [v1,c1]=evaluate(tree[i],post);v=add(v,mul(p,v1));c=add(c,mul(p,c1));if(tree[i]!==null)repeat=add(repeat,p)}
    return [v,c,repeat];
  }
  for(const tree of trees(4)){const [v,c,r]=evaluate(tree,zero);assert(le(v,mul(D,sub(c,r))),"expected count bound");assert(le(v,majority(4,D)),"probability cap");treeChecks++}
  const t=F(3,4),coef=sub(sub(F(5,16),div(pow(t,2),F(8))),div(mul(t,D),F(8)));assert(le(F(1,8),coef),"A nonnegative coefficient");
  const rows=[1,2,3,4,5,7,9,15].map(n=>({n,K:show(K(n)),qmax:show(div(q0,K(n))),slope:show(gain(n,D)),regret_at_qmax:show(sub(L,mul(div(q0,K(n)),gain(n,D))))}));
  assert(eq(gain(1,D),F(729,8192)),"previous slope");
  assert(eq(gain(3,D),div(mul(pow(D,2),sub(F(3),pow(D,2))),F(4))),"three draw formula");
  return {updateChecks,majorityChecks,transferChecks,treeChecks,coef:show(coef),rows};
}
console.log(JSON.stringify(certificate(),null,2));
