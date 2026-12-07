"use strict";
// Integer-grid minimax regression for bounded-error threshold batches.
function main(){
 let cases=0, states=0, batches=0, transcripts=0;
 const memo=new Map();
 function solve(w,b,n,r){
   const key=[w,b,n,r].join(",");
   if(memo.has(key))return memo.get(key);
   states++;
   let best=w;
   if(n>0&&r>0&&w>2*b){
     const floor=2*b;
     for(let k=1;k<=n&&best>floor;k++){
       function enumerate(start,ts){
         if(ts.length===k){
           batches++;
           let worst=0;
           for(let mask=0;mask<(1<<k);mask++){
             let lo=0,hi=w;
             for(let i=0;i<k;i++){
               if(mask&(1<<i))lo=Math.max(lo,ts[i]-b);
               else hi=Math.min(hi,ts[i]+b-1);
             }
             if(lo>hi)continue;
             transcripts++;
             worst=Math.max(worst,solve(hi-lo,b,n-k,r-1));
             if(worst>=best)break;
           }
           best=Math.min(best,worst);return;
         }
         for(let t=start;t<=w+b-(k-ts.length)+1&&best>floor;t++)enumerate(t+1,[...ts,t]);
       }
       enumerate(1-b,[]);
     }
   }
   memo.set(key,best);return best;
 }
 function capacity(n,r){
   if(r===0)return 1;
   const a=Math.floor(n/r),s=n%r;
   return (a+1)**(r-s)*(a+2)**s;
 }
 for(let q=1;q<=8;q++)for(let b=0;b<=4;b++)for(let n=0;n<=4;n++)for(let r=1;r<=4;r++){
   const m=capacity(n,r);
   const predicted=q<=2*b?q:2*b+Math.ceil((q-2*b+1)/m)-1;
   const actual=solve(q,b,n,r);
   if(actual!==predicted)throw Error(JSON.stringify({q,b,n,r,actual,predicted}));
   cases++;
 }
 return {cases,states,batches,transcripts};
}
console.log(JSON.stringify(main()));
