"use strict";
// Dependency-free exact finite checks. node code/embodiment_validation_tradeoff.js
function run() {
  function assert(x,m){if(!x)throw Error(m);}
  function falling(n,q){let p=1;for(let i=0;i<q;i++)p*=n-i;return p;}
  function acount(n,r){let p=n;for(let i=0;i<r;i++)p*=n-2**i;return p;}
  function span(xs){let s=new Set([0]);for(const x of xs){for(const a of [...s])s.add(a^x);}return s;}
  function rank(xs){return Math.log2(span(xs.map(x=>x^xs[0])).size);}
  function compatible(xs,ys){
    const t=new Map([[0,0]]);
    for(let i=1;i<xs.length;i++){
      const x=xs[i]^xs[0],y=ys[i]^ys[0];
      if(t.has(x)){if(t.get(x)!==y)return false;}
      else {if([...t.values()].includes(y))return false;
        for(const [a,b] of [...t])t.set(a^x,b^y);
      }
    }return true;
  }
  function perms(a,fn,i=0){if(i===a.length){fn(a);return;}
    for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perms(a,fn,i+1);[a[i],a[j]]=[a[j],a[i]];}}
  let designs=0,permutationChecks=0,transcriptChecks=0,swapChecks=0,adaptiveChecks=0;
  const table=[];
  for(const n of [2,4,8]){
    const all=[];perms(Array.from({length:n},(_,i)=>i),p=>all.push([...p]));
    const X=Array.from({length:n},(_,i)=>i),A=all.filter(p=>compatible(X,p));
    assert(A.length===acount(n,Math.log2(n)),"affine count");
    const representatives=new Map();
    for(let mask=1;mask<2**n;mask++){
      const xs=X.filter(x=>mask>>x&1),q=xs.length,r=rank(xs);
      const key=q+":"+r;if(!representatives.has(key))representatives.set(key,xs);
    }
    for(const [key,xs] of representatives){
      const [q,r]=key.split(":").map(Number),hist=new Map();
      for(const p of all){const ys=xs.map(x=>p[x]),k=ys.join(",");const h=hist.get(k)||[0,0,ys];h[0]++;hist.set(k,h);permutationChecks++;}
      for(const p of A)hist.get(xs.map(x=>p[x]).join(","))[1]++;
      let pass=0,good=0;
      for(const [p,a,ys] of hist.values()){
        const ok=compatible(xs,ys);assert(ok===(a>0),"compatibility");
        if(ok){pass+=p;good++;assert(p* A.length*falling(n,q)===a*all.length*acount(n,r),"likelihood");}
        transcriptChecks++;
      }
      assert(good===acount(n,r)&&pass*falling(n,q)===all.length*good,"acceptance");
      designs++;
      if(n===8&&q===4)table.push({rank:r,accept:pass/all.length,transfer:Math.min(n,2**r+1)/n});
      // Every transposition of the identity off the queried set is compatible.
      if(n===8){
        let missed=0;
        for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
          const p=[...X];[p[i],p[j]]=[p[j],p[i]];
          assert(!compatible(X,p),"transposition is nonaffine");
          if(!xs.includes(i)&&!xs.includes(j)){missed++;assert(compatible(xs,xs.map(x=>p[x])),"missed swap");}
          swapChecks++;
        }
        assert(2*missed===(n-q)*(n-q-1),"missed count");
      }
    }
    if(n===8){
      // Choose rank based on the first answer (policy is genuinely adaptive).
      let pass=0,a2=0,a3=0;
      for(const p of all){
        const xs=[0,1,2,p[0]<4?3:4];if(compatible(xs,xs.map(x=>p[x])))pass++;
        adaptiveChecks++;
      }
      for(const p of A){if(p[0]<4)a2++;else a3++;}
      assert(pass*falling(n,4)*A.length===all.length*(a2*acount(n,2)+a3*acount(n,3)),"adaptive identity");
      assert(2*pass===all.length,"adaptive midpoint");
    }
  }
  table.sort((a,b)=>a.rank-b.rank);
  return {designs,permutationChecks,transcriptChecks,swapChecks,adaptiveChecks,table};
}
if(typeof module!=="undefined")module.exports=run;
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run()));
