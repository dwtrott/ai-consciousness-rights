'use strict';
// Exact rational binomial tails and finite budget allocation; Node >=18.
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const min=(a,b)=>cmp(a,b)<=0?a:b;
const zero=[0n,1n], one=[1n,1n];
function tails(n,p) {
  const [a,b]=p, c=b-a, den=b**BigInt(n);
  let choose=1n, sum=0n, result=[];
  for(let x=0;x<=n;x++){
    sum+=choose*a**BigInt(x)*c**BigInt(n-x);
    result.push([sum,den]);
    if(x<n)choose=choose*BigInt(n-x)/BigInt(x+1);
  }
  return result;
}
function powers(B,tau,e,alpha) {
  return Array.from({length:B+1},(_,n)=>{
    const nullT=tails(n,tau), altT=tails(n,e);
    let k=-1;
    for(let x=0;x<=n&&cmp(nullT[x],alpha)<0;x++)k=x;
    return k<0?zero:altT[k];
  });
}
function allocate(P,B,cost) {
  // Maximize minimum marginal power, with at most B cost.
  // Prefix DP; allowing unused budget is necessary for discrete tests.
  let dp=Array.from({length:B+1},()=>({v:one,ns:[]}));
  for(let j=0;j<P.length;j++){
    const old=dp;
    dp=Array.from({length:B+1},(_,b)=>{
      let best=null;
      for(let n=0;n<P[j].length&&cost[j]*n<=b;n++){
        const prev=old[b-cost[j]*n], v=min(prev.v,P[j][n]);
        if(!best||cmp(v,best.v)>0)best={v,ns:[...prev.ns,n]};
      }
      return best;
    });
  }
  return dp[B];
}
function brute(P,B,cost,j=0,v=one){
  if(j===P.length)return v;
  let best=zero;
  for(let n=0;n<P[j].length&&cost[j]*n<=B;n++){
    const x=brute(P,B-cost[j]*n,cost,j+1,min(v,P[j][n]));
    if(cmp(x,best)>0)best=x;
  }
  return best;
}
function firstZero(tau,alpha){
  const [a,b]=tau;
  let num=1n,den=1n,n=0;
  if(a<=0n||a>=b)throw Error('threshold must be in (0,1)');
  while(cmp([num,den],alpha)>=0){num*=b-a;den*=b;n++;}
  return n;
}
function verify(){
  const check=(x,m)=>{if(!x)throw Error(m)};
  let tailChecks=0,allocationChecks=0;
  // Independently enumerate binary samples at rational probabilities.
  for(let n=0;n<=8;n++)for(const p of [[0n,4n],[1n,4n],[2n,4n],[3n,4n],[4n,4n]]){
    const hist=Array(n+1).fill(0n);
    for(let m=0;m<(1<<n);m++){
      let k=0;for(let i=0;i<n;i++)k+=(m>>i)&1;
      hist[k]+=p[0]**BigInt(k)*(p[1]-p[0])**BigInt(n-k);
    }
    let s=0n;const t=tails(n,p);
    for(let k=0;k<=n;k++){s+=hist[k];check(cmp(t[k],[s,p[1]**BigInt(n)])===0,'tail');tailChecks++;}
  }
  const alpha=[1n,40n], B=80;
  const P=[powers(B,[3n,10n],[1n,20n],alpha),powers(B,[1n,10n],[1n,50n],alpha)];
  for(let b=0;b<=80;b++)for(const c of [[1,1],[1,2],[2,1],[2,3]]){
    check(cmp(allocate(P,b,c).v,brute(P,b,c))===0,'allocation');allocationChecks++;
  }
  // Additional three-class tests with heterogeneous costs.
  const Q=[...P,powers(30,[1n,2n],[1n,10n],alpha)];
  for(let b=0;b<=30;b++)for(const c of [[1,1,1],[1,2,3],[3,2,1]]){
    check(cmp(allocate(Q,b,c).v,brute(Q,b,c))===0,'three-class allocation');allocationChecks++;
  }
  const best=allocate(P,B,[1,1]);
  const decimal=x=>Number(x[0])/Number(x[1]);
  check(firstZero([3n,10n],[1n,20n])===9,'targeted');
  check(firstZero([3n,1000n],[1n,20n])===998,'global');
  const R=powers(20,[3n,10n],[1n,20n],[1n,20n]);
  check(cmp(R[9],R[10])>0,'nonmonotone exact-size power');
  return {tailChecks,allocationChecks,optimalAllocation:best.ns,optimalPower:decimal(best.v),
    equalAllocationPower:decimal(min(P[0][40],P[1][40])),
    targetedZeroErrorN:9,globalZeroErrorN:998,
    power9:decimal(R[9]),power10:decimal(R[10])};
}
console.log(JSON.stringify(verify(),null,2));
