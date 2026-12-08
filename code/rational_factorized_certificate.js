// Exact-rational verification of the #52 factorized relaxation; Node >=18.
// All certification decisions use BigInt; decimals are truncated for display only.
const result = (function program(){
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;while(b){[a,b]=[b,a%b]}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const Z=R(0),O=R(1),T=R(2),add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>R(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<=0n?a:b,max=(a,b)=>cmp(a,b)>=0n?a:b,sum=xs=>xs.reduce(add,Z),mid=(a,b)=>div(add(a,b),T);
const str=a=>a[0]+"/"+a[1], dec=a=>Number(a[0]*100000000n/a[1])/1e8; // display only; never used in decisions
function low(k,n,a,bits=20){
 assert(Number.isSafeInteger(k)&&Number.isSafeInteger(n)&&0<=k&&k<=n&&cmp(a,Z)>0n&&cmp(a,O)<0n,"bad binomial input");
 if(!k||!n)return Z;
 const K=BigInt(k),N=BigInt(n),D=1n<<BigInt(bits);
 // exp(-n KL(k/n || j/D)) <= a, on j/D <= k/n.
 // 0**0 is 1 in BigInt, matching endpoint convention.
 const right=a[0]*D**N*K**K*(N-K)**(N-K);
 function rejected(j){return a[1]*N**N*j**K*(D-j)**(N-K)<=right}
 let l=0n,h=K*D/N+1n; // largest grid point at or below root
 while(h-l>1n){const j=(l+h)/2n;if(rejected(j))l=j;else h=j}
 return R(l,D);
}
const upper=(k,n,a,bits)=>sub(O,low(n-k,n,a,bits));
function row(q,m,p,G){
 q=max(q,m);
 if(cmp(m,Z)===0n||cmp(p,Z)===0n)return null;
 const den=s=>sub(G,mul(sub(G,O),s));
 const H=s=>add(mul(m,s),G===null?Z:mul(sub(q,m),div(s,den(s))));
 const grad=s=>add(m,G===null?Z:div(mul(sub(q,m),G),mul(den(s),den(s))));
 return {m,p,H,grad,cap:mul(m,p),slope:div(grad(p),m)};
}
function inner(r,lam,steps){
 const target=mul(lam,r.m);
 if(cmp(target,r.grad(Z))<=0n)return [Z,Z];
 if(cmp(target,r.grad(r.p))>=0n)return [r.p,r.p];
 let lo=Z,hi=r.p;
 for(let i=0;i<steps;i++){const t=mid(lo,hi);if(cmp(r.grad(t),target)<=0n)lo=t;else hi=t}
 return [lo,hi];
}
function optimize(rows,B,steps=24){
 rows=rows.filter(Boolean);const cap=sum(rows.map(r=>r.cap));
 if(cmp(B,cap)>=0n)return {lower:Z,upper:Z};
 if(cmp(B,Z)===0n){const v=sum(rows.map(r=>r.H(r.p)));return {lower:v,upper:v}}
 let lo=Z,hi=rows.reduce((x,r)=>max(x,r.slope),Z),lower=Z,up=sum(rows.map(r=>r.H(r.p)));
 for(let i=0;i<steps;i++){
  const lam=mid(lo,hi);let d=[],terms=[];
  for(const r of rows){
   const [l,h]=inner(r,lam,steps),s=mid(l,h),cost=t=>mul(r.m,sub(r.p,t));
   const v=add(r.H(s),mul(lam,cost(s))),g=sub(r.grad(s),mul(lam,r.m));
   // The exact minimizer is in [l,h]; tangent minorant over this bracket.
   terms.push(add(v,min(mul(g,sub(l,s)),mul(g,sub(h,s)))));
   d.push(cost(s));
  }
  lower=max(lower,sub(sum(terms),mul(lam,B)));
  const total=sum(d);
  if(cmp(total,B)>0n)lo=lam;else hi=lam;
  // Repair arbitrary approximate allocations to obtain an exact feasible primal.
  let excess=sub(total,B);
  for(let j=0;j<rows.length;j++){
   if(cmp(excess,Z)>0n){const x=min(excess,d[j]);d[j]=sub(d[j],x);excess=sub(excess,x)}
   else if(cmp(excess,Z)<0n){const x=min(neg(excess),sub(rows[j].cap,d[j]));d[j]=add(d[j],x);excess=add(excess,x)}
  }
  assert(cmp(sum(d),B)===0n,"repair");
  const primal=sum(rows.map((r,j)=>r.H(sub(r.p,div(d[j],r.m)))));
  up=min(up,primal);
  assert(cmp(lower,up)<=0n,"weak duality");
 }
 return {lower,upper:up};
}
function certificate(arms,errors,M,G,alpha=R(4,100),beta=R(1,100),bits=20){
 const J=arms.reduce((s,a)=>s+a.length,0),tail=div(alpha,R(3*J+2));
 assert(arms.length===2&&G===null||arms.length===2&&cmp(G,O)>=0n,"bad arms or Gamma");
 const B=mul(T,upper(errors,M,beta,bits)); // balanced iid calibration, zero drift
 const rows=[];let direct=Z;
 for(const arm of arms){
  const n=arm.flat().reduce((s,k)=>s+k,0);if(!n)return {lower:neg(O),upper:neg(O),B};
  direct=add(direct,low(arm.reduce((s,r)=>s+r[0],0),n,tail,bits));
  for(const [y,v,u] of arm)rows.push(row(low(y+v+u,n,tail,bits),low(y+v,n,tail,bits),low(y,y+v,tail,bits),G));
 }
 const opt=optimize(rows,B),directEffect=sub(sub(direct,B),O);
 return {lower:max(neg(O),max(directEffect,sub(opt.lower,O))),upper:max(neg(O),max(directEffect,sub(opt.upper,O))),B};
}
function tests(){
 let tailChecks=0,allocChecks=0;
 function choose(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
 for(let n=1;n<=12;n++)for(let j=0;j<=10;j++)for(const a of [R(1,20),R(1,5)]){
  let fail=0n;for(let k=0;k<=n;k++)if(cmp(low(k,n,a,12),R(j,10))>0n)fail+=choose(n,k)*BigInt(j)**BigInt(k)*BigInt(10-j)**BigInt(n-k);
  assert(fail*a[1]<=a[0]*10n**BigInt(n),"coverage");tailChecks++;
 }
 for(const G of [null,R(1),R(2),R(4)])for(let i=1;i<=3;i++)for(let j=1;j<=3;j++){
  const a=row(R(7,10),R(2,10),R(i,3),G),b=row(R(9,10),R(4,10),R(j,3),G);
  for(let k=0;k<=4;k++){
   const B=R(k,10),o=optimize([a,b],B,18);
   assert(cmp(sub(o.upper,o.lower),R(1,1000))<0n,"gap");
   for(let x=0;x<=5;x++)for(let y=0;y<=5;y++){
    const d=mul(a.cap,R(x,5)),e=mul(b.cap,R(y,5));if(cmp(add(d,e),B)>0n)continue;
    assert(cmp(o.lower,add(a.H(sub(a.p,div(d,a.m))),b.H(sub(b.p,div(e,b.m)))))<=0n,"feasible comparison");allocChecks++;
   }
  }
 }
 return {tailChecks,allocChecks};
}
function run(){
 const fixtures=[
 ["high",[[0,0,40],[845,37,98],[790,43,147]],8,4000],
 ["selective",[[0,0,200],[171,9,720],[191,34,675]],4,4000],
 ["selective x4",[[0,0,800],[684,36,2880],[764,136,2700]],16,16000],
 ["zero-reference",[[0,0,2000]],0,4000]
 ];
 const out=[];
 for(const [name,arm,e,M] of fixtures)for(const G of [null,R(1),R(4)]){
  const c=certificate([arm,arm],e,M,G);
  out.push({name,G:G===null?"unrestricted":str(G),lower:dec(c.lower),gap:dec(sub(c.upper,c.lower)),B:dec(c.B),positive:cmp(c.lower,Z)>0n});
 }
 return {tests:tests(),fixtures:out};
}
return run();
})();
console.log(JSON.stringify(result,null,2));
