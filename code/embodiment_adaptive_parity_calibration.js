"use strict";
// Embodiment XII: finite-budget adaptive calibration on pure singleton worlds.
function main(){
  // Exact integer arithmetic on the tested bounded grid. Node >=18.
  let configurations=0, fixedChecks=0, forwardChecks=0, trees=0, strict=0;
  const rows=[];
  function assert(x,msg){if(!x)throw Error(msg)}
  function choose(n,r){let v=1;for(let i=1;i<=r;i++)v=v*(n-i+1)/i;return v}
  function* compositions(n,k){if(k===1){yield [n];return}for(let i=0;i<=n;i++)for(const rest of compositions(n-i,k-1))yield [i,...rest]}
  function* product(arr,k){if(k===0){yield [];return}for(const x of arr)for(const rest of product(arr,k-1))yield [x,...rest]}
  function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
  function frac(a,b){let g=gcd(a,b);return `${a/g}/${b/g}`}
  for(const k of [2,3,4])for(const [A,D] of [[5,8],[3,4],[7,8],[9,10],[2,2]]){
    const ys=[...product([-1,1],k)], initial=Array(2*k).fill(1), tnum=2*A-D;
    const like=(i,j,z)=>i>>1===j?((i%2===0)===(z===1)?A:D-A):D/2;
    // Parentheses around shift are intentional: compare the world index, not a boolean.
    const L=(i,j,z)=>(i>>1)===j?((i%2===0)===(z===1)?A:D-A):D/2;
    const update=(w,j,z)=>w.map((v,i)=>v*L(i,j,z));
    const signed=(w,y)=>y.reduce((v,z,j)=>v+z*(w[2*j]-w[2*j+1]),0);
    const terminal=w=>ys.reduce((v,y)=>v+Math.abs(signed(w,y)),0);
    const memo=new Map();
    function dp(w,n){
      if(n===0)return [terminal(w),-1];
      const key=n+":"+w.join(",");
      if(memo.has(key))return memo.get(key);
      let best=-1,arm=0;
      for(let j=0;j<k;j++){
        const v=dp(update(w,j,-1),n-1)[0]+dp(update(w,j,1),n-1)[0];
        if(v>best){best=v;arm=j}
      }
      const out=[best,arm];memo.set(key,out);return out;
    }
    function fixed(counts){
      let total=0;
      function rec(j,w,multiplicity){
        if(j===k){total+=multiplicity*terminal(w);return}
        for(let h=0;h<=counts[j];h++){
          const v=w.map((x,i)=>x*L(i,j,1)**h*L(i,j,-1)**(counts[j]-h));
          rec(j+1,v,multiplicity*choose(counts[j],h));
        }
      }
      rec(0,initial,1);return total;
    }
    // Evaluate a chosen tree by forward world-specific signed reward, not Bellman summation.
    function evaluate(w,n,score){
      if(n===0){
        for(const y of ys){
          const g=Math.sign(signed(w,y));
          for(let i=0;i<2*k;i++)score[i]+=w[i]*g*y[i>>1]*(i%2===0?1:-1);
        }
        return;
      }
      const j=dp(w,n)[1];
      for(const z of [-1,1])evaluate(update(w,j,z),n-1,score);
    }
    // Independently enumerate all full binary action-labelled trees at depth <=3.
    function* allTrees(n){
      if(n===0){yield null;return}
      for(let j=0;j<k;j++)for(const l of allTrees(n-1))for(const r of allTrees(n-1))yield [j,l,r];
    }
    function treeValue(tree,w){
      if(tree===null)return terminal(w);
      const [j,l,r]=tree;
      return treeValue(l,update(w,j,-1))+treeValue(r,update(w,j,1));
    }
    for(let n=0;n<=(k===4?6:8);n++){
      const den=2*k*ys.length*D**n;
      assert(Number.isSafeInteger(den*2*D),"unsafe grid");
      let best=-1, bestAlloc=[];
      for(const counts of compositions(n,k)){
        const v=fixed(counts);fixedChecks++;
        if(v>best){best=v;bestAlloc=counts}
      }
      const adaptive=dp(initial,n)[0];
      assert(adaptive>=best && best>=0 && adaptive<=den,"bounds");
      configurations++;if(adaptive>best)strict++;
      const score=Array(2*k).fill(0);evaluate(initial,n,score);
      assert(score.reduce((a,b)=>a+b,0)===adaptive,"forward identity");forwardChecks++;
      if(n<=3 && k<=3){
        let max=-1;for(const tree of allTrees(n)){max=Math.max(max,treeValue(tree,initial));trees++}
        assert(max===adaptive,"exhaustive tree mismatch");
      }
      if(n===1 || n===2)assert(adaptive*k*D===den*tnum,"one/two sample identity");
      if(k===3&&A===7&&D===8){
        rows.push({n,fixed:frac(best,den),adaptive:frac(adaptive,den),gain:frac((adaptive-best)*tnum,den*2*D),bestAlloc});
        if(n===7)assert(frac(best,den)==="551/1024"&&frac(adaptive,den)==="9623/16384","headline");
      }
      if(k===2&&A===3&&D===4&&n===8)assert(frac(best,den)==="2209/4096"&&frac(adaptive,den)==="555/1024","two-sensor fixture");
    }
  }
  return {configurations,fixedChecks,forwardChecks,trees,strict,rows};
}
console.log(JSON.stringify(main(), null, 2));
