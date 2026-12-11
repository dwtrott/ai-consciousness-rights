"use strict";
// Exact unfolded cost/gain hull and stopping-threshold collisions.
// Node >=18, no dependencies. All arithmetic uses BigInt.
function verify() {
  const assert=(v,m)=>{if(!v)throw Error(m)};
  const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
  function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
  function frac(a,b){const d=gcd(a,b);return String(a/d)+"/"+String(b/d)}
  function hull(points){
    const by=new Map();
    for(const [c,g] of points)if(!by.has(c)||by.get(c)<g)by.set(c,g);
    const h=[];
    for(const [c,g] of [...by].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0)){
      if(h.length&&g<=h.at(-1)[1])continue;
      while(h.length>1){
        const [a,b]=h.slice(-2);
        if((b[1]-a[1])*(c-b[0])>(g-b[1])*(b[0]-a[0]))break;
        h.pop();
      }
      h.push([c,g]);
    }
    return h;
  }
  function solve(J,P,Q){
    const C=2n**BigInt(2*J+1),G=C*Q**BigInt(J),zero=[[0n,0n]],dp=new Map();
    const get=(i,j)=>dp.get(i+","+j)||zero;
    for(let i=J;i>=0;i--)for(let j=J;j>=0;j--){
      const w=i===j?G*P**BigInt(i)/Q**BigInt(i):0n;
      const points=[[0n,0n]];
      for(const [c,g] of get(i+1,j))for(const [d,h] of get(i,j+1)){
        assert((c+d)%2n===0n&&(g+h)%2n===0n,"integer scale");
        points.push([C+(c+d)/2n,w+(g+h)/2n]);
      }
      dp.set(i+","+j,hull(points));
    }
    // First edge slope is the maximal gain/count ratio, in physical normalized units.
    const tau=(i,j)=>{const [c,g]=get(i,j)[1];return [g*C,c*G]};
    const root=get(0,0);
    return {tau,vertices:root.length,coords:()=>root.map(([c,g])=>[frac(c,C),frac(g,G)])};
  }
  let collisions=0,configs=0; const rows=[],controls=[];
  for(let J=3;J<=9;J++)for(let k=2;k<J;k++){
    const P=3n,Q=2n**BigInt(k+1)-1n;
    const s=solve(J,P,Q),bound=2+J*(J+1)/2,improved=bound-(J-k);
    for(let i=k;i<J;i++){
      const price=[P**BigInt(i+1),3n*Q**BigInt(i+1)];
      assert(cmp(s.tau(i,i-k),price)===0,"first collision state");
      assert(cmp(s.tau(i+1,i),price)===0,"second collision state");
      collisions++;
    }
    assert(s.vertices<=improved,"sharpened bound");
    // Equality is an observation for these cases, not an assumed general theorem.
    rows.push({J,k,r:frac(P,Q),vertices:s.vertices,bound,improved});
    configs++;
    if(J===3&&k===2)assert(s.vertices===7,"first interior counterexample");
  }
  // Check threshold-order reversal on both sides, and project's parameter.
  for(const [P,Q] of [[2n,5n],[3n,7n],[1n,2n],[3367n,4096n]]){
    const s=solve(3,P,Q),direction=cmp(s.tau(2,0),s.tau(3,2));
    const sign=3n*Q-7n*P;
    assert(direction===(sign>0n?1:sign<0n?-1:0),"ordering reversal");
    controls.push({r:frac(P,Q),direction,vertices:s.vertices,
      tau20:frac(...s.tau(2,0)),tau32:frac(...s.tau(3,2))});
    configs++;
  }
  const example=solve(3,3n,7n).coords();
  assert(example.length===7,"example size");
  return {configs,collisions,rows,controls,example};
}
console.log(JSON.stringify(verify(),null,2));
