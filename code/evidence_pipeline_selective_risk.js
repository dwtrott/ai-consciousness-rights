"use strict";
// Synthetic-only benchmark, no dependencies. Run with Node >=18.
function main(){
  const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const frac=(a,b)=>{const g=gcd(a,b);return [a/g,b/g]};
  const pop=x=>{let n=0;for(;x;x>>=1)n+=x&1;return n};
  // q[k] is integer mass, capTotal is total permitted error mass (sum over sources).
  // Return a rational maximum WRONG ACCEPTED mass, not a conditional rate.
  function bound(q,capTotal,t){
    const r=q.length-1;
    const baseline=q.reduce((a,v,k)=>a+v*Math.min(k,r-k),0);
    if(capTotal<baseline)return null;
    let S=capTotal-baseline, whole=0, coverage=0;
    const rows=q.map((v,k)=>({v,d:Math.abs(r-2*k)})).filter(z=>z.d>=t&&z.d>0).sort((a,b)=>a.d-b.d);
    for(const z of rows)coverage+=z.v;
    for(const {v,d} of rows){
      if(S>=v*d){S-=v*d;whole+=v;}
      else return {wrong:frac(whole*d+S,d),coverage,baseline};
    }
    return {wrong:[whole,1],coverage,baseline};
  }
  // Exact integer completions. Ties never accepted; majority label arbitrary on ties.
  function compositions(n,k,visit,a=[]){
    if(k===1){visit([...a,n]);return;}
    for(let i=0;i<=n;i++)compositions(n-i,k-1,visit,[...a,i]);
  }
  let histograms=0, completions=0, comparisons=0;
  for(let r=2;r<=5;r++)for(let n=1;n<=6;n++)compositions(n,r+1,q=>{
    histograms++;
    const best=Array.from({length:r+1},()=>Array(r*n+1).fill(-1));
    const baseline=q.reduce((a,v,k)=>a+v*Math.min(k,r-k),0);
    function visit(k,cost,flips){
      if(k===r+1){
        completions++;
        for(let t=1;t<=r;t++){
          const w=flips.reduce((a,v,j)=>a+(Math.abs(r-2*j)>=t?v:0),0);
          best[t][cost]=Math.max(best[t][cost],w);
        }return;
      }
      for(let j=0;j<=q[k];j++)visit(k+1,cost+j*Math.abs(r-2*k),[...flips,j]);
    }
    visit(0,baseline,[]);
    for(let t=1;t<=r;t++){
      let b=-1;
      for(let c=0;c<=r*n;c++){
        b=Math.max(b,best[t][c]);const a=bound(q,c,t);
        assert(a===null?b===-1:Math.floor(a.wrong[0]/a.wrong[1])===b,"integer optimum");
        comparisons++;
      }
    }
  });
  // All 16 Boolean functions f(R,T)=a xor bR xor cT xor dRT.
  // Reference label from generator coefficients. Three implementations recover it.
  const fixtures=[];
  for(let mask=0;mask<16;mask++){
    const [a,b,c,d]=[0,1,2,3].map(i=>(mask>>i)&1);
    const f=(R,T)=>a^(b&R)^(c&T)^(d&R&T);
    const H=b|d;
    const table=[f(0,0),f(0,1),f(1,0),f(1,1)];
    const runtime=Number([0,1].some(T=>f(0,T)!==f(1,T)));
    const packed=table.reduce((x,v,i)=>x|(v<<i),0);
    const staticTable=Number((packed&3)!==((packed>>2)&3));
    const reconstructedB=table[0]^table[2], reconstructedD=table.reduce((x,v)=>x^v,0);
    const algebra=reconstructedB|reconstructedD;
    assert([runtime,staticTable,algebra].every(v=>v===H),"clean reference");
    fixtures.push({H,clean:[runtime,staticTable,algebra]});
  }
  const independent=Array.from({length:8},(_,m)=>[m,9**(3-pop(m))]);
  const scenarios=[
    {name:"shared",weights:[[0,900],[7,100]],roots:[0,0,0]},
    {name:"two-roots duplicated",weights:[[0,810],[3,90],[4,90],[7,10]],roots:[0,0,2]},
    {name:"three independent faults",weights:independent,roots:[0,1,2]},
    {name:"three paired faults",weights:[[0,850],[3,50],[5,50],[6,50]],roots:[0,1,2]}
  ];
  const results=[];
  for(const {name,weights,roots} of scenarios){
    for(const dedup of [false,true]){
      const indices=dedup?roots.map((v,i)=>roots.indexOf(v)===i?i:-1).filter(i=>i>=0):[0,1,2];
      const r=indices.length, q=Array(r+1).fill(0), errors=Array(r).fill(0);
      let majorityWrong=0, majorityCoverage=0, unanimousWrong=0, unanimousCoverage=0,total=0;
      for(const {H,clean} of fixtures)for(const [mask,w] of weights){
        const ys=indices.map(i=>clean[i]^((mask>>i)&1));
        const k=ys.reduce((a,b)=>a+b,0), d=Math.abs(r-2*k), wrong=Number(k>r/2)!==H;
        q[k]+=w;total+=w;
        ys.forEach((v,i)=>{if(v!==H)errors[i]+=w});
        if(d>0){majorityCoverage+=w;if(wrong)majorityWrong+=w;}
        if(d===r){unanimousCoverage+=w;if(wrong)unanimousWrong+=w;}
      }
      assert(total===16000&&errors.every(e=>e===total/10),"marginal error");
      const major=bound(q,r*total/10,1), unan=bound(q,r*total/10,r);
      assert(major.coverage===majorityCoverage&&unan.coverage===unanimousCoverage,"coverage");
      assert(majorityWrong*major.wrong[1]<=major.wrong[0]&&unanimousWrong*unan.wrong[1]<=unan.wrong[0],"risk bound");
      results.push({name,dedup,r,total,majorityCoverage,majorityWrong,unanimousCoverage,unanimousWrong,majorityBound:major.wrong,unanimityBound:unan.wrong,q});
    }
  }
  assert(results[4].majorityWrong===448,"independent majority");
  assert(results[6].majorityWrong===2400,"paired majority counterexample");
  assert(results[2].unanimityBound[0]/results[2].unanimityBound[1]===640,"duplicated count bound");
  assert(results[3].unanimityBound[0]/results[3].unanimityBound[1]===160,"source-count bound");
  return {histograms,completions,comparisons,mechanisms:fixtures.length,results};
}
console.log(JSON.stringify(main(), null, 2));
