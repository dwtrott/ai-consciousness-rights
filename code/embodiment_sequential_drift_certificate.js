(function main(){
"use strict";
const assert=(b,msg)=>{if(!b)throw Error(msg)};
function rad(k,a){if(!k)return 1;let j=Math.floor(Math.log2(k)),L=Math.log((j+1)*(j+2)/a),lambda=Math.sqrt(8*L/2**j);return L/(lambda*k)+lambda/8}
function score(t,k,n,a,b,flip){let g=flip?1-k/n:k/n;return Math.max(g-b*t,1-g-a-b*(1-t))}
function endpoint(strata,caps,m,alpha,flip){
let M=(m+1)*(m+2)/2, a0=alpha/(2*M*strata.length),best=1;
for(let i=0;i<=m;i++)for(let j=0;j<=m-i;j++){
let a=i/m,b=j/m,v=a*caps[0]+b*caps[1];
for(const s of strata){
let mean=0,n=s.q[0].length-1;
for(let t=0;t<2;t++)for(let k=0;k<=n;k++)mean+=s.q[t][k]*score(t,k,n,a,b,flip);
v+=s.w*(s.k?Math.min(1,mean+s.drift+rad(s.k,a0)):1);
}
best=Math.min(best,v);
}
return best;
}
// Exact binomial masses. Floating point determines the crossing boundary.
function crossing(num,den,mu,drift,a,H){
let row=[1n], hit=0n, p=BigInt(num),q=BigInt(den-num),D=BigInt(den);
for(let k=1;k<=H;k++){
let next=Array(k+1).fill(0n);hit*=D;
for(let i=0;i<row.length;i++){next[i]+=q*row[i];next[i+1]+=p*row[i]}
for(let i=0;i<=k;i++)if(i/k+drift+rad(k,a)<mu){hit+=next[i];next[i]=0n}
row=next;
assert(row.reduce((x,y)=>x+y,hit)===D**BigInt(k),"mass");
}
return {hit,total:D**BigInt(H)};
}
let cases=0, maxRatio=0, crossed=0;
for(let p of [1,2,5,10,15,18])for(let driftNum of [0,1,2])for(let ai of [1,5,20])for(let H of [16,64,256]){
let mu=(p+driftNum)/20,a=ai/100;
let {hit,total}=crossing(p,20,mu,driftNum/20,a,H);
assert(hit*100n<=total*BigInt(ai),"crossing risk");cases++;
maxRatio=Math.max(maxRatio,Number(hit*1000000000000000n/total)/1e15/a);if(hit>0n)crossed++;
}
let checks=0;
for(let n=2;n<=25;n++)for(let m=1;m<=20;m++)for(let a=0;a<=m;a++)for(let b=0;b<=m-a;b++)for(let k=0;k<=n;k++)for(let t=0;t<=1;t++)for(let flip of [false,true]){
let v=score(t,k,n,a/m,b/m,flip);assert(v>=-1e-12&&v<=1+1e-12,"score range");checks++;
}
let q=[[.7,0,.1],[0,.2,0]], planning=[];
for(let k of [100,1000,10000,100000]){
let strata=[{q,w:.5,k,drift:.01},{q,w:.5,k,drift:.01}];
let cap=Math.min(1,.1+.005+rad(k,.005));
let hi=endpoint(strata,[cap,cap],20,.04,false),lo=1-endpoint(strata,[cap,cap],20,.04,true);
assert(lo<=.2+1e-12&&hi>=.2-1e-12,"fixture");
planning.push({k,lo,hi,cap});
}
let strata=[{q,w:.5,k:10000,drift:.01},{q,w:.5,k:0,drift:.01}];
let cap=.1+.005+rad(10000,.005);
let missing=[1-endpoint(strata,[cap,cap],20,.04,true),endpoint(strata,[cap,cap],20,.04,false)];
let result={cases,crossed,maxRatio,checks,planning,missing,pooled:.9*.1+.1*.5,target:.5*.1+.5*.5,driftFloor:{width:.06,expectedWidth95:.057,probabilityAtLeast:.9}};
if(typeof console!=="undefined")console.log(JSON.stringify(result));return result;
})();
