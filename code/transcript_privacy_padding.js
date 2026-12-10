"use strict";
// Node >=18, no dependencies. Exact finite synthetic checks.
function benchmark(){
  const assert=(p,m)=>{if(!p)throw Error(m)};
  const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
  let fixtures=0,pairs=0,replays=0,mixtures=0,gridMin=Infinity;
  for(let r=2;r<=10;r++)for(let k=1;k<=r;k++){
    fixtures++;const all=Array.from({length:1<<r},(_,i)=>i).filter(s=>pop(s)===k);
    const supports=Array.from({length:r},(_,j)=>all.filter(s=>s&(1<<j)));
    const d=supports[0].length;
    for(let j=0;j<r;j++){
      assert(supports[j].length===d,"normalization");
      for(const s of supports[j])for(let h=0;h<=1;h++){
        // A_j has all-zero payload; B_j has one-hot payload.
        const observed=(h<<j)&s;assert(Number(observed!==0)===h,"correctness");
        assert(pop(s)===k&&(s&(1<<j))!==0,"authorization");replays++;
      }
      for(let i=j+1;i<r;i++){
        const a=new Set(supports[j]), b=new Set(supports[i]);
        const difference=[...a].filter(s=>!b.has(s)).length;
        // Equal-weight uniform distributions: worst event = support difference.
        assert(difference*(r-1)===d*(r-k),"exact TV");pairs++;
      }
    }
  }
  // Exhaust all discrete probability assignments over authorized two-payload
  // subsets containing the true category; grid denominator 8, r=3.
  const den=8,r=3;
  const s=[[3,5],[3,6],[5,6]];
  for(let a=0;a<=den;a++)for(let b=0;b<=den;b++)for(let c=0;c<=den;c++){
    const p=[a,b,c].map((x,j)=>Object.fromEntries([[s[j][0],x],[s[j][1],den-x]]));
    let max=0;for(let j=0;j<r;j++)for(let i=j+1;i<r;i++){
      const tv2=[3,5,6].reduce((sum,m)=>sum+Math.abs((p[j][m]||0)-(p[i][m]||0)),0);
      assert(tv2%2===0,"integer total variation numerator");
      max=Math.max(max,tv2/2);
    }
    assert(2*max>=den,"lower bound");gridMin=Math.min(gridMin,max);mixtures++;
  }
  assert(2*gridMin===den,"attainment on grid");
  return {fixtures,pairs,replays,mixtures,grid_min_delta:gridMin/den,assertion_failures:0};
}
console.log(JSON.stringify(benchmark(),null,2));
