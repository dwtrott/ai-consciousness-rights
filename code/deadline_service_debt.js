// Dependency-free Node.js regression. No live models, data or network.
"use strict";
const assert = (b,m) => {if(!b) throw Error(m);};
function edf(jobs,c) {
  const done = new Set(), expired = [];
  for(let t=0;t<c.length;t++){
    const eligible=jobs.map((j,i)=>({...j,i})).filter(j=>!done.has(j.i)&&j.r<=t&&t<=j.d)
      .sort((a,b)=>a.d-b.d||a.i-b.i);
    for(const j of eligible.slice(0,c[t])) done.add(j.i);
  }
  for(let i=0;i<jobs.length;i++) if(!done.has(i)) expired.push(i);
  return {served:done.size,expired};
}
// Independent exact enumeration of assignment or nonperformance by job.
function optimum(jobs,c){
  let best=0; const rem=c.slice();
  function dfs(i,k){
    if(i===jobs.length){best=Math.max(best,k);return;}
    dfs(i+1,k);
    for(let t=jobs[i].r;t<=jobs[i].d;t++) if(rem[t]){
      rem[t]--;dfs(i+1,k+1);rem[t]++;
    }
  }
  dfs(0,0);return best;
}
function demand(jobs,a,b){return jobs.filter(j=>j.r>=a&&j.d<=b).length;}
function deficits(jobs,c){
  // Maximum sum of positive deficits over disjoint intervals; DP.
  const dp=Array(c.length+1).fill(0);
  for(let b=0;b<c.length;b++){
    dp[b+1]=dp[b];
    for(let a=0;a<=b;a++){
      const cap=c.slice(a,b+1).reduce((x,y)=>x+y,0);
      dp[b+1]=Math.max(dp[b+1],dp[a]+demand(jobs,a,b)-cap);
    }
  }
  return dp[c.length];
}
function pop(x){let n=0;for(;x;x>>=1)n+=x&1;return n;}
function robust(jobs,T,budget){
  for(let a=0;a<T;a++) for(let b=a;b<T;b++)
    if(demand(jobs,a,b)>Math.max(0,b-a+1-budget))return false;
  return true;
}
function run(){
 let batches=0, cases=0, robustCases=0, infeasible=0, robustFeasible=0, multiCapacity=0;
 for(let T=1;T<=4;T++){
  const windows=[];for(let r=0;r<T;r++)for(let d=r;d<T;d++)windows.push({r,d});
  function check(jobs){
   batches++;
   const success=[];
   for(let mask=0;mask<2**T;mask++){
     const c=Array.from({length:T},(_,t)=>(mask>>t)&1);
     const best=optimum(jobs,c), result=edf(jobs,c);
     assert(best===result.served,"EDF mismatch");
     assert(jobs.length-best===deficits(jobs,c),"interval certificate mismatch");
     success.push(best===jobs.length);cases++;if(best<jobs.length)infeasible++;
   }
   for(let b=0;b<=T;b++){
     const actual=success.every((s,m)=>T-pop(m)>b||s);
     assert(actual===robust(jobs,T,b),"outage certificate mismatch");
     robustCases++;if(actual)robustFeasible++;
   }
   // Capacity two at alternating positions, including unavailable slots.
   for(let mask=0;mask<2**T;mask++){
     const c=Array.from({length:T},(_,t)=>((mask>>t)&1)*2);
     const best=optimum(jobs,c);
     assert(best===edf(jobs,c).served,"multi capacity EDF");
     assert(jobs.length-best===deficits(jobs,c),"multi capacity interval");
     multiCapacity++;
   }
  }
  function gen(jobs,start){check(jobs);if(jobs.length===4)return;
   for(let k=start;k<windows.length;k++)gen(jobs.concat(windows[k]),k);
  }
  gen([],0);
 }
 const jobs=[{r:0,d:1}];
 assert(edf(jobs,[1,0]).served===1&&edf(jobs,[0,1]).served===1&&edf(jobs,[0,0]).served===0,"scenario envelope");
 const urgent=[{r:0,d:2},{r:1,d:1}];
 assert(edf(urgent,[0,1,1]).served===2,"deadline example");
 return {batches,cases,robustCases,infeasible,robustFeasible,multiCapacity,failures:0};
}
console.log(JSON.stringify(run()));
