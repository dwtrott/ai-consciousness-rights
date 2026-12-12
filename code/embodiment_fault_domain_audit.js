// Exact finite-frame fault-domain audit regression. Node >=18; no dependencies.
"use strict";
const check=(x,m)=>{if(!x)throw Error(m)};
function bin(n,k){if(k<0||k>n||n<0)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function pc(n){let k=0;while(n){n&=n-1;k++}return k}
function low(C,D,f,K,b){let a=Math.floor(b/D),r=b%D,z=0n;for(let j=0;j<=r;j++){let w=bin(r,j)*bin(D-r,f-j);if(w)z+=w*bin(C-b+f*a+j,K)}return z}
function single(C,D,f,b){let a=Math.floor(b/C),r=b%C;const ways=t=>bin(D-t,f-t);return BigInt(C-r)*ways(a)+BigInt(r)*ways(a+1)}
let configs=0,designs=0,comparisons=0;
for(let C=1;C<=3;C++)for(let D=1;D<=4;D++)for(let f=0;f<=D;f++)for(let K=1;K<=C;K++){
 const faults=Array.from({length:1<<D},(_,i)=>i).filter(i=>pc(i)===f);
 const bads=Array.from({length:1<<C},(_,i)=>i).filter(i=>pc(i)===K);
 const best=Array(C*D+1).fill(null);
 for(let mask=0;mask<1<<(C*D);mask++){
  let b=pc(mask),miss=0n;
  for(const F of faults)for(const A of bads){
   let detected=false;
   for(let i=0;i<C;i++)if((A>>i&1)&&(((mask>>(i*D))&((1<<D)-1))&~F)){detected=true;break}
   if(!detected)miss++;
  }
  if(best[b]===null||miss<best[b])best[b]=miss;
  designs++;
 }
 for(let b=0;b<=C*D;b++){
  if(b<=C){check(best[b]===low(C,D,f,K,b),"low budget");comparisons++}
  if(K===1){check(best[b]===single(C,D,f,b),"one hidden error");comparisons++}
 }
 configs++;
}
console.log({configs,designs,comparisons});
for(const b of [20,40,80,120,200]){
 let z=low(200,4,1,20,b),den=bin(4,1)*bin(200,20);
 console.log("C=200,D=4,f=1,K=20,b="+b,"risk",Number(z)/Number(den));
}
for(const b of [0,100,200,300,360,400,800]){
 let z=single(200,4,1,b),den=200n*bin(4,1);
 console.log("K=1,b="+b,"risk",Number(z)/Number(den));
}
