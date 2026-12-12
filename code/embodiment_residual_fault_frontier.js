// Synthetic exact integer regression. Run with Node >=18.
function run(){
 const choose=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v};
 const pop=n=>{let s=0;while(n){s+=n&1;n>>=1}return s};
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 let configs=0,designs=0,checks=0,fullChecks=0;
 for(let C=1;C<=3;C++)for(let D=1;D<=4;D++){
  const masks=(n,k)=>Array.from({length:1<<n},(_,i)=>i).filter(i=>pop(i)===k);
  for(let f=0;f<=D;f++)for(let K=1;K<=C;K++)for(const [aa,dd] of [[0,1],[1,4],[1,2],[1,1]]){
   configs++;const N=C*D,a=BigInt(aa),d=BigInt(dd),Q=Array.from({length:N+1},(_,j)=>a**BigInt(j)*d**BigInt(N-j));
   const Fs=masks(D,f),Es=masks(C,K),den=BigInt(Fs.length*Es.length),best=Array(N+1).fill(null);
   const row=Array(C).fill(0);
   function visit(i,b){
    if(i<C){for(let S=0;S<(1<<D);S++){row[i]=S;visit(i+1,b+pop(S))}return}
    let v=0n;for(const F of Fs)for(const E of Es){let m=0;for(let h=0;h<C;h++)if(E&(1<<h))m+=pop(row[h]&~F);v+=Q[m]}
    if(best[b]===null||v<best[b])best[b]=v;designs++;
   }visit(0,0);
   for(let b=0;b<=N;b++){
    if(b<=C){
      const t=Math.floor(b/D),r=b%D;let v=0n;
      for(let j=0;j<=f;j++){
        const w=choose(r,j)*choose(D-r,f-j);if(!w)continue;
        const m=b-f*t-j;
        for(let h=0;h<=K;h++)v+=w*choose(m,h)*choose(C-m,K-h)*Q[h];
      }
      assert(best[b]===v,`sparse ${C},${D},${f},${K},${aa}/${dd},${b}`);checks++;
    }
    if(K===1){
      const t=Math.floor(b/C),s=b%C;
      function g(u){if(u>D)return 0n;let v=0n;for(let j=0;j<=u;j++)v+=choose(u,j)*choose(D-u,f-u+j)*Q[j];return v}
      assert(best[b]===BigInt(C-s)*g(t)+BigInt(s)*g(t+1),`single ${C},${D},${f},${aa}/${dd},${b}`);checks++;
    }
   }
   assert(best[N]===den*Q[K*(D-f)],"census");fullChecks++;
  }
 }
 const c=200,D=4,f=1,K=20;
 const examples=[];
 for(const b of [20,40,80,200]){
  const t=Math.floor(b/D),r=b%D;
  function risk(a,d){
   let n=0n;for(let j=0;j<=f;j++){const w=choose(r,j)*choose(D-r,f-j);if(!w)continue;const m=b-f*t-j;for(let h=0;h<=K;h++)n+=w*choose(m,h)*choose(c-m,K-h)*BigInt(a)**BigInt(h)*BigInt(d)**BigInt(K-h)}
   return Number(n)/Number(choose(D,f)*choose(c,K)*BigInt(d)**BigInt(K));
  }
  const perfect=risk(0,1);examples.push({b,perfect,conditional:risk(1,10),marginal:0.1+0.9*perfect});
 }
 return {configs,designs,checks,fullChecks,examples};
}
console.log(JSON.stringify(run(),null,2));
