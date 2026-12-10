'use strict';
// Exact finite-grid regression; no dependencies. Node >=18.
function audit(){
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
let partitions=0, checks=0, cases=0, gaps=0, fixture=[];
for(let n=3;n<=5;n++)for(let k=1;k<n;k++){
 const h=Array.from({length:1<<n},(_,i)=>i).filter(i=>pc(i)===k), N=h.length;
 const lists=Array.from({length:n-k+1},()=>Array.from({length:N+1},()=>new Set()));
 function rec(i,cells){
  if(i===N){partitions++;let a=0,b=0,f=0;for(const c of cells){let d=pc(c.u)-k;f=Math.max(f,d);a+=c.s*d;b+=d?c.s:0;}for(let j=f;j<=n-k;j++)lists[j][cells.length].add(a+","+b);return}
  for(const c of cells){let u=c.u;c.u|=h[i];c.s++;rec(i+1,cells);c.s--;c.u=u}
  cells.push({u:h[i],s:1});rec(i+1,cells);cells.pop()
 }
 rec(0,[]);
 for(let f=0;f<=n-k;f++){
  // independent exact-cover DP: first uncovered history must belong to a legal cell
  const full=(1<<N)-1, unions=new Uint32Array(full+1), sizes=new Uint8Array(full+1), legal=[];
  for(let S=1;S<=full;S++){let b=S&-S,i=31-Math.clz32(b);unions[S]=unions[S^b]|h[i];sizes[S]=sizes[S^b]+1;if(pc(unions[S])-k<=f)legal.push(S)}
  const dp=Array.from({length:full+1},()=>null);dp[0]=new Set(["0,0,0"]);
  function solve(S){if(dp[S])return dp[S];const out=new Set(), bit=S&-S;for(const C of legal){if(!(C&bit)||(C&S)!==C)continue;const d=pc(unions[C])-k,z=sizes[C];for(const v of solve(S^C)){const [m,a,b]=v.split(",").map(Number);out.add([m+1,a+z*d,b+(d?z:0)].join(","))}}return dp[S]=out}
  const result=solve(full);const expected=new Set();for(let m=1;m<=N;m++)for(const x of lists[f][m])expected.add(m+","+x);
  if(result.size!==expected.size||[...result].some(x=>!expected.has(x)))throw Error("DP mismatch");
  checks+=result.size;cases++;
  for(let m=1;m<=N;m++){
   const points=[...result].map(v=>v.split(",").map(Number)).filter(v=>v[0]<=m).map(v=>v.slice(1));
   if(!points.length)continue;
   if(f===1){const b=Math.min(...points.map(v=>v[1])),bound=N-m+Math.ceil((N-m)/k);if(b<bound)throw Error("bound");if(b>bound)gaps++}
   if(n===5&&k===2){const distinct=[...new Set(points.map(v=>v.join(",")))].map(x=>x.split(",").map(Number));const pareto=distinct.filter(v=>!distinct.some(w=>w[0]<=v[0]&&w[1]<=v[1]&&(w[0]<v[0]||w[1]<v[1]))).sort((a,b)=>a[0]-b[0]);fixture.push({f,m,pareto})}
  }
 }
}
const get=(f,m)=>JSON.stringify(fixture.find(x=>x.f===f&&x.m===m).pareto);
if(get(1,4)!=="[[10,10]]"||get(2,5)!=="[[8,8],[11,7],[12,6]]")throw Error("fixture");
return {partitions,checks,cases,gaps,fixture}
}
console.log(JSON.stringify(audit(),null,2));
