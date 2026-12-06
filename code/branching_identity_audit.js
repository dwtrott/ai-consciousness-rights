"use strict";
// Exact finite regression; run: node code/branching_identity_audit.js
function run(){
  const assert=(b,msg)=>{if(!b)throw Error(msg)};
  const n=5, edges=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
  const full=(1<<edges.length)-1, allPairs=(1<<(n*n))-1;
  const edge=(i,j)=>1<<edges.findIndex(([a,b])=>a===i&&b===j);
  function relations(mask){
    const reach=Array.from({length:n},(_,i)=>1<<i);
    for(let i=n-1;i>=0;i--)for(let k=0;k<edges.length;k++){
      const [a,b]=edges[k]; if(a===i&&(mask&(1<<k)))reach[i]|=reach[b];
    }
    let lineage=0, shared=0;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const p=1<<(n*i+j);
      if(reach[i]&(1<<j))lineage|=p;
      if(reach.some(r=>(r&(1<<i))&&(r&(1<<j))))shared|=p;
    }
    return [lineage,shared];
  }
  const rel=Array.from({length:full+1},(_,m)=>relations(m));
  let logs=0,completions=0;
  for(let may=0;may<=full;may++){
    for(let must=may;;must=(must-1)&may){
      const optional=may^must; let lo=[allPairs,allPairs],hi=[0,0];
      for(let s=optional;;s=(s-1)&optional){
        const r=rel[must|s];
        for(let k=0;k<2;k++){lo[k]&=r[k];hi[k]|=r[k]}
        completions++;
        if(!s)break;
      }
      for(let k=0;k<2;k++){
        assert(lo[k]===rel[must][k],"lower endpoint");
        assert(hi[k]===rel[may][k],"upper endpoint");
      }
      logs++;
      if(!must)break;
    }
  }
  const at=(m,i,j)=>Boolean(m&(1<<(n*i+j)));
  // A=0, B=1, C=2, merge D=3, independently initialized E=4.
  const fork=edge(0,1)|edge(0,2)|edge(1,3)|edge(2,3);
  const [r,s]=relations(fork);
  assert(at(r,0,1)&&at(r,0,2)&&at(r,0,3),"fork ancestry");
  assert(!at(r,1,2)&&!at(r,2,1)&&at(s,1,2),"siblings");
  assert(!at(s,0,4),"independent origin");
  const bytes=["same","same","changed","merged","same"];
  assert(bytes[0]===bytes[4]&&!at(r,0,4),"equal bytes not ancestry");
  assert(bytes[0]!==bytes[2]&&at(r,0,2),"ancestry not byte equality");
  // Independent A=0, B=1; fusion M=2.
  const [,fusion]=relations(edge(0,2)|edge(1,2));
  assert(at(fusion,0,2)&&at(fusion,2,1)&&!at(fusion,0,1),"nontransitive shared ancestry");
  // Exactly one of 0->1 and 1->2: union path is infeasible.
  const a=edge(0,1),b=edge(1,2);
  assert(at(rel[a|b][0],0,2)&&!at(rel[a][0],0,2)&&!at(rel[b][0],0,2),"correlated upper loose");
  // Either direct edge or two-edge path: empty intersection, guaranteed reach.
  const c=edge(0,2);
  assert(at(rel[c][0],0,2)&&at(rel[a|b][0],0,2)&&!at(rel[0][0],0,2),"correlated lower loose");
  return {vertices:n,complete_graphs:rel.length,partial_logs:logs,completion_visits:completions,pairwise_endpoint_checks:logs*2*2*n*n,fixture_assertions:7+2,all_assertions:"passed"};
}
console.log(JSON.stringify(run(), null, 2));
