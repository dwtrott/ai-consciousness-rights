// Dependency-free exhaustive integer regression. Run: node code/access_conditional_certificate.js
console.log(JSON.stringify((function verify(){
  const assert=(v,msg)=>{if(!v)throw Error(msg)};
  function lower(n,r0,s0,r1,s1,b0,b1,B){
    return s1-s0-(n-r0)-Math.min(B,Math.min(b1,s1)+Math.min(b0,r0-s0));
  }
  function worlds(n,r,s){
    const w=[];
    for(let down=0;down<=s;down++)
      for(let up=0;up<=r-s;up++)
        for(let missing=0;missing<=n-r;missing++)
          w.push([s-down+up+missing,down+up]);
    return w;
  }
  let configurations=0, comparisons=0,worldPairs=0;
  for(let n=1;n<=4;n++)
    for(let r0=0;r0<=n;r0++)for(let s0=0;s0<=r0;s0++)
      for(let r1=0;r1<=n;r1++)for(let s1=0;s1<=r1;s1++){
        configurations++;
        const w0=worlds(n,r0,s0),w1=worlds(n,r1,s1);
        worldPairs+=w0.length*w1.length;
        for(let b0=0;b0<=r0;b0++)for(let b1=0;b1<=r1;b1++)for(let B=0;B<=r0+r1;B++){
          let lo=Infinity,hi=-Infinity;
          for(const [t0,e0] of w0)for(const [t1,e1] of w1){
            if(e0<=b0&&e1<=b1&&e0+e1<=B){lo=Math.min(lo,t1-t0);hi=Math.max(hi,t1-t0)}
          }
          assert(lo===lower(n,r0,s0,r1,s1,b0,b1,B),"lower");
          assert(hi===-lower(n,r1,s1,r0,s0,b1,b0,B),"upper");
          comparisons+=2;
        }
      }
  assert(lower(100,60,12,60,48,0,0,0)===-4,"selection lower");
  assert(-lower(100,60,48,60,12,0,0,0)===76,"selection upper");
  assert(lower(100,80,16,80,64,0,0,0)===28,"80 percent access");
  assert(lower(100,80,16,80,64,80,80,8)===20,"5 percent respondent error");
  return {configurations,worldPairs,comparisons,fixtureChecks:4,assertionFailures:0};
})()));
