"use strict";
// Synthetic exhaustive verification; no external inputs.
function verify(){
  const assert=(c)=>{if(!c)throw Error("assertion failed")};
  const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
  const choose=(n,k)=>{if(k<0||k>n)return 0;let c=1;for(let j=1;j<=k;j++)c=c*(n-j+1)/j;return Math.round(c)};
  let games=0, plans=0, repairChecks=0, channelChecks=0, intervalChecks=0;
  for(let n=2;n<=6;n++)for(let k=1;k<n;k++){
    const worlds=Array.from({length:1<<n},(_,i)=>i).filter(x=>pc(x)===k), N=worlds.length;
    const y=worlds[0], d=2*N;
    for(let r=0;r<=k;r++)for(let b=0;b<=k-r;b++){
      games++;
      let M=0;for(let j=0;j<=b;j++)M+=choose(k-r,j)*choose(n-k,j);
      const rows=[];
      for(const A of worlds)for(let R=A;;R=(R-1)&A){
        if(pc(R)===r){
          plans++;
          const success=worlds.map(W=>{
            const ok=worlds.some(B=>(B&R)===R&&pc(A&~B)<=b&&B===W);
            assert(ok===((R&W)===R&&pc(A&~W)<=b));
            repairChecks++;
            return Number(ok);
          });
          assert(success.reduce((s,v)=>s+v,0)===M);
          rows.push(success);
        }
        if(R===0)break;
      }
      for(let a=0;a<=d;a++){
        const weights=worlds.map(W=>W===y?a*(N-1):d-a);
        const best=Math.max(...rows.map(row=>row.reduce((s,v,i)=>s+v*weights[i],0)));
        const include=a*(N-1)+(M-1)*(d-a);
        const exclude=M*(d-a);
        const expected=M===N?d*(N-1):Math.max(include,exclude);
        assert(best===expected);channelChecks++;
      }
      // For an interval, the best pure row is optimal when the endpoints
      // lie on one side of uniform; if it straddles uniform, averaging
      // all rows gives exactly M/N at each endpoint.
      for(let lo=0;lo<=d;lo++)for(let hi=lo;hi<=d;hi++){
        let v;
        const inc=a=>a*(N-1)+(M-1)*(d-a), exc=a=>M*(d-a);
        if(M===N)v=d*(N-1);
        else if(lo>=2)v=inc(lo);
        else if(hi<=2)v=exc(hi);
        else v=2*M*(N-1);
        if(lo>=2||hi<=2||M===N){
          const vals=rows.map(row=>Math.min(...[lo,hi].map(a=>row.reduce((s,z,i)=>s+z*(i===0?a*(N-1):d-a),0))));
          assert(Math.max(...vals)===v);
        }else{
          for(let i=0;i<N;i++)assert(rows.reduce((s,row)=>s+row[i],0)*N===rows.length*M);
          assert(v===d*(N-1)*M/N);
        }
        intervalChecks++;
      }
    }
  }
  // n=10, k=5, r=0, B=2, audit cost one revision: N=252,
  // unaudited success=126/252; post-audit M=26.
  assert(201*226+452*25===452*251/2);
  return {games,plans,repairChecks,channelChecks,intervalChecks};
}
function verifyCost(){
 const assert=c=>{if(!c)throw Error("cost assertion failed")};
 const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
 let comparisons=0, informativeButWorse=0;
 for(let n=2;n<=6;n++)for(let k=1;k<n;k++){
   const W=Array.from({length:1<<n},(_,x)=>x).filter(x=>pc(x)===k),N=W.length,Y=W[0],d=2*N;
   for(let r=0;r<=k;r++)for(let B=1;B<=k-r;B++)for(let c=1;c<=B;c++){
     const b=B-c,R=W.filter(x=>x===Y)[0] & ((1<<r)-1);
     assert(pc(R)===r);
     const M=W.filter(w=>(w&R)===R&&pc(Y&~w)<=b).length;
     const M0=W.filter(w=>(w&R)===R&&pc(Y&~w)<=B).length;
     if(M===N)continue;
     for(let a=2;a<=d;a++){
       const score=W.reduce((s,w)=>s+((w&R)===R&&pc(Y&~w)<=b?(w===Y?a*(N-1):d-a):0),0);
       const wins=score*N>M0*d*(N-1);
       const threshold=a*N*(N-M)>d*(M0*(N-1)-N*(M-1));
       assert(wins===threshold); comparisons++;
       if(a>2&&score*N<M0*d*(N-1))informativeButWorse++;
     }
   }
 }
 return {comparisons,informativeButWorse};
}
console.log(JSON.stringify({ ...verify(), cost:verifyCost() },null,2));
