"use strict";
// Exact integer regression for Governance XVII. Run with Node >= 16.
const assert = (ok, msg) => { if (!ok) throw Error(msg); };
const W = [3,5,9,6,10,12]; // AB, AC, AD, BC, BD, CD
const hit = (w,a) => (w >> a) & 1;
function pairings(xs) {
  if (!xs.length) return [[]];
  const [a,...rest] = xs;
  return rest.flatMap((b,i) => pairings(rest.filter((_,j)=>i!==j))
    .map(p=>[[a,b],...p]));
}
const pairs = pairings([0,1,2,3,4,5]);
const maps = pairs.map(P => {
  const m = Array(6);
  for (const [i,j] of P) { m[i]=j; m[j]=i; }
  return m;
});
const D=20;
let aligned=0, mixed=0, games=0, policies=0, robustGrid=0, checks=0;
for (const m of maps) {
  const allIntersect=W.every((w,i)=>(w&W[m[i]])!==0);
  if (allIntersect) aligned++; else mixed++;
  for (let p=0;p<=D;p++) {
    let optimum=-1;
    for(let policy=0;policy<4**6;policy++){
      const acts=W.map((_,i)=>(policy>>(2*i))&3);
      const value=Math.min(...W.map((w,i)=>p*hit(w,acts[i])+(D-p)*hit(w,acts[m[i]])));
      optimum=Math.max(optimum,value);
      policies++;
    }
    const expected=allIntersect?D:Math.max(p,D-p);
    assert(optimum===expected,"known pairing");
    games++;
  }
}
// For exchangeable policy, a=A/D is probability of choosing a member
// of the reported two-set, then uniform within that class. Exact numerator
// over 2D^2: each selected member has weight A or D-A.
for(let p=0;p<=D;p++) {
  let opt=-1;
  for(let A=0;A<=D;A++){
    let worst=Infinity;
    for(const m of maps) for(let i=0;i<6;i++){
      const weight=(y,a)=>hit(W[y],a)?A:D-A;
      let score=0;
      for(let a=0;a<4;a++) score+=hit(W[i],a)*(p*weight(i,a)+(D-p)*weight(m[i],a));
      worst=Math.min(worst,score); checks++;
    }
    const formula=Math.min(2*p*A+(D-p)*D,2*p*A+2*(D-p)*(D-A));
    assert(worst===formula,"exchangeable policy formula");
    opt=Math.max(opt,worst); robustGrid++;
  }
  assert(opt===2*D*Math.max(p,D/2),"unknown pairing");
}
// Exact independent check of a nonexchangeable policy upper bound at p=1/2
// for the complement channel: every pair has disjoint eligible locks.
const complement=maps.find(m=>W.every((w,i)=>(w&W[m[i]])===0));
assert(complement!==undefined,"complement pairing");
for(let i=0;i<6;i++)for(let a=0;a<4;a++)
  assert(hit(W[i],a)+hit(W[complement[i]],a)===1,"pair certificate");
const result={pairings:maps.length,allIntersect:aligned,withDisjointPair:mixed,
  knownPairingGames:games,deterministicPolicyEvaluations:policies,
  robustGridPolicies:robustGrid,robustWorldChannelChecks:checks,assertionFailures:0};
console.log(JSON.stringify(result,null,2));
