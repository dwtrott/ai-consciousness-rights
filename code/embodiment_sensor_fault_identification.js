// Exact synthetic regression; Node >=18, no dependencies.
function audit(){
  "use strict";
  const assert=(x,m)=>{if(!x)throw Error(m)};
  let configs=0, allocations=0, states=0, enumerated=0, witnessChecks=0;
  const rows=[];
  for(const [a,b] of [[1,1],[2,1],[3,1],[4,1],[9,1]]){
    const d=a+b, start=[1,1,1,1], step=(w,j,z)=>w.map((v,i)=>v*((i>>j&1)===z?a:b));
    const leaf=w=>Math.max(w[0]+w[3],w[1]+w[2]);
    const memo=new Map();
    function opt(w,t){
      if(!t)return leaf(w);
      const key=t+":"+w.join();
      if(memo.has(key))return memo.get(key);
      states++;
      const v=Math.max(...[0,1].map(j=>opt(step(w,j,0),t-1)+opt(step(w,j,1),t-1)));
      memo.set(key,v);return v;
    }
    function fixed(w,i,j){
      if(!i&&!j)return leaf(w);
      const k=i?0:1;
      return [0,1].reduce((s,z)=>s+fixed(step(w,k,z),i-(k===0),j-(k===1)),0);
    }
    // Independent evaluator: enumerate true H,V and every noise string.
    function evaluate(q,policy){
      const groups=new Map();
      for(let h=0;h<2;h++)for(let v=0;v<2;v++)for(let bits=0;bits<2**q;bits++){
        let path=[],weight=1;
        for(let t=0;t<q;t++){
          const j=policy(path),err=bits>>t&1,z=(j?v:h^v)^err;
          path.push([j,z]);weight*=err?b:a;
        }
        const key=JSON.stringify(path), g=groups.get(key)||[0,0];g[h]+=weight;groups.set(key,g);
      }
      return [...groups.values()].reduce((s,g)=>s+Math.max(...g),0);
    }
    for(let q=0;q<=8;q++){
      const den=4*d**q, adaptive=opt(start,q);
      const fs=Array.from({length:q+1},(_,i)=>fixed(start,i,q-i));
      allocations+=fs.length;configs++;
      const best=Math.max(...fs);
      assert(adaptive>=best,"adaptive dominates");
      assert(fs[0]===den/2&&fs[q]===den/2,"single interface no identification");
      if(q<=3){
        let mx=0;
        for(let code=0;code<2**(2**q-1);code++){
          const p=path=>{let node=0;for(const [,z] of path)node=2*node+1+z;return code>>node&1};
          mx=Math.max(mx,evaluate(q,p));enumerated++;
        }
        assert(mx===adaptive,"tree enumeration");
      }
      if(q===5){
        const witness=path=>path.length<4?Number(path.length>=2):
          path[0][1]!==path[1][1]?0:1;
        const score=evaluate(q,witness), t=a-b;
        const predicted=2*d**5+2*t*t*(2*d*d-t*t)*d;
        const fixedPred=2*d**5+t*t*(3*d*d-t*t)*d;
        assert(score===predicted&&best===fixedPred,"closed-form five-probe witness");
        assert(adaptive===score,"five-probe optimum for tested reliabilities");
        witnessChecks++;
      }
      if(a===3&&b===1)rows.push({q,adaptive,best,den});
    }
    let riskNum=0;
    for(let h=0;h<2;h++)for(let v=0;v<2;v++)for(let e=0;e<2;e++){
      const z=h^v^e, forecast=z?a:b;
      riskNum+=(forecast-d*h)**2*(e?b:a);
    }
    assert(riskNum===d*(d*d+(a-b)**2),"misspecified Brier risk");
  }
  return {configs,allocations,states,enumerated,witnessChecks,rows};
}
console.log(JSON.stringify(audit(),null,2));
