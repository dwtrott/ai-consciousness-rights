// Run: node code/robust_reference_audit.js (no dependencies)
function auditRegression(){
  const assert=(x,msg)=>{if(!x)throw Error(msg)};
  const seq=n=>Array.from({length:n+1},(_,i)=>i);
  // Independent explicit contingency-table enumeration: response truth, false negatives, false positives.
  function observations(q,x,r,m){
    const ys=new Set();
    for(let h=0;h<=r;h++){
      if(h>x||x-h>q-r)continue;
      for(let fn=0;fn<=h;fn++)for(let fp=0;fp<=r-h;fp++)
        if(fn+fp<=m)ys.add(h-fn+fp);
    }
    return ys;
  }
  let cellChecks=0, pairChecks=0, designs=0, fiberChecks=0;
  for(let q=0;q<=8;q++)for(let r=0;r<=q;r++)for(let m=0;m<=r;m++){
    const obs=seq(q).map(x=>observations(q,x,r,m));
    for(let x=0;x<=q;x++){
      const expected=seq(r).filter(y=>y>=Math.max(0,x-(q-r)-m)&&y<=Math.min(r,x+m));
      assert(expected.length===obs[x].size&&expected.every(y=>obs[x].has(y)),"cell interval");
      cellChecks++;
      for(let xp=0;xp<=q;xp++){
        const common=[...obs[x]].some(y=>obs[xp].has(y));
        assert(common===(Math.abs(x-xp)<=Math.min(q,q-r+2*m)),"common observation");
        pairChecks++;
      }
    }
  }
  const q=4;
  const plans=seq(q).flatMap(r=>seq(r).map(m=>({r,m,d:Math.min(q,q-r+2*m)})));
  const states=seq(q).flatMap(a=>seq(q).map(b=>[a,b]));
  const sum=x=>x[0]+x[1];
  const regret=(l,u,t)=>Math.min(Math.max(0,t-l),Math.max(0,u-t));
  function direct(K,p1,p2,t){
    const f=new Map();
    for(const x of K)for(const y of observations(q,x[0],p1.r,p1.m))
      for(const z of observations(q,x[1],p2.r,p2.m)){
        const key=y+","+z, v=sum(x);
        const [l,u]=f.get(key)||[v,v];
        f.set(key,[Math.min(l,v),Math.max(u,v)]);
      }
    return [Math.max(...[...f.values()].map(([l,u])=>u-l)),
      Math.max(...[...f.values()].map(([l,u])=>regret(l,u,t)))];
  }
  function pairs(K,p1,p2,t){
    let w=0,r=0;
    for(const x of K)for(const xp of K){
      if(Math.abs(x[0]-xp[0])>p1.d||Math.abs(x[1]-xp[1])>p2.d)continue;
      w=Math.max(w,sum(x)-sum(xp));
      r=Math.max(r,Math.min(sum(x)-t,t-sum(xp)));
    }
    return [w,r];
  }
  for(let lo=0;lo<=8;lo++)for(let hi=lo;hi<=8;hi++){
    const K=states.filter(x=>sum(x)>=lo&&sum(x)<=hi);
    for(const p1 of plans)for(const p2 of plans){
      designs++;
      for(const t of [2,4,6]){
        const a=direct(K,p1,p2,t),b=pairs(K,p1,p2,t);
        assert(a[0]===b[0]&&a[1]===b[1],"two-world objective");
        fiberChecks++;
      }
    }
  }
  const K=states.filter(x=>sum(x)>=2&&sum(x)<=6);
  const none=plans.find(p=>p.r===0),full=plans.find(p=>p.r===4&&p.m===0);
  const fixture=[pairs(K,none,none,4),pairs(K,full,none,4),pairs(K,none,full,4),pairs(K,full,full,4)];
  assert(JSON.stringify(fixture)===JSON.stringify([[4,2],[4,2],[4,2],[0,0]]),"complementarity");
  return {cellChecks,pairChecks,designs,fiberChecks,fixture};
}
console.log(JSON.stringify(auditRegression(),null,2));
