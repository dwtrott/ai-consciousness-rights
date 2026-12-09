"use strict";
// Exact integer synthetic checks; Node >=18, no dependencies.
// Public atoms: primary success, abstention, A at 1, A at 2, B at 1, B at 2.
function assert(ok, message) { if (!ok) throw Error(message); }
function* compositions(n,k) {
  if (k===1) { yield [n]; return; }
  for(let i=0;i<=n;i++) for(const rest of compositions(n-i,k-1)) yield [i,...rest];
}
function tv(x,y) {
  const d=x.reduce((s,v,i)=>s+Math.abs(v-y[i]),0);
  assert(d%2===0,"integer TV"); return d/2;
}
function sum(x) { return x.reduce((a,b)=>a+b,0); }
function route(x) { return [x[0],x[1],x[2]+x[3],x[4]+x[5]]; }
function timing(x) { return [x[0],x[1],x[2]+x[4],x[3]+x[5]]; }
function stats(x,y) {
  const a=x.slice(2), b=y.slice(2);
  return {q:Math.min(sum(a),sum(b)), C:Math.max(sum(a),sum(b)),
    B:Math.max(x[3],y[5]), delta:tv(x,y)};
}
function legal(j,L) { return j===0?(L?[1,2,3,5]:[1,2,5]):(L?[1,3,4,5]:[1,3,4]); }
function laws(n,p,j,L) {
  const atoms=legal(j,L);
  return [...compositions(n,atoms.length)].map(row=>{
    const x=[p*n,0,0,0,0,0];
    atoms.forEach((a,i)=>x[a]=(n-p)*row[i]);
    return x;
  });
}
function optimum(N,p,C,B,d,L) {
  return Math.min(N-p,C,d+(L?2*B:0));
}
function witness(N,p,C,B,d,L) {
  const a=optimum(N,p,C,B,d,L), m=L?Math.max(0,a-d):0, u=a-m;
  assert(m%2===0 && u%2===0,"even grid");
  return [[p,N-p-a,u/2,m/2,0,(m+u)/2],
          [p,N-p-a,0,(m+u)/2,u/2,m/2]];
}
function run() {
  let comparisons=0, strict=0, marginalFailures=0, sharp=0;
  const n=8;
  // Independent oracle enumerates all conditional decision laws on a fixed grid,
  // then evaluates full public probability vectors directly.
  for(const L of [0,1]) for(let p=0;p<=n;p++) {
    const xs=laws(n,p,0,L),ys=laws(n,p,1,L),N=n*n;
    for(const x of xs) for(const y of ys) {
      assert(sum(x)===N && sum(y)===N,"normalization");
      const s=stats(x,y);
      const ub=optimum(N,p*n,s.C,s.B,s.delta,L);
      assert(s.q<=ub,"upper bound");
      if(s.q<ub) strict++;
      if(tv(route(x),route(y))===0 && tv(timing(x),timing(y))===0 && s.delta>0) marginalFailures++;
      comparisons++;
    }
  }
  // Construct and independently evaluate every cap combination on an eighth grid;
  // denominator 16 accommodates half-mass splits in the attaining policy.
  const N=16;
  for(const L of [0,1]) for(let p=0;p<=N;p+=2)
    for(let C=0;C<=N;C+=2) for(let B=0;B<=N;B+=2)
      for(let d=0;d<=N;d+=2) {
        const [x,y]=witness(N,p,C,B,d,L),s=stats(x,y);
        assert(sum(x)===N && sum(y)===N,"witness normalization");
        for(const [j,z] of [[0,x],[1,y]]) {
          assert(z.every(v=>Number.isInteger(v)&&v>=0),"witness masses");
          assert(z.every((v,i)=>i===0 || legal(j,L).includes(i) || v===0),"legal route/time");
        }
        assert(s.C<=C && s.B<=B && s.delta<=d,"witness caps");
        assert(s.q===optimum(N,p,C,B,d,L),"sharp coverage");
        assert(tv(route(x),route(y))===0 && tv(timing(x),timing(y))===0,"marginals");
        sharp++;
      }
  const fixture=[0,1].map(L=>{
    const [x,y]=witness(16,8,8,0,0,L);
    const z=stats(x,y);
    return {L,privacy:z.delta/16,coverage:(8+z.q)/16};
  });
  // Full marginal-private coverage with no delay: half of cases need appeals,
  // choose each route equally, so full-transcript TV is 1/2.
  const [x,y]=witness(16,8,8,0,8,0);
  assert(tv(x,y)===8 && tv(route(x),route(y))===0 && tv(timing(x),timing(y))===0,"separation");
  const [u,v]=witness(16,8,8,2,4,1);
  assert(stats(u,v).q===8 && stats(u,v).delta===4 && stats(u,v).B===2,"mixed tradeoff");
  return {comparisons,strict,marginalFailures,sharp,fixture,assertionFailures:0};
}
console.log(JSON.stringify(run()));
