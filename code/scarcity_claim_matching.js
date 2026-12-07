"use strict";
// Run node code/scarcity_claim_matching.js; dependency-free synthetic checks.
function regression() {
  const assert = (p, m) => { if (!p) throw Error(m); };
  const pop = x => { let n=0; for (;x;x&=x-1) n++; return n; };
  function rank(g,n,m,i=0,used=0) {
    if(i===n) return 0;
    let best=rank(g,n,m,i+1,used);
    for(let j=0;j<m;j++) if(!(used&(1<<j)) && (g&(1<<(i*m+j))))
      best=Math.max(best,1+rank(g,n,m,i+1,used|(1<<j)));
    return best;
  }
  function deficiency(g,n,m) {
    let d=0;
    for(let s=0;s<(1<<n);s++){
      let neighbors=0;
      for(let i=0;i<n;i++) if(s&(1<<i)) neighbors|=(g>>(i*m))&((1<<m)-1);
      d=Math.max(d,pop(s)-pop(neighbors));
    }
    return d;
  }
  const stats={graphs:0,orderedWorldPairs:0,strictInformationGains:0,fullyFeasibleWorldPairsWithNoRobustFullMatching:0,threeWorldFixtures:0};
  for(let n=1;n<=3;n++) for(let m=1;m<=3;m++){
    const N=1<<(n*m), ranks=[];
    for(let g=0;g<N;g++){
      ranks[g]=rank(g,n,m);
      assert(n-ranks[g]===deficiency(g,n,m),"Hall deficiency");
      stats.graphs++;
    }
    for(let a=0;a<N;a++) for(let b=0;b<N;b++){
      const robust=ranks[a&b], informed=Math.min(ranks[a],ranks[b]);
      assert(robust<=informed,"information monotonicity");
      assert(n-robust===n-informed+(informed-robust),"deficit decomposition");
      if(informed>robust)stats.strictInformationGains++;
      if(informed===n && robust<n)stats.fullyFeasibleWorldPairsWithNoRobustFullMatching++;
      stats.orderedWorldPairs++;
    }
  }
  // Two claims, two slots: individual robust edges exist, but collide.
  const a=1|(3<<2), b=3|(1<<2);
  assert(rank(a,2,2)===2 && rank(b,2,2)===2 && rank(a&b,2,2)===1,"collision");
  // Three claims, three slots: every pair has a common full assignment,
  // yet all three together have no common full assignment.
  const worlds=[3|(7<<3)|(7<<6),6|(7<<3)|(7<<6),5|(7<<3)|(7<<6)];
  for(let i=0;i<3;i++) for(let j=i+1;j<3;j++){
    assert(rank(worlds[i]&worlds[j],3,3)===3,"pairwise world check");
    stats.threeWorldFixtures++;
  }
  assert(rank(worlds.reduce((x,y)=>x&y),3,3)===2,"triple obstruction");
  // Perfect information cannot fix two unit claims competing for one slot.
  assert(rank(3,2,1)===1,"physical scarcity");
  return stats;
}
console.log(JSON.stringify(regression(),null,2));
