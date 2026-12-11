// Exact finite-frame consensus-audit regression. Node >=18, no dependencies.
"use strict";
const assert = (x,msg="assertion failed")=>{if(!x)throw Error(msg)};
function choose(n,k){if(k<0||k>n)return 0n;let z=1n;for(let j=1;j<=Math.min(k,n-k);j++)z=z*BigInt(n-j+1)/BigInt(j);return z}
function budget(C,K,den=20n){for(let b=0;b<=C;b++)if(den*choose(C-K,b)<=choose(C,b))return b;throw Error("unreachable")}
function cap(C,b,den=20n){let a=0;while(a<C && den*choose(C-a-1,b)>choose(C,b))a++;return a}
// Each row: [T, K, auditedCorrect]. T=1 disagreement, K=# evaluators disagreeing with R1.
function bounds(rows,n,A){let lo=0,hi=0,delta=[];for(const [t,k,a] of rows){if(t){lo+=Math.min(k,n-k);hi+=Math.max(k,n-k)}else{lo+=k;hi+=k;if(!a)delta.push(n-2*k)}}delta.sort((a,b)=>a-b);lo+=delta.slice(0,A).reduce((s,x)=>s+Math.min(0,x),0);hi+=delta.slice().reverse().slice(0,A).reduce((s,x)=>s+Math.max(0,x),0);return [lo,hi]}
function brute(rows,n,A){let lo=Infinity,hi=-Infinity;for(let mask=0;mask<2**rows.length;mask++){let s=0,c=0,ok=true;for(let i=0;i<rows.length;i++){const [t,k,a]=rows[i],f=(mask>>i)&1;if(f&&a){ok=false;break}if(f&&!t)c++;s+=f?n-k:k}if(ok&&c<=A){lo=Math.min(lo,s);hi=Math.max(hi,s)}}return [lo,hi]}
function run(){let misses=0,coverage=0,endpoint=0;
for(let C=1;C<=9;C++)for(let b=0;b<=C;b++){
 const den=choose(C,b),u=cap(C,b);
 for(let K=0;K<=C;K++){
 let total=0n,zero=0n;
 const pop=x=>{let v=0;while(x){v+=x&1;x>>=1}return v};
 for(let s=0;s<2**C;s++)if(pop(s)===b){total++;if((s&((1<<K)-1))===0)zero++}
 assert(total===den&&zero===choose(C-K,b));misses++;
 if(K>u){assert(20n*zero<=den);coverage++}
 if(K>0){const B=budget(C,K);assert(20n*choose(C-K,B)<=choose(C,B));if(B>0)assert(20n*choose(C-K,B-1)>choose(C,B-1))}
 }}
// All length-1..4 ordered frames with two evaluators, three row types, K=0..2.
const types=[];for(let k=0;k<=2;k++){types.push([0,k,false],[0,k,true],[1,k,false])}
for(let N=1;N<=4;N++){for(let z=0;z<types.length**N;z++){let a=z,rows=[];for(let i=0;i<N;i++){rows.push(types[a%types.length]);a=Math.floor(a/types.length)}for(let A=0;A<=N;A++){const x=bounds(rows,2,A),y=brute(rows,2,A);assert(x[0]===y[0]&&x[1]===y[1]);endpoint++}}}
const examples=[[1000,200,20],[1000,800,20],[1000,900,5],[10000,2000,80],[1000,200,1]].map(([N,D,K])=>({N,D,K,consensus:budget(N-D,K),uniform:budget(N,K)}));
return {misses,coverage,endpoint,examples};
}
console.log(JSON.stringify(run()));
