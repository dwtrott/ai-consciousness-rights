'use strict';
// Exact finite-game regression; Node >=18; no dependencies.
const report=(function main(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const choose=(n,k)=>{if(k<0||n<k||n<0)return 0n;k=Math.min(k,n-k);let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v};
 function solve(C,D,K,b){
  assert(C>=1&&D>=3&&K>=1&&K<=C&&b>=C&&b<=2*C,"invalid intermediate parameters");
  const s=2*C-b,p=b-C,a=Math.floor(s/D),r=s%D;
  const groups=[[2*a,(D-r)*(D-r-1)/2],[2*a+1,r*(D-r)],[2*a+2,r*(r-1)/2]];
  const need=l=>groups.reduce((v,[h,m])=>v+m*Math.max(0,l-h),0);
  let lo=0,hi=C+1;
  while(hi-lo>1){let mid=Math.floor((hi+lo)/2);if(need(mid)<=p)lo=mid;else hi=mid}
  const left=p-need(lo);
  assert(left>=0&&left<groups.reduce((v,[h,m])=>v+(h<=lo?m:0),0),"residual");
  const num=groups.reduce((v,[h,m])=>v+BigInt(m)*choose(Math.max(h,lo),K),0n)+BigInt(left)*choose(lo,K-1);
  return {num,den:choose(D,2)*choose(C,K),s,p,level:lo,left};
 }
 function all(C,D,K,b){
  if(b>=C&&b<=2*C)return solve(C,D,K,b).num;
  if(b<C){
   let a=Math.floor(b/D),r=b%D,ans=0n;
   for(let j=0;j<=2;j++)ans+=choose(r,j)*choose(D-r,2-j)*choose(C-b+2*a+j,K);
   return ans;
  }
  let H=D*(D-1)/2,L=Math.max(0,3*C-b),a=Math.floor(L/H),r=L%H;
  return BigInt(H-r)*choose(a,K)+BigInt(r)*choose(a+1,K);
 }
 let matrices=0,comparisons=0,instances=0,intermediate=0;
 for(let C=1;C<=4;C++)for(let D=3;D<=6;D++){
  if(C*D>16)continue;
  let H=[];for(let i=0;i<D;i++)for(let j=i+1;j<D;j++)H.push((1<<i)|(1<<j));
  let pop=Array.from({length:1<<D},(_,m)=>m.toString(2).split("1").length-1);
  let best=Array.from({length:C+1},()=>Array(C*D+1).fill(null));
  let masks=Array(C).fill(0);
  function rec(i,b){
   if(i<C){for(let m=0;m<(1<<D);m++){masks[i]=m;rec(i+1,b+pop[m])}return}
   matrices++;
   let missed=H.map(f=>masks.reduce((v,m)=>v+((m&f)===m?1:0),0));
   for(let K=1;K<=C;K++){
    let v=missed.reduce((a,m)=>a+choose(m,K),0n);
    if(best[K][b]===null||v<best[K][b])best[K][b]=v;
   }
  }
  rec(0,0);
  for(let K=1;K<=C;K++){instances++;for(let b=0;b<=C*D;b++){
   assert(all(C,D,K,b)===best[K][b],`mismatch ${C} ${D} ${K} ${b}`);
   comparisons++;if(C<b&&b<2*C)intermediate++;
  }}
 }
 const gap=solve(3,4,2,4);assert(gap.num===1n&&gap.den===18n,"gap fixture");
 const planning=[200,250,300,350,400,450,500,550,594,600].map(b=>({b,risk:Number(all(200,4,2,b))/Number(choose(4,2)*choose(200,2))}));
 return {matrices,comparisons,instances,intermediate,gap:`${gap.num}/${gap.den}`,planning};
})();
if(typeof console!=='undefined')console.log(JSON.stringify(report,null,2));
