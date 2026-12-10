// Exact integer audit of the deadline/checkpoint timing model. Node >=18.
"use strict";
function audit() {
  const stats={intervalFamilies:0,coverCandidates:0,packingCandidates:0,probabilityBudgets:0,historyLaws:0,privacyPairs:0,causalPrefixPairs:0,negativeFixtures:0};
  const assert=(v,msg)=>{if(!v) throw Error(msg);};
  const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
  const interval=(a,b)=>((1<<(b+1))-1)^((1<<a)-1);
  function greedy(family) {
    let cover=0, packed=[];
    for(const w of [...family].sort((a,b)=>a.b-b.b||a.a-b.a)){
      if(!(cover&w.mask)){cover|=1<<w.b;packed.push(w);}
    }
    return {cover,packed};
  }
  // All nonempty interval families on up to four slots; independent brute force.
  for(let T=1;T<=4;T++){
    const all=[];
    for(let a=0;a<T;a++)for(let b=a;b<T;b++)all.push({a,b,mask:interval(a,b)});
    for(let f=1;f<(1<<all.length);f++){
      const family=all.filter((_,i)=>f>>i&1);
      const {cover,packed}=greedy(family);
      let best=T, maxPack=0;
      for(let s=0;s<(1<<T);s++){
        stats.coverCandidates++;
        if(family.every(w=>w.mask&s))best=Math.min(best,pc(s));
      }
      for(let s=0;s<(1<<family.length);s++){
        let used=0,ok=true;
        for(let i=0;i<family.length;i++)if(s>>i&1){
          if(used&family[i].mask){ok=false;break;}
          used|=family[i].mask;
        }
        stats.packingCandidates++;
        if(ok)maxPack=Math.max(maxPack,pc(s));
      }
      assert(best===maxPack&&best===pc(cover)&&best===packed.length,"interval duality");
      stats.intervalFamilies++;
    }
  }
  // Enumerate all update histories for homogeneous deadlines, including none.
  // Probability units are fifths, so no numerical tolerance is needed.
  const D=5;
  for(let T=1;T<=7;T++)for(let d=0;d<T;d++){
    const family=Array.from({length:T},(_,a)=>({a,b:Math.min(T-1,a+d),mask:interval(a,Math.min(T-1,a+d))}));
    const {cover,packed}=greedy(family), H=Math.ceil(T/(d+1));
    assert(pc(cover)===H&&packed.length===H,"homogeneous count");
    for(let c=0;c<=D;c++)for(let delta=0;delta<=D;delta++){
      const p=Math.max(0,c-delta), v=c-p;
      const laws=[];
      for(let h=0;h<(1<<T);h++){
        const active=family.filter((_,i)=>h>>i&1);
        const fallback=active.reduce((s,w)=>s|(1<<w.b),0);
        const law=new Map();
        for(const [s,w] of [[cover,p],[fallback,v],[0,D-c]])law.set(s,(law.get(s)||0)+w);
        const success=[...law].reduce((acc,[s,w])=>acc+(active.every(x=>x.mask&s)?w:0),0);
        assert(success>=(h?c:D),"deadline");
        assert([...law.values()].reduce((a,b)=>a+b,0)===D,"mass");
        laws.push(law);stats.historyLaws++;
      }
      const baseline=[...laws[0]].reduce((a,[s,w])=>a+pc(s)*w,0);
      assert(baseline===H*p,"sharp cost");
      for(const w of packed){
        const hit=[...laws[0]].reduce((a,[s,x])=>a+((s&w.mask)?x:0),0);
        assert(hit>=c-delta,"disjoint window lower bound");
      }
      for(let i=0;i<laws.length;i++)for(let j=i+1;j<laws.length;j++){
        const a=laws[i],b=laws[j], keys=new Set([...a.keys(),...b.keys()]);
        let diff=0;for(const k of keys)diff+=Math.abs((a.get(k)||0)-(b.get(k)||0));
        assert(diff<=2*delta,"pairwise TV");
        stats.privacyPairs++;
        // If two histories share their arrivals through a slot, their public
        // prefix distributions must agree through that slot (causality).
        for(let t=0;t<T;t++){
          const prefix=(1<<(t+1))-1;
          if((i&prefix)!==(j&prefix))break;
          function project(law){
            const z=new Map();
            for(const [s,w] of law)z.set(s&prefix,(z.get(s&prefix)||0)+w);
            return z;
          }
          const aa=project(a),bb=project(b);
          for(const k of new Set([...aa.keys(),...bb.keys()]))
            assert((aa.get(k)||0)===(bb.get(k)||0),"causal prefix");
          stats.causalPrefixPairs++;
        }
      }
      stats.probabilityBudgets++;
    }
  }
  // Negative fixtures: truthful count leaks despite identical times; authentic
  // historical read is insufficient for a later effect after intervening update.
  const times=[1,3,5], a=times.map(t=>[t,0]), b=times.map(t=>[t,t>=3?1:0]);
  assert(JSON.stringify(a)!==JSON.stringify(b),"exact global count leaks");
  stats.negativeFixtures++;
  const cert={status:"pending",generation:4,signedAt:1};
  const state={status:"completed",generation:5,now:2};
  assert(cert.signedAt<state.now&&cert.status==="pending"&&state.status==="completed","stale valid read");
  assert(!(cert.generation===state.generation&&state.status==="pending"),"atomic guard rejects");
  stats.negativeFixtures++;
  return stats;
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(),null,2));
