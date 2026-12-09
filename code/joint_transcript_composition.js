// Joint transcript privacy: exact finite-grid regression, Node >=18.
"use strict";
function assert(b,m){if(!b)throw Error(m);}
function compositions(n,k){
  if(k===1)return [[n]];
  const out=[]; for(let i=0;i<=n;i++)for(const z of compositions(n-i,k-1))out.push([i,...z]); return out;
}
const abs=x=>Math.abs(x);
const l1=(p,q)=>p.reduce((s,x,i)=>s+abs(x-q[i]),0);
function prefixes(p){return [p[0]+p[1],p[2]+p[3]];}
function run(){
 const N=8, laws=compositions(N,4);
 let pairs=0, equalMarginalPairs=0, strict=0, badHistoryChecks=0;
 const maxByMargins=new Map();
 for(const p of laws)for(const q of laws){
  const a=prefixes(p),b=prefixes(q), base=l1(a,b), joint=l1(p,q);
  // Twice the increment in TV times N, bounded by 2 sum_h min(a,b) d_h.
  // Use integer cross multiplication of the two denominators.
  const num=[],den=[];
  for(let h=0;h<2;h++){
   const A=a[h],B=b[h];
   num[h]=A&&B?2*abs(p[2*h]*B-q[2*h]*A):0;
   den[h]=Math.max(A,B,1);
  }
  const D=den[0]*den[1], RHS=num[0]*den[1]+num[1]*den[0];
  assert(joint>=base,"projection");
  assert((joint-base)*D<=RHS,"conditional overlap bound");
  if((joint-base)*D<RHS)strict++;
  for(let mask=0;mask<4;mask++){
   let v=0;
   for(let h=0;h<2;h++)v+=((mask>>h)&1)?2*Math.min(a[h],b[h])*D:num[h]*den[1-h];
   assert((joint-base)*D<=v,"uncertified histories");
   badHistoryChecks++;
  }
  pairs++;
  const ma=p[2]+p[3],mb=p[1]+p[3];
  if(ma===q[2]+q[3]&&mb===q[1]+q[3]){
   equalMarginalPairs++;
   const key=ma+","+mb;
   maxByMargins.set(key,Math.max(maxByMargins.get(key)||0,joint));
  }
 }
 for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){
  assert(maxByMargins.get(a+","+b)===4*Math.min(a,b,N-a,N-b),"binary sharp margin bound");
 }
 // Each independent round emits a shared symbol with probability 1-d,
 // otherwise a category-specific symbol; integer masses on denominator 4^n.
 let erasureChecks=0;
 function rec(ds,n){
  if(ds.length<n){for(let d=0;d<=4;d++)rec([...ds,d],n);return;}
  let p=[1],q=[1];
  for(const d of ds){
   p=p.flatMap(v=>[v*(4-d),v*d,0]);
   q=q.flatMap(v=>[v*(4-d),0,v*d]);
  }
  const total=4**n, overlap=ds.reduce((v,d)=>v*(4-d),1);
  assert(l1(p,q)===2*(total-overlap),"product sharpness");
  erasureChecks++;
 }
 for(let n=1;n<=5;n++)rec([],n);
 const parity0=[4,0,0,4],parity1=[0,4,4,0];
 assert(l1(parity0,parity1)===16&&l1(prefixes(parity0),prefixes(parity1))===0,"parity");
 return {denominator:N,laws:laws.length,pairs,equalMarginalPairs,marginClasses:maxByMargins.size,strict,badHistoryChecks,erasureChecks,assertionFailures:0};
}
console.log(JSON.stringify(run()));
