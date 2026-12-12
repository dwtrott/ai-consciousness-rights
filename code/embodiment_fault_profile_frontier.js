'use strict';
// Dependency-free exact regression. Run with Node >=18.
function main(){
const assert=(a,msg)=>{if(!a)throw Error(msg)};
const choose=(n,k)=>{if(k<0||n<k)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
function reduced(C,D,f,K){
 assert(D<=12&&f>=1&&f<D&&K>=1&&K<=C,"small-instance domain");
 const all=Array.from({length:2**D},(_,i)=>i), faults=all.filter(i=>pop(i)===f), low=all.filter(i=>pop(i)<f);
 const covers=low.map(i=>faults.map((j,k)=>(i&j)===i?k:-1).filter(k=>k>=0));
 const base=Array(faults.length).fill(0), best=Array((f+1)*C+1).fill(null);
 let profiles=0, completions=0;
 function rec(i,L,cost){
  if(i===low.length){
   profiles++;let R=C-L, v=base.slice(), numerator=v.reduce((s,x)=>s+choose(x,K),0n);
   for(let t=0;t<=R;t++){
    let b=cost+(f+1)*R-t;
    if(best[b]===null||numerator<best[b])best[b]=numerator;
    completions++;
    if(t<R){let j=0;for(let k=1;k<v.length;k++)if(v[k]<v[j])j=k;
     numerator+=choose(v[j],K-1);v[j]++;}
   }return;
  }
  for(let n=0;n<=C-L;n++){
   rec(i+1,L+n,cost+n*pop(low[i]));
   if(n<C-L)for(const j of covers[i])base[j]++;
  }
  for(const j of covers[i])base[j]-=C-L;
 }
 rec(0,0,0);
 assert(best.every(x=>x!==null),"missing budget");
 return {best,profiles,completions};
}
function brute(C,D,f,K){
 const cap=(f+1)*C, best=Array(cap+1).fill(null);
 const sets=Array.from({length:2**D},(_,i)=>i), faults=sets.filter(i=>pop(i)===f);
 let matrices=0;const rows=Array(C).fill(0);
 function rec(i,b){
  if(i===C){matrices++; if(b>cap)return;let z=0n;
   for(const F of faults){let m=0;for(const S of rows)if((S&F)===S)m++;z+=choose(m,K);}
   if(best[b]===null||z<best[b])best[b]=z;return;}
  for(const S of sets){rows[i]=S;rec(i+1,b+pop(S));}
 }rec(0,0);return {best,matrices};
}
let matrices=0,profiles=0,completions=0,comparisons=0,configs=0;
for(const [C,D] of [[2,3],[3,3],[4,3],[2,4],[3,4],[4,4],[2,5],[3,5],[2,6]]){
 for(let f=1;f<D;f++)for(let K=1;K<=C;K++){
  const a=reduced(C,D,f,K),b=brute(C,D,f,K);
  configs++;matrices+=b.matrices;profiles+=a.profiles;completions+=a.completions;
  for(let j=0;j<a.best.length;j++){assert(a.best[j]===b.best[j],`mismatch ${C},${D},${f},${K},${j}`);comparisons++;}
 }
}
const demo=reduced(6,5,3,2);
assert(reduced(3,5,3,2).best[6]===1n,"prior obstruction");
assert(demo.best[16]===0n&&demo.best[15]>0n,"prior zero boundary");
return {configs,matrices,profiles,completions,comparisons,demo:demo.best.map(String),demoProfiles:demo.profiles,demoCompletions:demo.completions,denominator:String(choose(5,3)*choose(6,2))};
}
console.log(JSON.stringify(main(),null,2));
