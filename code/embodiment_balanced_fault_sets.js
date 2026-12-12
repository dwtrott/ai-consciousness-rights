"use strict";
// Exact finite-design regression; node >=18, no dependencies.
function regression(){
  function choose(n,k){if(k<0||n<k||n<0)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
  function pc(x){let n=0;while(x){x&=x-1;n++}return n}
  function masks(n,k){return Array.from({length:2**n},(_,i)=>i).filter(i=>pc(i)===k)}
  function numerator(C,D,f,K,b){const L=Math.max(0,(f+1)*C-b),M=Number(choose(D,f)),a=Math.floor(L/M),r=L%M;return BigInt(M-r)*choose(a,K)+BigInt(r)*choose(a+1,K)}
  let configurations=0,matrices=0,comparisons=0;
  for(let C=1;C<=4;C++)for(let D=1;D<=4;D++){
    const table=Array.from({length:D},(_,f)=>Array.from({length:C},()=>Array(C*D+1).fill(Infinity)));
    const fs=Array.from({length:D},(_,f)=>masks(D,f)),ks=Array.from({length:C},(_,i)=>masks(C,i+1));
    for(let M=0;M<2**(C*D);M++){matrices++;const b=pc(M),rows=Array.from({length:C},(_,i)=>(M>>(i*D))&((1<<D)-1));
      for(let f=0;f<D;f++){const missed=fs[f].map(F=>rows.reduce((s,row,i)=>s|((row&F)===row?1<<i:0),0));for(let K=1;K<=C;K++){
        let count=0;for(const m of missed)for(const k of ks[K-1])if((m&k)===k)count++;
        table[f][K-1][b]=Math.min(table[f][K-1][b],count);
      }}
    }
    for(let f=0;f<D;f++)for(let K=1;K<=C;K++){configurations++;for(let b=0;b<=C*D;b++)if(b>=f*C||D===f+1){comparisons++;if(BigInt(table[f][K-1][b])!==numerator(C,D,f,K,b))throw Error(JSON.stringify({C,D,f,K,b}));}}
  }
  function riskCount(rows,D,f,K){return masks(D,f).reduce((s,F)=>s+choose(rows.filter(x=>(x&F)===x).length,K),0n)}
  const pairs=masks(4,2),repeated=[3,3,3,12,12,12];
  if(riskCount(pairs,4,2,2)!==0n||riskCount(repeated,4,2,2)!==6n)throw Error("overlap control");
  const example=[];for(const b of [400,450,500,550,594,600]){let a=numerator(200,4,2,2,b),den=choose(4,2)*choose(200,2);example.push({b,risk:Number(a)/Number(den)})}
  return {configurations,matrices,comparisons,overlapControls:2,example};
}
console.log(JSON.stringify(regression(),null,2));
