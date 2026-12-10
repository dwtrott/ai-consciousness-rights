"use strict";
// Finite-horizon deterministic updater audit. No packages.
function refine(levels) {
  const out=Array(levels.length);
  for(let t=levels.length-1;t>=0;t--){
    const ids=new Map();
    out[t]=levels[t].map(h=>{
      const sig=JSON.stringify([h.label,Object.entries(h.next||{}).sort(([a],[b])=>a.localeCompare(b)).map(([i,j])=>[i,out[t+1][j]])]);
      if(!ids.has(sig))ids.set(sig,ids.size);
      return ids.get(sig);
    });
  }
  return out;
}
// Independent test for equality of every future input-word trace,
// including undefined input (null). Does not use successor class IDs.
function trace(levels,t,h,word){
  const v=levels[t][h];
  if(word.length===0)return [v.label];
  const j=(v.next||{})[word[0]];
  return j===undefined?[v.label,null]:[v.label,...trace(levels,t+1,j,word.slice(1))];
}
function run(){
  let assertions=0, oneStep=0,twoStep=0,strict=0,partitionChecks=0;
  const check=(p,m)=>{assertions++;if(!p)throw Error(m)};
  const parts=[[0,0,0],[0,0,1],[0,1,0],[0,1,1],[0,1,2]];
  // Three histories; each has two potential observations; missing or
  // either of two terminal output classes. Enumerate all current labels.
  for(let mask=0;mask<8;mask++)for(let n=0;n<729;n++){
    let k=n;
    const root=Array.from({length:3},(_,i)=>{
      const next={};for(const input of ["0","1"]){const j=k%3;k=Math.floor(k/3);if(j)next[input]=j-1}
      return {label:(mask>>i)&1,next};
    });
    const levels=[root,[{label:0},{label:1}]], r=refine(levels)[0];
    for(const p of parts){
      let valid=true;
      for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(p[i]===p[j]){
        for(const word of [[],["0"],["1"]])if(JSON.stringify(trace(levels,0,i,word))!==JSON.stringify(trace(levels,0,j,word)))valid=false;
      }
      if(valid)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)check(p[i]!==p[j]||r[i]===r[j],"coarsest refinement");
      partitionChecks++;
    }
    for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)check((r[i]===r[j])===[[],["0"],["1"]].every(w=>JSON.stringify(trace(levels,0,i,w))===JSON.stringify(trace(levels,0,j,w))),"trace equality");
    if(new Set(r).size>new Set(root.map(h=>h.label)).size)strict++;
    oneStep++;
  }
  // Two roots, full binary input at two stages; every binary labeling
  // of the four middle and eight terminal histories.
  for(let mask=0;mask<4096;mask++){
    const levels=[
      Array.from({length:2},(_,i)=>({label:0,next:{"0":2*i,"1":2*i+1}})),
      Array.from({length:4},(_,i)=>({label:(mask>>i)&1,next:{"0":2*i,"1":2*i+1}})),
      Array.from({length:8},(_,i)=>({label:(mask>>(4+i))&1}))];
    const r=refine(levels);
    const words=[[],["0"],["1"],["0","0"],["0","1"],["1","0"],["1","1"]];
    check((r[0][0]===r[0][1])===words.every(w=>JSON.stringify(trace(levels,0,0,w))===JSON.stringify(trace(levels,0,1,w))),"two-stage trace");
    twoStep++;
  }
  // XOR: equal stochastic successor distributions do not imply updater.
  const xor=[[{label:0,next:{"0":0,"1":1}},{label:0,next:{"0":1,"1":0}}],[{label:0},{label:1}]];
  check(new Set(refine(xor)[0]).size===2,"XOR memory required");
  let best=0;
  for(let policy=0;policy<4;policy++){
    let correct=0;for(let b=0;b<2;b++)for(let y=0;y<2;y++)if(((policy>>y)&1)===(b^y))correct++;
    best=Math.max(best,correct);
  }
  check(best===2,"one-state success 1/2");
  // Missing inputs are treated as distinct in this strict refinement.
  const partial=[[{label:0,next:{"0":0}},{label:0,next:{"1":1}}],[{label:0},{label:1}]];
  check(new Set(refine(partial)[0]).size===2,"strict missing-input distinction");
  // In a support-only updater both roots can merge: 0->0, 1->1.
  // Refinement need not preserve stochastic lumpability: two roots
  // both map to old class c, all successors to old class d, but
  // refined successors have distinct labels and disjoint point masses.
  const originalRows=[[1],[1]], refinedRows=[[1,0],[0,1]];
  check(JSON.stringify(originalRows[0])===JSON.stringify(originalRows[1])&&JSON.stringify(refinedRows[0])!==JSON.stringify(refinedRows[1]),"lumpability not inherited by arbitrary refinement");
  return {oneStep,twoStep,partitionChecks,strict,assertions,xorBestNumerator:best,xorDenominator:4};
}
if(typeof module!=="undefined")module.exports={refine,run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run()));
