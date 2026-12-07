"use strict";
// Run: node code/deadline_correlated_outages.js
// Exhaust every nonempty family of binary capacity scenarios for T<=3.
function run(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const pop=x=>{let n=0;for(;x;x>>=1)n+=x&1;return n};
 const stats={jobBatches:0,worldFamilies:0,strictPointwiseOverestimates:0,budgetChecks:0};
 for(let T=1;T<=3;T++){
  const N=1<<T, windows=[];
  for(let a=0;a<T;a++)for(let b=a;b<T;b++)windows.push(((1<<(b-a+1))-1)<<a);
  function check(jobs){
   stats.jobBatches++;
   // Independent exact assignment; used slots are distinct.
   function optimum(c,i=0){if(i===jobs.length)return 0;
    let best=optimum(c,i+1);
    for(let s=0;s<T;s++)if((c&jobs[i]&(1<<s))!==0)
     best=Math.max(best,1+optimum(c^(1<<s),i+1));
    return best;
   }
   const deficits=Array.from({length:N},(_,c)=>jobs.length-optimum(c));
   // A union of disjoint intervals may be replaced by its contiguous
   // components: merging adjacent intervals can only increase demand.
   const demand=Array.from({length:N},(_,s)=>jobs.filter(j=>(j&s)===j).length);
   for(let family=1;family<(1<<N);family++){
    const worlds=Array.from({length:N},(_,c)=>c).filter(c=>family&(1<<c));
    const exact=Math.max(...worlds.map(c=>deficits[c]));
    const robust=Math.max(...demand.map((d,s)=>d-Math.min(...worlds.map(c=>pop(c&s)))));
    ck(exact===robust,"joint certificate");
    const pointwise=worlds.reduce((a,c)=>a&c,N-1);
    ck(deficits[pointwise]>=exact,"pointwise upper bound");
    if(deficits[pointwise]>exact)stats.strictPointwiseOverestimates++;
    stats.worldFamilies++;
   }
   for(let q=0;q<=T;q++){
    const exact=Math.max(...deficits.filter((_,c)=>T-pop(c)<=q));
    const formula=Math.max(...demand.map((d,s)=>d-Math.max(0,pop(s)-q)));
    ck(exact===formula,"bounded budget");stats.budgetChecks++;
   }
  }
  function gen(jobs,start){check(jobs);if(jobs.length===3)return;
   for(let j=start;j<windows.length;j++)gen(jobs.concat(windows[j]),j);
  }
  gen([],0);
 }
 return stats;
}
console.log(JSON.stringify(run()));
