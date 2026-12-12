'use strict';
// Exact finite-horizon misspecification stress test. Run with Node >=18.
function study(){
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const cube=Array.from({length:8},(_,i)=>[0,1,2].map(j=>(i>>j&1)?1:-1));
const sign=x=>Math.sign(x), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const chars=cube.map(y=>[...y,y[0]*y[1]*y[2]]);
const worlds=Array.from({length:16},(_,m)=>{
 const f=cube.map((y,i)=>i<4?((m>>i&1)?1:-1):-((m>>(7-i)&1)?1:-1));
 const q=Array.from({length:4},(_,j)=>dot(f,chars.map(x=>x[j]))/4);
 assert(q.every(Number.isInteger),"Fourier grid"); assert(chars.every((x,i)=>dot(q,x)===2*f[i]),"reconstruction");
 return q;
});
const zero=[0,0,0,0,0,0], up=(c,a,s)=>c.map((x,i)=>x+(i===2*a+s?1:0)), memo=new Map(), decMemo=new Map();
function terminal(c){
 let key=c.join(",");if(decMemo.has(key))return decMemo.get(key);
 const n=c.reduce((a,b)=>a+b,0);
 const d=[0,1,2].map(j=>4**(n-c[2*j]-c[2*j+1])*(7**c[2*j+1]-7**c[2*j]));
 const vals=cube.map(y=>dot(d,y));
 const out={B:vals.reduce((s,x)=>s+Math.abs(x),0),g:vals.map(sign)};
 decMemo.set(key,out);return out;
}
function dp(c,n){
 if(!n)return {v:terminal(c).B,a:[]};
 const key=c.join(",")+":"+n;if(memo.has(key))return memo.get(key);
 const v=[0,1,2].map(a=>dp(up(c,a,0),n-1).v+dp(up(c,a,1),n-1).v);
 const mx=Math.max(...v);assert(Number.isSafeInteger(mx),"integer DP");
 const out={v:mx,a:[0,1,2].filter(a=>v[a]===mx)};memo.set(key,out);return out;
}
function gcd(a,b){return b===0n?(a<0n?-a:a):gcd(b,a%b)}
function frac(a,b){let g=gcd(a,b);return [a/g,b/g]}
function sub(a,b){return frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
const str=a=>a[0]+"/"+a[1];
const num=a=>Number(a[0])/Number(a[1]);
function fixedScore(schedule,c=zero,i=0){
 if(i===schedule.length)return terminal(c).B;
 return fixedScore(schedule,up(c,schedule[i],0),i+1)+fixedScore(schedule,up(c,schedule[i],1),i+1);
}
function evaluate(n,q,designs){
 const f=chars.map(y=>48*dot(q.slice(0,3),y.slice(0,3))+27*q[3]*y[3]);
 const oracle=frac(BigInt(1024+f.reduce((a,b)=>a+Math.abs(b),0)),2048n);
 const payoff=c=>BigInt(dot(terminal(c).g,f));
 function rec(c,i,schedule){
  if(i===n)return payoff(c);
  const arms=schedule?[schedule[i]]:dp(c,n-i).a;
  let out=0n;
  for(let a of arms)for(let s=0;s<2;s++){
   const prob=BigInt(8+3*(2*s-1)*q[a]);
   out+=prob*BigInt(schedule?1:6/arms.length)*rec(up(c,a,s),i+1,schedule);
  }
  return out;
 }
 const denA=96n**BigInt(n)*2048n;
 const denF=16n**BigInt(n)*2048n*BigInt(designs.length);
 const adaptive=frac(denA/2n+rec(zero,0,null),denA);
 const fixed=frac(denF/2n+designs.reduce((sum,d)=>sum+rec(zero,0,d),0n),denF);
 return {oracle,adaptive,fixed,ra:sub(oracle,adaptive),rf:sub(oracle,fixed)};
}
const result=[];
for(let n of [5,6,7]){
 const all=[];
 for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){let d=[...Array(i).fill(0),...Array(j).fill(1),...Array(n-i-j).fill(2)];all.push({d,v:fixedScore(d)})}
 const mx=Math.max(...all.map(x=>x.v)), designs=all.filter(x=>x.v===mx).map(x=>x.d);
 const rows=worlds.map(q=>({q,type:Math.abs(q[3])===2?"parity":q[3]===0?"singleton":"majority",...evaluate(n,q,designs)}));
 const groups={};
 for(const type of ["singleton","majority","parity"]){
  const subset=rows.filter(x=>x.type===type);const a=subset[0];
  for(const x of subset)for(const key of ["oracle","adaptive","fixed","ra","rf"])assert(cmp(x[key],a[key])===0,"symmetry "+key);
  groups[type]={count:subset.length,...Object.fromEntries(["oracle","adaptive","fixed","ra","rf"].map(k=>[k,str(a[k])])),gain:str(sub(a.adaptive,a.fixed)),gainPP:100*num(sub(a.adaptive,a.fixed))};
 }
 const worstA=rows.map(x=>x.ra).reduce((a,b)=>cmp(a,b)>0?a:b),worstF=rows.map(x=>x.rf).reduce((a,b)=>cmp(a,b)>0?a:b);
 const floor=frac(27n,128n);
 assert(cmp(worstA,floor)>=0&&cmp(worstF,floor)>=0,"parity lower bound");
 if(n===5){
  assert(groups.singleton.adaptive==="2801/4096","prior adaptive");assert(groups.singleton.fixed==="173/256","prior fixed");
  assert(groups.majority.adaptive==="82454863/134217728"&&groups.majority.fixed==="2632859/4194304","majority exact reversal");
  assert(cmp(worstA,worstF)>0&&cmp(worstF,floor)===0,"strict reversal and minimax fixed");
 }
 if(n===7)assert(cmp(worstA,floor)===0&&cmp(worstF,floor)===0,"both minimax");
 result.push({n,allocations:all.length,optimalFixed:designs.map(x=>[0,1,2].map(j=>x.filter(a=>a===j).length)),groups,worstA:str(worstA),worstF:str(worstF),worstGapPP:100*num(sub(worstA,worstF))});
}
return result;
}
console.log(JSON.stringify(study(), null, 2));
