"use strict";
// Run: node code/cluster_private_calibration.js
// Exact integer synthetic checks; no empirical data.
function run(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const stats={sizeVectors:0,aggregateDesigns:0,subsetComparisons:0,varianceChecks:0,halfMarginalLaws:0,zeroEventSharpnessChecks:0};
 for(let C=1;C<=5;C++)for(let M=1;M<=5;M++){
  const groups=new Map();
  function visit(s){
   if(s.length<C){for(let n=1;n<=M;n++)visit([...s,n]);return;}
   const N=s.reduce((a,b)=>a+b,0),sq=s.reduce((a,b)=>a+b*b,0);
   const bias=s.reduce((a,b)=>a+Math.max(0,C*b-N),0);
   let maxSubset=0,varianceNumerator=0;
   for(let mask=0;mask<2**C;mask++){
    let tot=0,count=0;for(let i=0;i<C;i++)if(mask&(1<<i)){tot+=s[i];count++;}
    maxSubset=Math.max(maxSubset,Math.abs(C*tot-N*count));
    varianceNumerator+=(2*tot-N)**2;stats.subsetComparisons++;
   }
   assert(maxSubset===bias,"weight TV");
   assert(varianceNumerator===2**C*sq,"perfect correlation variance");
   stats.varianceChecks++;stats.sizeVectors++;
   const prev=groups.get(N)||[0,0];groups.set(N,[Math.max(prev[0],sq),Math.max(prev[1],bias)]);
  }
  visit([]);
  for(const [N,[sq,bias]] of groups){
   let left=N-C;const packed=Array(C).fill(1);
   for(let i=0;i<C;i++){const extra=Math.min(M-1,left);packed[i]+=extra;left-=extra;}
   assert(left===0,"packed feasibility");
   assert(sq===packed.reduce((a,b)=>a+b*b,0),"sharp squared sizes");
   assert(bias===packed.reduce((a,b)=>a+Math.max(0,C*b-N),0),"sharp weight TV");
   stats.aggregateDesigns++;
  }
 }
 // All joint laws with denominator four and every bit marginal 1/2.
 for(let n=1;n<=4;n++){
  let maximum=-1;const d=2**n;
  function law(v,left){
   if(v.length===d-1){
    const w=[...v,left];
    for(let bit=0;bit<n;bit++){let pos=0;for(let i=0;i<d;i++)if(i&(1<<bit))pos+=w[i];if(pos!==2)return;}
    assert(w[0]<=2,"zero event bound");maximum=Math.max(maximum,w[0]);stats.halfMarginalLaws++;return;
   }
   for(let k=0;k<=left;k++)law([...v,k],left-k);
  }
  law([],4);assert(maximum===2,"sharp zero event");stats.zeroEventSharpnessChecks++;
 }
 const alpha=.05;
 const zeroUpper=C=>1-alpha**(1/C);
 const radius=(m,alpha,neff)=>Math.min(1,Math.sqrt((m*Math.log(2)+Math.log(1/alpha))/(2*neff)));
 return {stats,fixture:{iidZeroProbability:.9**100,clusterZeroProbability:.9**10,iidUpper:zeroUpper(100),clusterUpper:zeroUpper(10),iidRadius:radius(5,.025,1000),clusterRadius:radius(5,.025,100),unknownSizeNeff:10000/892,unknownSizeWeightTV:880/2000}};
}
console.log(JSON.stringify(run(),null,2));
