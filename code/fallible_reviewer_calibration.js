// Exact finite-frame regressions; no external dependencies.
function regression() {
  const assert=(p,msg)=>{if(!p)throw Error(msg)};
  function* compositions(n,k) {
    if(k===1){yield [n];return;}
    for(let i=0;i<=n;i++)for(const tail of compositions(n-i,k-1))yield [i,...tail];
  }
  function* completions(q,i=0,prefix=[]) {
    if(i===q.length){yield prefix;return;}
    for(let x=0;x<=q[i];x++)yield* completions(q,i+1,[...prefix,x]);
  }
  const sum=x=>x.reduce((a,b)=>a+b,0);
  function error(q,x,j) {return sum(q.map((n,z)=>((z>>j)&1)?n-x[z]:x[z]));}
  function endpoints(q,caps,lower=q.map(()=>0),upper=q) {
    let lo=Infinity,hi=-Infinity;
    for(const x of completions(q)){
      if(x.some((v,i)=>v<lower[i]||v>upper[i]))continue;
      if(caps.some((e,j)=>error(q,x,j)>e))continue;
      lo=Math.min(lo,sum(x));hi=Math.max(hi,sum(x));
    }
    return lo===Infinity?null:[lo,hi];
  }
  let cases=0,visited=0,feasible=0,gaps=0;
  for(let N=1;N<=7;N++)for(const q of compositions(N,4)){
    const truth=[...completions(q)].map(x=>({p:sum(x),e:[error(q,x,0),error(q,x,1)]}));
    visited+=truth.length;
    const p1=q[1]+q[3],p2=q[2]+q[3],D=q[1]+q[2];
    for(let e1=0;e1<=N;e1++)for(let e2=0;e2<=N;e2++){
      const possible=truth.filter(t=>t.e[0]<=e1&&t.e[1]<=e2).map(t=>t.p);
      const expected=e1+e2<D?null:[Math.max(0,p1-e1,p2-e2),Math.min(N,p1+e1,p2+e2)];
      const got=possible.length?[Math.min(...possible),Math.max(...possible)]:null;
      assert(JSON.stringify(got)===JSON.stringify(expected),"two-reviewer theorem");
      if(got){feasible++;if(new Set(possible).size!==got[1]-got[0]+1)gaps++;}
      cases++;
    }
  }
  const gap=[0,1,1,0];
  const possibleGap=[...completions(gap)].filter(x=>error(gap,x,0)<=1&&error(gap,x,1)<=1).map(sum);
  assert(JSON.stringify(possibleGap)==="[0,2]","finite frame gap");
  const even=[1,0,0,1,0,1,1,0],odd=[0,1,1,0,1,0,0,1];
  for(let j=0;j<3;j++)for(let k=j+1;k<3;k++){
    const pair=q=>Array.from({length:4},(_,v)=>sum(q.map((n,z)=>(((z>>j)&1)+2*((z>>k)&1))===v?n:0)));
    assert(JSON.stringify(pair(even))===JSON.stringify([1,1,1,1]),"even pair");
    assert(JSON.stringify(pair(odd))===JSON.stringify([1,1,1,1]),"odd pair");
  }
  assert(JSON.stringify(endpoints(even,[1,1,1]))==="[3,3]","even prevalence");
  assert(JSON.stringify(endpoints(odd,[1,1,1]))==="[1,1]","odd prevalence");
  const duplicate=[2,0,0,2];
  assert(JSON.stringify(endpoints(duplicate,[1,1]))==="[1,3]","duplicate reviewers");
  assert(JSON.stringify(endpoints(duplicate,[1,1],[0,0,0,2]))==="[2,3]","reference verification");
  let majorityChecks=0;
  for(const q of compositions(4,8))for(const x of completions(q)){
    const k=Array.from({length:8},(_,z)=>(z&1)+((z>>1)&1)+((z>>2)&1));
    const baseline=sum(q.map((n,z)=>n*Math.min(k[z],3-k[z])));
    const maj=sum(q.map((n,z)=>k[z]>=2?n:0));
    const excess= sum([0,1,2].map(j=>error(q,x,j)))-baseline;
    const weighted=sum(q.map((n,z)=>Math.abs(3-2*k[z])*(k[z]>=2?n-x[z]:x[z])));
    assert(excess===weighted && Math.abs(sum(x)-maj)<=excess,"majority slack");
    majorityChecks++;
  }
  return {cases,visited,feasible,gaps,majorityChecks,fixtures:"all passed"};
}
console.log(JSON.stringify(regression(), null, 2));
