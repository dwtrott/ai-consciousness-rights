'use strict';
// Exhaustive integer regression for the manuscript. Node >=18.
function verify() {
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const low=(m,a,b0,b1,B0,B1,B)=>{
    const A=a.reduce((x,y)=>x+y,0);
    const s1=a.reduce((s,x,i)=>s+Math.max(0,x+b1[i]-m[i]),0);
    const s0=a.reduce((s,x,i)=>s+Math.min(x,b0[i]),0);
    return s1-s0-Math.min(B,Math.min(B1,s1)+Math.min(B0,A-s0));
  };
  let assignments=0,configs=0,comparisons=0;
  for(let n=1;n<=4;n++){
    const M=1<<n, full=M-1, c0=(1<<Math.floor(n/2))-1,c1=full^c0;
    const pop=Array.from({length:M},(_,x)=>x.toString(2).replace(/0/g,"").length);
    const cells=x=>[pop[x&c0],pop[x&c1]];
    const m=cells(full), hist=new Map(), stride=n+1;
    for(let w=1;w<M;w++)for(let y0=0;y0<M;y0++)for(let y1=0;y1<M;y1++){
      const a=cells(w), b0=cells(y0),b1=cells(y1), key=[...a,...b0,...b1].join(",");
      if(!hist.has(key))hist.set(key,{a,b0,b1,lo:Array(stride*stride).fill(Infinity),hi:Array(stride*stride).fill(-Infinity)});
      const h=hist.get(key);
      for(let t0=0;t0<M;t0++)for(let t1=0;t1<M;t1++){
        const e0=pop[t0^y0],e1=pop[t1^y1], idx=e0*stride+e1;
        const d=pop[t1&w]-pop[t0&w];
        h.lo[idx]=Math.min(h.lo[idx],d);h.hi[idx]=Math.max(h.hi[idx],d);
        assignments++;
      }
    }
    for(const {a,b0,b1,lo,hi} of hist.values()){
      configs++;
      for(let B0=0;B0<=n;B0++)for(let B1=0;B1<=n;B1++)for(let B=0;B<=2*n;B++){
        let l=Infinity,u=-Infinity;
        for(let e0=0;e0<=B0;e0++)for(let e1=0;e1<=B1&&e0+e1<=B;e1++){
          const idx=e0*stride+e1;l=Math.min(l,lo[idx]);u=Math.max(u,hi[idx]);
        }
        check(l===low(m,a,b0,b1,B0,B1,B),"lower endpoint mismatch");
        check(u===-low(m,a,b1,b0,B1,B0,B),"upper endpoint mismatch");
        comparisons+=2;
      }
    }
  }
  // Exact sign reversal witness: 1000 units per arm; rare class has 10.
  // Both worlds have six classification errors in each arm.
  const group={m:1000,a:10,proxy0:2,proxy1:8};
  const worldA={true0:2,true1:8,inside0:0,inside1:0,outside0:6,outside1:6};
  const worldB={true0:8,true1:2,inside0:6,inside1:6,outside0:0,outside1:0};
  for(const w of [worldA,worldB]){
    check(w.inside0+w.outside0===6&&w.inside1+w.outside1===6,"error witness");
    check(Math.abs(w.true0-group.proxy0)===w.inside0&&Math.abs(w.true1-group.proxy1)===w.inside1,"truth witness");
  }
  check(worldA.true1-worldA.true0===6&&worldB.true1-worldB.true0===-6,"sign reversal");
  // Here target proxy counts are observed via a verified class, unlike the
  // latent-class general formula (which uses only overall cell counts).
  check(Math.max(-10,8-2-12)===-6,"rare-class pooled lower bound");
  return {assignments,configs,comparisons,signReversalAccuracy:0.994};
}
console.log(JSON.stringify(verify(),null,2));
