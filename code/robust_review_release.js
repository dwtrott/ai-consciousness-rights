console.log(JSON.stringify((function () {
  "use strict";
  const assert=(x,m)=>{if(!x)throw Error(m)};
  function* hist(n,m,p=[]){if(n===1){yield [...p,m];return}for(let x=0;x<=m;x++)yield* hist(n-1,m-x,[...p,x]);}
  function greedy(intervals){
    if(intervals.some(([l,r])=>l>r))return {empty:true,points:[]};
    const points=[];for(const [l,r] of [...intervals].sort((a,b)=>a[1]-b[1]))if(!points.length||points.at(-1)<l)points.push(r);
    return {empty:false,points};
  }
  function oracle(n,intervals,m){
    let best=-1;
    for(const x of hist(n,m)){
      const v=Math.min(...intervals.map(([l,r])=>x.slice(l,r+1).reduce((a,b)=>a+b,0)));
      best=Math.max(best,v);
    }
    return best;
  }
  function verify(n,intervals,m){
    const {empty,points}=greedy(intervals);
    const v=oracle(n,intervals,m);
    assert(empty?v===0:v*points.length===m,"anchor minimax mismatch");
    if(!empty)assert(intervals.every(([l,r])=>points.some(t=>l<=t&&t<=r)),"not a transversal");
    return empty?1:1-1/points.length;
  }
  let general=0, fixed=0, exact=0,half=0,impossible=0;
  for(let n=1;n<=4;n++){
    const all=[];for(let l=0;l<n;l++)for(let r=l;r<n;r++)all.push([l,r]);
    for(let mask=1;mask<2**all.length;mask++){
      verify(n,all.filter((_,i)=>mask&(1<<i)),12);general++;
    }
  }
  for(let D=2;D<=7;D++)for(let L=0;L<D;L++)for(let a=0;a<D;a++){
    const n=Math.min(D-1,a+L)-a+1;
    for(let mask=1;mask<2**D;mask++){
      const intervals=[];
      for(let b=0;b<D;b++)if(mask&(1<<b)){
        const lo=Math.max(a,b)-a,hi=Math.min(a+n-1,b+L)-a;
        intervals.push(lo>hi?[1,0]:[lo,hi]);
      }
      const tv=verify(n,intervals,2);
      fixed++;if(tv===0)exact++;else if(tv===.5)half++;else if(tv===1)impossible++;else throw Error("fixed-L range");
    }
  }
  const tv=(a,b)=>a.reduce((v,x,i)=>v+Math.abs(x-b[i]),0)/2;
  const mul=(p,K)=>K[0].map((_,t)=>p.reduce((s,x,i)=>s+x*K[i][t],0));
  const A=[[.5,.5,0],[0,1,0],[0,0,1]];
  const B=[[1,0,0],[0,.5,.5],[0,0,1]];
  let contraction=0, transfer=0;
  const laws=[...hist(3,8)].map(x=>x.map(a=>a/8));
  for(const p of laws)for(const q of laws){
    assert(tv(mul(p,A),mul(q,A))<=tv(p,q),"contraction");
    contraction++;
    for(const r of laws){
      assert(tv(mul(p,A),mul(r,B))<=tv(mul(q,A),mul(r,B))+tv(p,q),"transfer");
      transfer++;
    }
  }
  assert(verify(2,[[0,0],[1,1]],2)===.5,"two-world fixture");
  return {general_interval_families:general,fixed_delay_families:fixed,exact,half,impossible,contraction,transfer};
})()));
