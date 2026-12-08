// Exact finite-frame regression plus conservative iid population confidence envelope.
// Node.js, no dependencies. All test inputs synthetic; no consciousness labels.
"use strict";
const assert = require("node:assert/strict");
const less = (u,v) => u[0]*v[1] < v[0]*u[1];
const eq = (u,v) => u[0]*v[1] === v[0]*u[1];
function lower(a,b,c,d,e) {
  if (a+b <= e) return null; // positivity not uniformly established by this condition
  let x = Math.min(a,e), z = Math.min(c,e-x);
  const u = [a-x,a+b+d-x+z];
  z = Math.min(c,e); x = Math.min(a,e-z);
  const v = [a-x,a+b+d-x+z];
  return less(u,v)?u:v;
}
// v = [reference w success, reference w failure, other success, other failure,
//      missing success, missing failure]. All entries are counts or masses.
function interval(v,e) {
  const [a,b,g,c,h,d] = v;
  const l=lower(a,b,c,d,e), f=lower(b,a,g,h,e);
  return l===null?null:[l,[f[1]-f[0],f[1]]];
}
function confidence(v,e,alpha,J,P) {
  const n=v.reduce((s,x)=>s+x,0);
  assert(n>0 && alpha>0 && alpha<1 && J>=1 && P>=1 && e>=0 && e<=1);
  const r=Math.sqrt(Math.log(12*J*P/alpha)/(2*n));
  const lo=v.map(x=>Math.max(0,x/n-r)), hi=v.map(x=>Math.min(1,x/n+r));
  if (lo[0]+lo[1]<=e) return {radius:r,interval:null};
  const l=lower(lo[0],hi[1],hi[3],hi[5],e);
  const f=lower(lo[1],hi[0],hi[2],hi[4],e);
  return {radius:r,interval:[l[0]/l[1],1-f[0]/f[1]]};
}
// Full latent membership enumeration: assign every category's units independently
// to target w or to a non-w world. Other-world labels can be correct.
function* compositions(n,k,prefix=[]) {
  if(k===1){yield [...prefix,n];return;}
  for(let i=0;i<=n;i++)yield* compositions(n-i,k-1,[...prefix,i]);
}
function* latent(v,j=0,prefix=[]) {
  if(j===v.length){yield prefix;return;}
  for(let i=0;i<=v[j];i++)yield* latent(v,j+1,[...prefix,i]);
}
let tables=0,cases=0,assignments=0,zeroLower=0,checks=0;
for(let n=1;n<=8;n++)for(const v of compositions(n,6)){
  tables++;
  const m=v[0]+v[1];
  const min=Array(n+1).fill(null),max=Array(n+1).fill(null);
  for(const t of latent(v)){
    assignments++;
    const e=m-t[0]-t[1]+t[2]+t[3];
    const den=t.reduce((s,x)=>s+x,0);
    if(!den)continue;
    const q=[t[0]+t[2]+t[4],den];
    for(let b=e;b<m;b++){
      if(min[b]===null||less(q,min[b]))min[b]=q;
      if(max[b]===null||less(max[b],q))max[b]=q;
    }
  }
  for(let e=0;e<m;e++){
    cases++;
    const [l,u]=interval(v,e);
    assert(eq(l,min[e])&&eq(u,max[e]));
    if(l[0]===0)zeroLower++;
    checks+=2;
  }
  assert.equal(interval(v,m),null);
}
const v=[19,1,30,30,10,10];
assert(eq(interval(v,2)[0],[19,32]));
assert(eq(interval(v,2)[1],[1,1]));
assert(eq(lower(19,1,30,0,2),[19,22]));
// Rare class: 1/200 observed as w, all apparent successes; total error
// 2/200 permits every true w to fail.
assert.equal(interval([1,0,198,1,0,0],2),null);
console.log(JSON.stringify({tables,cases,assignments,zeroLower,checks}));
for(const n of [100,1000,10000,100000]){
  console.log(n,JSON.stringify(confidence(v.map(x=>x*n/100),.02,.05,2,1)));
}
module.exports={lower,interval,confidence};
