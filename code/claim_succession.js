"use strict";
// Exact finite regression; run node code/claim_succession.js
function regression(){
  const assert=(x,msg)=>{if(!x)throw Error(msg)};
  const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
  const stats={families:0,allocationChecks:0,binarySignalPartitions:0,lotteryGridPoints:0};
  for(let n=1;n<=4;n++){
    const full=(1<<n)-1;
    for(let f=1;f<(1<<full);f++){
      const worlds=[];for(let s=1;s<=full;s++)if(f&(1<<(s-1)))worlds.push(s);
      const inter=worlds.reduce((a,b)=>a&b,full), union=worlds.reduce((a,b)=>a|b,0);
      let single=false,minAll=n+1;
      for(let a=0;a<=full;a++){
        const hit=worlds.every(s=>(a&s)!==0);
        const cover=worlds.every(s=>(a&s)===s);
        if(pc(a)===1&&hit)single=true;
        if(cover)minAll=Math.min(minAll,pc(a));
        stats.allocationChecks++;
      }
      assert(single===(inter!==0),"one performance");
      assert(minAll===pc(union),"universal per-token coverage");
      stats.families++;
      if(n<=3){
        for(let p=1;p<(1<<worlds.length)-1;p++){
          const cells=[worlds.filter((_,i)=>p&(1<<i)),worlds.filter((_,i)=>!(p&(1<<i)))];
          const criterion=cells.every(cell=>cell.reduce((a,b)=>a&b,full)!==0);
          let feasible=false;
          for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(worlds.every((s,i)=>s&(1<<((p&(1<<i))?x:y))))feasible=true;
          assert(criterion===feasible,"binary signal");
          stats.binarySignalPartitions++;
        }
      }
    }
    // n mutually exclusive singleton possibilities; integer lottery weights / n.
    let best=-1;
    function weights(prefix,left){
      if(prefix.length===n-1){
        const w=[...prefix,left];best=Math.max(best,Math.min(...w));stats.lotteryGridPoints++;return;
      }
      for(let j=0;j<=left;j++)weights([...prefix,j],left-j);
    }
    weights([],n);assert(best===1,"uniform lottery sharp");
  }
  // Neither singleton choice is robust for mutually exclusive successors.
  assert((1&2)===0,"exclusive worlds");
  // An empty eligibility world makes guaranteed success impossible for every action.
  assert([0,1,2,3].every(a=>(a&0)===0),"no eligible successor");
  return stats;
}
console.log(JSON.stringify(regression(), null, 2));
