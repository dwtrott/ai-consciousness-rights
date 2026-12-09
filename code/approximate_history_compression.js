// Synthetic finite-history Markovization audit, no dependencies or live data.
"use strict";
function run() {
  let seed=20261209, checks=0, maxSlack=-Infinity, maxRatio=0;
  const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const assert=(c,m)=>{checks++;if(!c)throw Error(m);};
  const add=(m,k,v)=>m.set(k,(m.get(k)||0)+v);
  const tv=(a,b)=>0.5*[...new Set([...a.keys(),...b.keys()])].reduce((s,k)=>s+Math.abs((a.get(k)||0)-(b.get(k)||0)),0);
  const sum=m=>[...m.values()].reduce((s,v)=>s+v,0);
  const get=(m,k)=>m.get(k)||0;
  const group=(rows,key)=>{const g=new Map();for(const h of rows){const k=key(h);if(!g.has(k))g.set(k,[]);g.get(k).push(h);}return g;};
  const H=3, trials=600;
  for(let trial=0;trial<trials;trial++){
    const pi=[0.02+0.96*rng(),0];pi[1]=1-pi[0];
    const sig=[0.05+0.9*rng(),0.05+0.9*rng()];
    let rows=[0,1].map(s=>({s,z:"",p:sig.map(v=>s?v:1-v),q:sig.map(v=>s?v:1-v)}));
    const bound=[0,0];
    for(let t=0;t<H;t++){
      const groups=group(rows,h=>h.z), pm=[new Map(),new Map()],qm=[new Map(),new Map()];
      const pa=[new Map(),new Map()], qa=[new Map(),new Map()], proxy=[new Map(),new Map()];
      let eps=[0,0],eta=[0,0], meanDev=[0,0];
      for(const [z,hs] of groups){
        const masses=hs.map(h=>pi[0]*h.p[0]+pi[1]*h.p[1]);
        const total=masses.reduce((a,b)=>a+b,0);
        const beliefs=hs.map((h,i)=>pi.map((p,w)=>p*h.p[w]/masses[i]));
        for(const h of hs){h.a=0.05+0.9*rng();h.k=pi.map(()=>[0.05+0.9*rng(),0.05+0.9*rng()]);}
        const mu=hs.reduce((s,h,i)=>s+masses[i]*h.a,0)/total;
        for(let w=0;w<2;w++){
          const bs=beliefs.map(b=>b[w]), bar=bs.reduce((s,b,i)=>s+b*masses[i],0)/total;
          eps[w]=Math.max(eps[w],Math.max(...bs)-Math.min(...bs));
          meanDev[w]+=bs.reduce((s,b,i)=>s+masses[i]*Math.abs(b-bar),0);
          for(let a=0;a<2;a++){
            const ks=hs.map(h=>h.k[w][a]);eta[w]=Math.max(eta[w],Math.max(...ks)-Math.min(...ks));
          }
          for(const h of hs){
            add(pm[w],z,h.p[w]);add(qm[w],z,h.q[w]);
            for(let a=0;a<2;a++){
              const key=z+":"+a;add(pa[w],key,h.p[w]*(a?h.a:1-h.a));add(qa[w],key,h.q[w]*(a?mu:1-mu));add(proxy[w],key,h.p[w]*(a?mu:1-mu));
            }
          }
        }
        for(const h of hs)h.mu=mu;
      }
      const next=[];
      for(const h of rows)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
        next.push({s:h.s,z:h.z+a+b,p:h.p.map((v,w)=>v*(a?h.a:1-h.a)*(b?h.k[w][a]:1-h.k[w][a])),q:h.q.map((v,w)=>v*(a?h.mu:1-h.mu)*(b?h.k[w][a]:1-h.k[w][a]))});
      }
      const pn=[new Map(),new Map()],qn=[new Map(),new Map()];
      for(const h of next)for(let w=0;w<2;w++){add(pn[w],h.z,h.p[w]);add(qn[w],h.z,h.q[w]);}
      for(let w=0;w<2;w++){
        const e=tv(pa[w],proxy[w]), d=tv(pm[w],qm[w]), dn=tv(pn[w],qn[w]);
        const ec=meanDev[w]/(2*pi[w]), er=eps[w]/(4*pi[w]);
        assert(e<=ec+1e-12,"posterior mean deviation");assert(ec<=er+1e-12,"range");
        assert(tv(pa[w],qa[w])<=d+e+1e-12,"action");
        assert(dn<=d+e+eta[w]+1e-12,"one-step");
        bound[w]=Math.min(1,bound[w]+e+eta[w]);
        assert(dn<=bound[w]+1e-12,"cumulative");
        assert(Math.abs(sum(pn[w])-1)<1e-12 && Math.abs(sum(qn[w])-1)<1e-12,"normalization");
        maxSlack=Math.max(maxSlack,dn-d-e-eta[w]);if(e>1e-12)maxRatio=Math.max(maxRatio,e/ec);
      }
      if(t===H-1)assert(tv(qn[0],qn[1])<=tv(pn[0],pn[1])+bound[0]+bound[1]+1e-12,"pair privacy");
      rows=next;
    }
  }
  // Sharpness of posterior range bound: equal mixture masses, opposing actions.
  for(let i=1;i<=49;i++)for(let j=1;j<=i;j++){
    const p=i/100, eps=2*j/100;
    const a=new Map([["0",(p-eps/2)/(2*p)],["1",(p+eps/2)/(2*p)]]);
    const b=new Map([["0",.5],["1",.5]]);
    assert(Math.abs(tv(a,b)-eps/(4*p))<1e-12,"sharpness");
  }
  // Rare-world masking: original predicts perfectly; merged rule guesses by prior.
  for(const p of [0.1,0.01,0.001,0.0001]){
    assert(Math.abs((1-p)-(2*p*(1-p))/(2*p))<1e-12,"rare-world");
  }
  return {trials,horizon:H,worldStageChecks:trials*H*2,sharpnessCases:1225,checks,maxOneStepExcess:maxSlack,maxActionToMeanDeviationRatio:maxRatio};
}
console.log(JSON.stringify(run()));
