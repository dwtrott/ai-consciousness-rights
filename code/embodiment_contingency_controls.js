// Exact synthetic controlled-sensing controls. Node >=18, no dependencies.
"use strict";
function audit() {
  let allocations=0, trees=0, grids=0, binaryChecks=0;
  const assert=(c,m)=>{if(!c)throw Error(m);};
  // state h=2*g+b; action 0 returns g, 1/2 target g=0/1 respectively.
  // All conditional probabilities are integer numerators over even d.
  function weight(h,a,y,d,p) {
    const g=h>>1,b=h&1;
    if(a===0)return y===g?d:0;
    if(a===g+1)return y===b?p:d-p;
    return d/2;
  }
  function value(a,b0,b1,d,p) {
    let score=0;
    for(let y=0;y<2;y++)for(let z=0;z<2;z++){
      let best=0;
      for(let h=0;h<4;h++)best=Math.max(best,
        weight(h,a,y,d,p)*weight(h,y?b1:b0,z,d,p));
      score+=best;
    }
    return score; // denominator 4*d*d
  }
  for(let d=2;d<=40;d+=2)for(let p=d/2;p<=d;p++){
    let fixed=0,adaptive=0;grids++;
    for(let a=0;a<3;a++)for(let b=0;b<3;b++){
      fixed=Math.max(fixed,value(a,b,b,d,p));allocations++;
      for(let c=0;c<3;c++){
        adaptive=Math.max(adaptive,value(a,b,c,d,p));trees++;
      }
    }
    assert(fixed===d*d+2*d*p,"fixed optimum");
    assert(adaptive===4*d*p,"adaptive optimum");
    assert(value(0,1,2,d,p)===adaptive,"gate-first witness");
    assert(value(0,1,1,d,p)===fixed,"fixed witness");
  }
  // Independent dynamic enumeration for the binary XOR channel.
  // For each deterministic history-dependent action tree, compare the
  // weighted likelihood of each transcript with the recoded BSC law.
  // t<=3, so at most 2^(2^t-1)=128 action trees.
  for(let t=1;t<=3;t++)for(let d=2;d<=12;d+=2)for(let p=d/2;p<=d;p++){
    let canonical=0;
    for(let z=0;z<(1<<t);z++){
      let w=[1,1];
      for(let i=0;i<t;i++)for(let h=0;h<2;h++)
        w[h]*=((z>>i)&1)===h?p:d-p;
      canonical+=Math.max(...w);
    }
    for(let policy=0;policy<(1<<((1<<t)-1));policy++){
      let score=0;
      for(let trace=0;trace<(1<<t);trace++){
        let node=0,w=[1,1];
        for(let i=0;i<t;i++){
          const a=(policy>>node)&1, y=(trace>>i)&1;
          for(let h=0;h<2;h++)w[h]*=(y^a)===h?p:d-p;
          node=2*node+1+y;
        }
        score+=Math.max(...w);
      }
      assert(score===canonical,"adaptive XOR equivalence");
      binaryChecks++;
    }
  }
  return {grids,allocations,trees,binaryChecks,
    noiseless:{fixed:value(0,1,1,2,2)/16,adaptive:value(0,1,2,2,2)/16}};
}
console.log(JSON.stringify(audit(),null,2));
