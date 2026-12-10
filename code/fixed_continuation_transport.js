"use strict";
// Exact integer regression; no external dependencies. All quantities scaled by D.
function run() {
  const D=8;
  let checks=0, cases=0, strict=0, normalizedSharp=0, maxGap=0;
  const assert=(x,msg)=>{checks++;if(!x)throw Error(msg)};
  // p,m two-state measures scaled by D; m may be unnormalized up to mass 2.
  // K has two binary-output rows with probabilities scaled by D.
  for(let p=0;p<=D;p++) for(let a=0;a<=2*D;a++) for(let b=0;b<=2*D-a;b++)
  for(let u=0;u<=D;u++) for(let v=0;v<=D;v++){
    const e=[p-a,D-p-b], c=e[0]+e[1], B=Math.abs(e[0])+Math.abs(e[1]);
    const delta=Math.abs(u-v), t=e[0]*u+e[1]*v, other=c*D-t;
    const actual=Math.abs(t)+Math.abs(other);
    const refined=D*Math.abs(c)+delta*(B-Math.abs(c));
    assert(actual<=refined,"transport L1");
    assert(refined<=D*B,"dominance");
    const lo=Math.min(u,v), hi=Math.max(u,v);
    // score bounds scaled by 2D^2
    const lower=2*c*lo-(B-c)*(hi-lo);
    const upper=2*c*lo+(B+c)*(hi-lo);
    assert(lower<=2*t && 2*t<=upper,"directional score");
    if(c===0){assert(actual===refined,"binary normalized sharpness"); normalizedSharp++;}
    if(refined<D*B)strict++;
    maxGap=Math.max(maxGap,D*B-refined);cases++;
  }
  // Two-stage signed-flow cancellation; world 0: p1=(.9,.1), proxy=(.5,.5).
  // At stage 2 identity transition; posterior proxy is corrected.
  // Units tenths; signed residuals A0 and A1 cancel after transport.
  const A0=[-4,4], A1=[4,-4];
  assert(A0.every((a,i)=>a+A1[i]===0),"cross-stage cancellation");
  assert(A0.concat(A1).reduce((s,x)=>s+Math.abs(x),0)===16,"old bound");
  // Fixed continuation emits a fair bit independent of intermediate private state.
  // TV for final output 0; TV if the private class becomes linkable .8.
  const full0=[9,9,1,1],full1=[1,1,9,9]; // denominator 20
  assert(full0[0]+full0[2]===full1[0]+full1[2],"final bit marginal");
  assert(full0.reduce((s,x,i)=>s+Math.abs(x-full1[i]),0)===32,"linked TV");
  return {cases,checks,strict,normalizedSharp,maxGapScaled:maxGap,scale:D*D};
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined" && require.main===module)console.log(JSON.stringify(run()));
