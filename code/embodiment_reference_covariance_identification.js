// Exact finite-frame regression for shared fallible reference, no dependencies.
"use strict";
const assert = (b) => { if (!b) throw Error("assertion failed"); };
function bounds(q,B) {
  const n=q.length-1, base=q.reduce((s,v,k)=>s+k*v,0);
  function extremum(sign) {
    let left=B, val=base;
    for(let j=0;j<=n;j++) {
      const k=sign===1?j:n-j, gain=sign*(n-2*k);
      if(gain<=0) break;
      const z=Math.min(left,q[k]); val+=z*(n-2*k); left-=z;
    }
    return val;
  }
  return [extremum(-1),extremum(1)];
}
function compositions(N,m,fn,a=[]) {
  if(m===1) {fn([...a,N]);return;}
  for(let k=0;k<=N;k++) compositions(N-k,m-1,fn,[...a,k]);
}
let tables=0,checks=0,assignments=0;
for(let n=2;n<=5;n++) for(let N=1;N<=5;N++) {
  compositions(N,n+1,q=>{
    tables++;
    const base=q.reduce((s,v,k)=>s+k*v,0);
    const lo=Array(N+1).fill(Infinity),hi=Array(N+1).fill(-Infinity);
    function visit(k,b,v) {
      if(k===n+1) {
        assignments++;
        for(let B=b;B<=N;B++){lo[B]=Math.min(lo[B],v);hi[B]=Math.max(hi[B],v);}
        return;
      }
      for(let x=0;x<=q[k];x++)visit(k+1,b+x,v+x*(n-2*k));
    }
    visit(0,0,base);
    for(let B=0;B<=N;B++){
      const [l,h]=bounds(q,B);
      assert(l===lo[B] && h===hi[B]); checks++;
    }
  });
}
function choose(n,k){let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r;}
const n=5,N=10**6;
const q=Array.from({length:n+1},(_,k)=>choose(n,k)*(9*9**(n-k)+9**k));
assert(q.reduce((a,b)=>a+b,0)===N);
const [l,h]=bounds(q,N/10);
assert(l===497348 && h===1400000);
const base=q.reduce((s,v,k)=>s+k*v,0);
const disc=q.reduce((s,v,k)=>s+2*k*(n-k)*v,0);
assert(base*50===9*n*N && disc*50===9*n*(n-1)*N);
// independent errors and independent reference flip: actual p=1/10, cov=0;
// perfect-reference alternative: p=9/50, cov=144/2500.
assert(9*41-9*25===144);
console.log(JSON.stringify({tables,checks,assignments,fixture:{n,N,q,loNumerator:l,hiNumerator:h,denominator:n*N}}));
