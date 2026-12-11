// Embodiment XXXII: exact small-integer population regression and floating-point planning examples.
// Node.js: node code/embodiment_dual_cluster_certificate.js
function main(){
"use strict";
const assert=(x,msg)=>{if(!x)throw Error(msg)};
function linear(q,e1,e2,reverse=false){
 const n=q[0].length-1,N=q.flat().reduce((a,b)=>a+b,0),d=q[1].reduce((a,b)=>a+b,0);
 if(d>e1+e2)return null;
 if(reverse)q=q.map(row=>row.slice().reverse());
 let base=0;for(let t=0;t<2;t++)for(let k=0;k<=n;k++)base+=2*k*q[t][k];
 // H_t(x)=sum q[t][k] max(0,n-2k-x). Threshold x decreases.
 function hinges(row){
  const out=[];let k=0,mass=0,weighted=0;
  for(let x=n;x>=-n;x--){
   while(k<=n&&n-2*k>x){mass+=row[k];weighted+=(n-2*k)*row[k];k++}
   out[x+n]=weighted-x*mass;
  }return out;
 }
 const h0=hinges(q[0]),h1=hinges(q[1]);
 const best=Array(n+1);
 for(let s=n;s>=0;s--)best[s]=Math.min(2*h0[s+n]+s*(e1+e2-d),s+2<=n?best[s+2]:Infinity);
 let ans=Infinity;
 for(let v=-n;v<=n;v++)ans=Math.min(ans,base+best[Math.abs(v)]+2*h1[v+n]+v*(d+e1-e2));
 assert(Number.isSafeInteger(ans),"integer endpoint");return ans; // denominator 2*n*N
}
function grid(q,e1,e2,reverse=false){
 const n=q[0].length-1,d=q[1].reduce((a,b)=>a+b,0);
 if(d>e1+e2)return null;
 let best=Infinity;
 for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++){
  let v=a*e1+b*e2;
  for(let t=0;t<=1;t++)for(let k=0;k<=n;k++){
   const j=reverse?n-k:k;
   v+=q[t][k]*Math.max(j-b*t,n-j-a-b*(1-t));
  }best=Math.min(best,2*v)
 }return best;
}
function brute(q,e1,e2){
 const n=q[0].length-1,flat=q.flat();let d=q[1].reduce((a,b)=>a+b,0),lo=Infinity,hi=-Infinity;
 let base=0;for(let i=0;i<flat.length;i++)base+=2*(i%(n+1))*flat[i];
 function go(i,A,B,p){
  if(A+B>2*e1||2*d+A-B>2*e2+2*flat.slice(Math.max(i,n+1)).reduce((a,b)=>a+b,0))return;
  if(i===flat.length){if(2*d+A-B<=2*e2){lo=Math.min(lo,p);hi=Math.max(hi,p)}return}
  for(let z=0;z<=2*flat[i];z++)go(i+1,A+(i<=n?z:0),B+(i>n?z:0),p+(n-2*(i%(n+1)))*z)
 }go(0,0,0,base);return lo===Infinity?null:[lo,hi]
}
function compositions(total,len,cb,arr=[]){if(len===1){cb([...arr,total]);return}for(let x=0;x<=total;x++)compositions(total-x,len-1,cb,[...arr,x])}
let cases=0,feasible=0;
for(let n=2;n<=4;n++)for(let N=1;N<=4;N++)compositions(N,2*(n+1),flat=>{
 const q=[flat.slice(0,n+1),flat.slice(n+1)];
 for(let e1=0;e1<=N;e1++)for(let e2=0;e2<=N;e2++){
  cases++;const b=brute(q,e1,e2),u=linear(q,e1,e2),v=linear(q,e1,e2,true);
  assert(u===grid(q,e1,e2)&&v===grid(q,e1,e2,true),"grid mismatch");
  if(b===null)assert(u===null&&v===null,"feasibility mismatch");
  else{feasible++;assert(u===b[1]&&2*n*N-v===b[0],"brute mismatch")}
 }
});
function radius(alpha,neff,count=1){return Math.min(1,Math.sqrt(Math.log(count/alpha)/(2*neff)))}
function outer(q,eHat,neff,calNeff,m=20,alpha=.04,beta=[.005,.005],drift=[0,0]){
 const n=q[0].length-1,M=(m+1)*(m+2)/2,r=radius(alpha,neff,2*M);
 const e=eHat.map((x,i)=>Math.min(1,x+radius(beta[i],calNeff[i])+drift[i]));
 function upper(rev){
  let best=Infinity;
  for(let a=0;a<=m;a++)for(let b=0;b<=m-a;b++){
   const l=a/m,z=b/m;let f=l*e[0]+z*e[1];
   for(let t=0;t<2;t++)for(let k=0;k<=n;k++){
    const g=rev?1-k/n:k/n;
    f+=q[t][k]*Math.max(g-z*t,1-g-l-z*(1-t));
   }best=Math.min(best,f)
  }return Math.min(1,best+r)
 }
 return {L:Math.max(0,1-upper(true)),U:upper(false),r,e}
}
const qA=[[.6,.2,0],[.1,0,.1]],qB=[[.7,0,.1],[0,.2,0]];
const outA=outer(qA,[.1,.1],10000,[10000,10000]),outB=outer(qB,[.1,.1],10000,[10000,10000]);
const pseudo=outer([[1,0,0],[0,0,0]],[0,0],10000,[1e12,1e12]);
const correct=outer([[1,0,0],[0,0,0]],[0,0],10,[1e12,1e12]);
assert(pseudo.U<.1&&correct.U>=.1,"pseudo fixture");
const falseProb=.9**10;
assert(falseProb>.05,"coverage violation");
const result={cases,feasible,infeasible:cases-feasible,outA,outB,pseudo,correct,falseProb,TV500:radius(.04,10000,2**0)*0+Math.sqrt((1002*Math.log(2)+Math.log(1/.04))/(20000))};
return result;
}
console.log(JSON.stringify(main(),null,2));
