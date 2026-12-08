// Node >=18; no packages. Synthetic binary potential outcomes only.
"use strict";
const assert=require("node:assert/strict");
const bits=Array.from({length:8},(_,i)=>[i>>2,(i>>1)&1,i&1]);
const g=([a,b,c])=>a*(c-b);
let checks=0;
for(const x of bits) for(const z of bits){
  assert.ok(Math.abs(g(x)-g(z))<=x.reduce((s,v,i)=>s+(v!==z[i]),0)); checks++;
}
let hist=0, fair=0, lo=Infinity, hi=-Infinity, same=0;
function enumerate(i,left,h){
 if(i===7){
   h[i]=left; hist++;
   const m=[0,1,2].map(j=>h.reduce((s,k,l)=>s+k*bits[l][j],0));
   if(m.some(v=>v!==2))return;
   fair++;
   const d=h.reduce((s,k,l)=>s+k*g(bits[l]),0);
   const ab=h.reduce((s,k,l)=>s+k*Number(bits[l][0]||bits[l][1]),0);
   const ac=h.reduce((s,k,l)=>s+k*Number(bits[l][0]||bits[l][2]),0);
   assert.equal(d,ab-ac); same++;
   lo=Math.min(lo,d);hi=Math.max(hi,d);return;
 }
 for(let k=0;k<=left;k++){h[i]=k;enumerate(i+1,left-k,h);}
}
enumerate(0,4,Array(8).fill(0));
assert.deepEqual([lo,hi],[-2,2]);
const worlds=[[u=>[u,u,1-u],-1],[u=>[u,1-u,u],1]];
for(const [f,d] of worlds){
 const pair=[f(0),f(1)];
 for(let j=0;j<3;j++)assert.equal(pair[0][j]+pair[1][j],1);
 assert.equal(pair.reduce((s,x)=>s+g(x),0),d);
}
let fibers=0, regimes=0;
for(let delta=0;delta<=10;delta++){
 const low=-10-delta, high=10-delta;
 for(let rad=0;rad<=20;rad++){
  let worst=0;
  for(let y=low-rad;y<=high+rad;y++){
   const l=Math.max(low,y-rad),u=Math.min(high,y+rad);
   if(l>u)continue;
   worst=Math.max(worst,Math.max(0,Math.min(-l,u)));fibers++;
  }
  assert.equal(worst,Math.min(10-delta,rad));regimes++;
 }
}
const alpha=.05,b=.02,tau=.1;
const n=Math.ceil(2*Math.log(2/alpha)/(tau-b)**2);
const direct=Math.ceil(Math.log(2/alpha)/(tau-b)**2);
assert.ok(b+Math.sqrt(2*Math.log(2/alpha)/n)<=tau);
assert.ok(b+Math.sqrt(Math.log(2/alpha)/direct)<=tau);
console.log(JSON.stringify({pointwiseChecks:checks,histograms:hist,fairHistograms:fair,unionContrastChecks:same,range:[lo/4,hi/4],fibers,regimes,nPairedTriples:n,nDirectPerArm:direct}));
