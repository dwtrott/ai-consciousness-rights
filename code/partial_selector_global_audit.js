"use strict";
// Exact integer-frame regression, no dependencies; selector and payload reports are enumerated, then unrestricted deterministic audit trees solved by backward induction.
function main(){
  const assert=(a,b,msg)=>{if(a!==b)throw Error(`${msg}: ${a} != ${b}`)};
  let cases=0, states=0, branches=0, reportChecks=0;
  function run(q,delta,tau,rnum,rden,enum_,eden){
    const worlds=[];
    for(let j=0;j<3;j++)for(let s=0;s<=q;s++){
      if(Math.abs(s-j*q/2)>tau)continue;
      for(let x=0;x<=q;x++)for(let y=0;y<=q;y++)for(let z=0;z<=q;z++){
        const v=[x,y,z], sum=x+y+z;
        if(sum-v[j]<=delta)worlds.push({j,v:[s,...v],sum});
      }
    }
    const all=(1n<<BigInt(worlds.length))-1n, actions=Array.from({length:4},()=>[]);
    for(let i=0;i<4;i++)for(let a=1;a<=q;a++){
      const reports=new Map();
      for(let w=0;w<worlds.length;w++){
        const x=worlds[w].v[i], bit=1n<<BigInt(w);
        for(let r=i===0?Math.ceil(a*rnum/rden):a;r<=a;r++){
          const m=i===0?Math.floor(r*enum_/eden):0;
          for(let t=Math.max(0,x-q+r);t<=Math.min(x,r);t++)
            for(let y=Math.max(0,t-m);y<=Math.min(r,t+m);y++){
              const key=`${r},${y}`;reports.set(key,(reports.get(key)||0n)|bit);
            }
        }
      }
      actions[i][a]=[...reports.values()];
    }
    function width(mask){
      let lo=Infinity,hi=-Infinity;
      for(let w=0;w<worlds.length;w++)if(mask&(1n<<BigInt(w))){lo=Math.min(lo,worlds[w].sum);hi=Math.max(hi,worlds[w].sum)}
      return hi-lo;
    }
    const memo=new Map();
    function dp(mask,used,budget){
      const key=`${mask},${used},${budget}`;
      if(memo.has(key))return memo.get(key);
      states++;let best=width(mask);
      if(best>0)for(let i=0;i<4;i++)if(!(used&(1<<i)))for(let a=1;a<=Math.min(q,budget);a++){
        let worst=0;
        for(const obs of actions[i][a]){
          const next=mask&obs;if(!next)continue;
          branches++;worst=Math.max(worst,dp(next,used|(1<<i),budget-a));
          if(worst>=best)break;
        }
        best=Math.min(best,worst);
        if(best===0)break;
      }
      memo.set(key,best);return best;
    }
    let predicted=Infinity;
    for(let a=0;a<=q;a++){
      let k=3;
      if(a>0){
        k=0;
        for(const obs of actions[0][a]){
          let js=0;
          for(let w=0;w<worlds.length;w++)if(obs&(1n<<BigInt(w)))js|=1<<worlds[w].j;
          k=Math.max(k,[0,1,2].filter(j=>js&(1<<j)).length);
        }
        let d=0;
        for(let r=Math.ceil(a*rnum/rden);r<=a;r++)d=Math.max(d,Math.min(q,q-r+2*Math.floor(r*enum_/eden)));
        assert(k,Math.min(3,1+Math.floor(2*(d+2*tau)/q)),"selector count");
        reportChecks++;
      }
      predicted=Math.min(predicted,Math.min(q+a,delta+Math.max(0,q-Math.floor((2*q-a)/k))));
    }
    assert(dp(all,0,2*q),predicted,`q=${q} delta=${delta} tau=${tau} response=${rnum}/${rden} error=${enum_}/${eden}`);cases++;
    return predicted;
  }
  for(let delta=0;delta<=4;delta++)for(let tau=0;tau<=2;tau++)
    for(const [rn,rd,en,ed] of [[1,1,0,1],[1,2,0,1],[1,1,1,2],[0,1,0,1]])run(2,delta,tau,rn,rd,en,ed);
  for(const [d,t,rn,rd,en,ed] of [[0,0,1,1,0,1],[0,0,1,2,0,1],[1,0,1,2,0,1],[0,1,1,1,0,1],[1,1,1,1,0,1],[3,0,1,1,1,4],[4,1,1,2,0,1]])run(4,d,t,rn,rd,en,ed);
  return {cases,states,branches,reportChecks};
}
console.log(JSON.stringify(main()));
