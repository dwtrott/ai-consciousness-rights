"use strict";
// Exhaustive synthetic regression; run with Node.js. No external dependencies.
function run(){
 const assert=(x)=>{if(!x)throw Error("assertion failed")};
 const pop=x=>{let s=0;while(x){x&=x-1;s++}return s};
 const choose=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)};
 const counts={games:0,initialPlans:0,worldPlanPairs:0,budgetChecks:0,repairCandidates:0,minimaxCountChecks:0,expectedDeficitChecks:0};
 for(let n=2;n<=7;n++)for(let k=1;k<n;k++){
  const worlds=Array.from({length:1<<n},(_,i)=>i).filter(i=>pop(i)===k), N=worlds.length;
  for(let r=0;r<=k;r++){
   counts.games++;
   const cols=worlds.map(()=>Array(k-r+1).fill(0)), colLoss=worlds.map(()=>Array(k-r+1).fill(0));
   let plans=0;
   for(const A of worlds)for(let R=A;;R=(R-1)&A){
    if(pop(R)===r){
     plans++;counts.initialPlans++;
     const candidates=worlds.filter(B=>(B&R)===R).map(B=>[B,pop(A&~B)]);
     const row=Array(k-r+1).fill(0),loss=Array(k-r+1).fill(0);
     for(let wi=0;wi<N;wi++){
      const W=worlds[wi], j=pop(A&~W), ell=pop(R&~W);
      counts.worldPlanPairs++;
      const best=Array(k-r+1).fill(-1);
      for(const [B,d] of candidates){counts.repairCandidates++;best[d]=Math.max(best[d],pop(B&W))}
      for(let b=0;b<=k-r;b++){
       if(b)best[b]=Math.max(best[b],best[b-1]);
       const deficit=k-best[b], predicted=Math.max(ell,j-b);
       assert(deficit===predicted);counts.budgetChecks++;
       if(!deficit){row[b]++;cols[wi][b]++}
       loss[b]+=deficit;colLoss[wi][b]+=deficit;
      }
     }
     for(let b=0;b<=k-r;b++){
      let numerator=0, expectedNumerator=0;
      for(let j=0;j<=b;j++)numerator+=choose(k-r,j)*choose(n-k,j);
      for(let ell=0;ell<=r;ell++)for(let m=0;m<=k-r;m++)
       expectedNumerator+=choose(r,ell)*choose(k-r,m)*choose(n-k,ell+m)*Math.max(ell,ell+m-b);
      assert(row[b]===numerator);counts.minimaxCountChecks++;
      assert(loss[b]===expectedNumerator);counts.expectedDeficitChecks++;
     }
    }
    if(R===0)break;
   }
   assert(plans===N*choose(k,r));
   for(let b=0;b<=k-r;b++){
    let numerator=0,expectedNumerator=0;
    for(let j=0;j<=b;j++)numerator+=choose(k-r,j)*choose(n-k,j);
    for(let ell=0;ell<=r;ell++)for(let m=0;m<=k-r;m++)
     expectedNumerator+=choose(r,ell)*choose(k-r,m)*choose(n-k,ell+m)*Math.max(ell,ell+m-b);
    for(let wi=0;wi<N;wi++){
     assert(cols[wi][b]*N===numerator*plans);counts.minimaxCountChecks++;
     assert(colLoss[wi][b]*N===expectedNumerator*plans);counts.expectedDeficitChecks++;
    }
   }
  }
 }
 return counts;
}
console.log(JSON.stringify(run(), null, 2));
