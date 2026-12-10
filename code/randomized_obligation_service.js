"use strict";
// Exact synthetic audit. Node >=18, no network or external dependencies.
function audit(){
  const assert=(b,m)=>{if(!b)throw Error(m)};
  const pair=a=>a.reduce((t,x)=>t+x*(x-1),0);
  const single=a=>a.filter(x=>x===1).length;
  function* profiles(n,m,r,lo=1){
    if(m===0){if(n===0)yield [];return}
    for(let x=lo;x<=r&&x*m<=n;x++)if(n-x<=(m-1)*r)
      for(const rest of profiles(n-x,m-1,r,x))yield [x,...rest];
  }
  function balanced(n,m){
    if(m===0){assert(n===0,"empty");return []}
    const q=Math.floor(n/m),t=n%m;
    return [...Array(m-t).fill(q),...Array(t).fill(q+1)];
  }
  function predicted(n,m,r){
    const rows=[];
    for(let s=0;s<=m;s++){
      const l=m-s,u=n-s;
      if(l===0 ? u!==0 : u<2*l||u>r*l)continue;
      const a=[...Array(s).fill(1),...balanced(u,l)];
      rows.push({s,pair:pair(a),adaptive:n-s,a});
    }
    return rows;
  }
  let configs=0,profileCount=0,frontierChecks=0,labeledCount=0,permutationCount=0,pairChecks=0;
  for(let n=2;n<=14;n++)for(let m=1;m<=n;m++)for(let r=1;r<=n;r++){
    if(m*r<n)continue;
    configs++;
    const opt=predicted(n,m,r),actual=new Map();
    for(let j=1;j<=m;j++)for(const a of profiles(n,j,r)){
      profileCount++;
      const s=single(a),p=pair(a);
      if(j===m)actual.set(s,Math.min(actual.get(s)??Infinity,p));
      assert(opt.some(z=>z.s>=s&&z.pair<=p),"refinement/balanced dominance");
    }
    assert(actual.size===opt.length,"profile count");
    for(const z of opt){assert(actual.get(z.s)===z.pair,"conditional optimum");frontierChecks++}
    assert(Math.min(...opt.map(z=>z.pair))===pair(balanced(n,m)),"fixed pair endpoint");
    const smax=m===n?n:m-Math.ceil((n-m)/(r-1));
    assert(Math.max(...opt.map(z=>z.s))===smax,"adaptive endpoint");
  }
  // Independent labeled set partitions, not integer profile recursion.
  function* labeled(n,a=[0],max=0){
    if(a.length===n){yield a;return}
    for(let x=0;x<=max+1;x++)yield* labeled(n,[...a,x],Math.max(max,x));
  }
  for(let n=2;n<=7;n++)for(const a of labeled(n)){
    labeledCount++;
    const m=1+Math.max(...a),sizes=Array(m).fill(0);for(const x of a)sizes[x]++;
    let p=0,d=0;
    for(let i=0;i<n;i++){
      let any=false;
      for(let j=0;j<n;j++)if(i!==j&&a[i]===a[j]){p++;any=true}
      if(any)d++;
    }
    assert(p===pair(sizes)&&d===n-single(sizes),"direct request counts");
    const opt=predicted(n,m,Math.max(...sizes));
    assert(opt.some(z=>z.s===single(sizes)&&z.pair<=p),"conditional lower bound");
  }
  // Exhaustive public permutations of all four eight-ID example profiles.
  function* perms(a,i=0){
    if(i===a.length){yield a;return}
    for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];yield* perms(a,i+1);[a[i],a[j]]=[a[j],a[i]]}
  }
  const example=predicted(8,4,5);
  for(const z of example){
    const base=z.a.flatMap((size,i)=>Array(size).fill(i)),cnt=Array(64).fill(0),adv=Array(8).fill(0);let N=0;
    for(const p of perms([0,1,2,3,4,5,6,7])){
      N++;permutationCount++;
      for(let i=0;i<8;i++){
        let any=false;
        for(let j=0;j<8;j++)if(i!==j&&base[p[i]]===base[p[j]]){cnt[8*i+j]++;any=true}
        if(any)adv[i]++;
      }
    }
    for(let i=0;i<8;i++){
      assert(adv[i]*8===N*z.adaptive,"adaptive symmetrization");pairChecks++;
      for(let j=0;j<8;j++)if(i!==j){assert(cnt[8*i+j]*56===N*z.pair,"fixed symmetrization");pairChecks++}
    }
  }
  assert(example.map(z=>z.pair).join(",")==="8,10,12,20","example pairs");
  assert(example.map(z=>z.adaptive).join(",")==="8,7,6,5","example adaptive");
  return {configs,profileCount,frontierChecks,labeledCount,permutationCount,pairChecks,example};
}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(),null,2));
