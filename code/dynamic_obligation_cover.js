"use strict";
// Exact finite synthetic audit; run with Node >=18. No dependencies.
function audit(){
  let configs=0, partitions=0, layers=0, states=0, transitions=0, histories=0, forbiddenMerges=0, assertions=0;
  const examples=[];
  function check(p,msg){assertions++;if(!p)throw Error(msg);}
  function pc(x){let c=0;while(x){x&=x-1;c++;}return c;}
  function bin(n,k){if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v);}
  function formula(n,r,k){let m=n/r, t=r+k-1,v=0;for(let j=1;j<=m;j++)v+=(j%2?1:-1)*bin(m,j)*bin(n-j*r,t-j*r);return v;}
  function *part(mask,r){
    if(!mask){yield [];return;}
    const anchor=mask&-mask;
    for(let b=mask;b;b=(b-1)&mask){
      if(!(b&anchor)||pc(b)!==r)continue;
      for(const tail of part(mask^b,r))yield [b,...tail];
    }
  }
  function add(map,R,S){if(!map.has(R))map.set(R,new Set());map.get(R).add(S);}
  for(let n=1;n<=9;n++)for(let r=1;r<=n;r++)if(n%r===0){
    configs++;const full=(1<<n)-1;
    for(const groups of part(full,r)){
      partitions++;let cur=new Map();
      for(const g of groups)for(let a=1;a<=full;a*=2)if(g&a)add(cur,g,a);
      const series=[];
      for(let k=1;k<=n-r+1;k++){
        layers++;series.push(cur.size);
        const expected=new Set();
        for(let R=1;R<=full;R++)if(pc(R)===r+k-1&&groups.some(g=>(R&g)===g))expected.add(R);
        check(cur.size===formula(n,r,k),"inclusion-exclusion mismatch");
        check(cur.size===expected.size&&[...expected].every(R=>cur.has(R)),"set mismatch");
        const next=new Map(), keys=[...cur.keys()];
        for(let i=0;i<keys.length;i++){
          const R=keys[i],worlds=cur.get(R);states++;
          let union=0;
          for(const S of worlds){
            histories++;union|=S;
            check(pc(S)===k&&(S&R)===S&&pc(R^S)===r-1,"invalid decoder");
          }
          check(union===R,"forced block is not tight");
          for(let j=0;j<i;j++){
            forbiddenMerges++;
            check(pc(R|keys[j])>r+k-1,"distinct saturated blocks merge");
          }
          for(let x=1;x<=full;x*=2)if(!(R&x)){
            transitions++;
            for(const S of worlds){
              check(!(S&x),"duplicate event admitted");
              add(next,R|x,S|x);
            }
          }
        }
        cur=next;
      }
      check(cur.size===0,"terminal state not closed");
      if(examples.every(e=>e.n!==n||e.r!==r))examples.push({n,r,series});
    }
  }
  // Independent finite static baseline for n=6,r=2,k=2:
  // exhaustive families of <=5 triples and an explicit six-triple cover.
  const pairs=[],triples=[];
  for(let b=1;b<64;b++){if(pc(b)===2)pairs.push(b);if(pc(b)===3)triples.push(b);}
  const cov=triples.map(t=>pairs.reduce((v,p,i)=>v|((p&t)===p?1<<i:0),0));
  let staticFamilies=0;
  function testFamilies(i,left,mask){
    staticFamilies++;check(mask!==32767,"unexpected <=5 cover");
    if(left)for(let j=i;j<cov.length;j++)testFamilies(j+1,left-1,mask|cov[j]);
  }
  testFamilies(0,5,0);
  const witness=[[0,1,2],[0,1,3],[0,4,5],[1,4,5],[2,3,4],[2,3,5]].map(a=>a.reduce((v,x)=>v|(1<<x),0));
  check(pairs.every(p=>witness.some(t=>(p&t)===p)),"invalid six-cover");
  // Exact singleton state can update directly into a static cover on a known-new event.
  let exactUpdates=0;
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(i!==j){
    const S=(1<<i)|(1<<j),R=witness.find(t=>(t&S)===S);
    check(R!==undefined&&pc(R^S)===1,"exact-state update failed");exactUpdates++;
  }
  check(examples.find(e=>e.n===6&&e.r===2).series[1]===12,"expected gap");
  return {configs,partitions,layers,states,transitions,histories,forbiddenMerges,staticFamilies,exactUpdates,assertions,examples};
}
console.log(JSON.stringify(audit(),null,2));
