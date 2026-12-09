"use strict";
// Run: node code/review_release_privacy.js
function run(){
const D=4,N=4,ck=(b,m)=>{if(!b)throw Error(m)};
const hist=(n,k)=>k===1?[[n]]:Array.from({length:n+1},(_,i)=>hist(n-i,k-1).map(h=>[i,...h])).flat();
const hs=hist(N,D+1);
const atoms=h=>h.flatMap((n,t)=>Array(n).fill(t));
const allow=(t,L)=>t===D?[D]:Array.from({length:Math.min(D-1,t+L)-t+1},(_,i)=>t+i);
function outputs(h,L){let out=new Map();function rec(a,i){if(i===N){let v=Array(D+1).fill(0);for(let t of a)v[t]++;out.set(v.join(","),v);return}for(let t of allow(atoms(h)[i],L))rec([...a,t],i+1)}rec([],0);return [...out.values()]}
function match(a,b,L){const x=atoms(a),y=atoms(b);function rec(i,used){if(i===N)return 0;let m=rec(i+1,used);for(let j=0;j<N;j++)if(!(used&(1<<j))&&allow(x[i],L).some(t=>allow(y[j],L).includes(t)))m=Math.max(m,1+rec(i+1,used|(1<<j)));return m}return rec(0,0)}
const cdf=(h,t)=>h.slice(0,Math.max(0,Math.min(t+1,D))).reduce((a,b)=>a+b,0);
const stat={histograms:hs.length,pairs:0,exactPrivate:0,strictCdfLowerBound:0,triples:0,privateTriples:0};
for(let L=0;L<D;L++){const os=hs.map(h=>outputs(h,L));for(let i=0;i<hs.length;i++)for(let j=i;j<hs.length;j++){let a=hs[i],b=hs[j],opt=N;for(let x of os[i])for(let y of os[j])opt=Math.min(opt,x.reduce((s,v,t)=>s+Math.abs(v-y[t]),0)/2);ck(opt===N-match(a,b,L),"matching");let equal=a[D]===b[D]&&Array.from({length:D},(_,t)=>Math.max(cdf(a,t-L),cdf(b,t-L))<=Math.min(cdf(a,t),cdf(b,t))).every(Boolean);ck(equal===(opt===0),"cdf");stat.pairs++;if(equal)stat.exactPrivate++;let lb=Math.max(Math.abs(a[D]-b[D]),...Array.from({length:D},(_,t)=>Math.max(cdf(a,t-L)-cdf(b,t),cdf(b,t-L)-cdf(a,t),0)));ck(lb<=opt,"lb");if(lb<opt)stat.strictCdfLowerBound++}
let seed=20261208+L;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%hs.length};for(let k=0;k<1000;k++){let ids=[rand(),rand(),rand()],h=ids.map(i=>hs[i]),sets=ids.map(i=>new Set(os[i].map(x=>x.join(","))));let common=os[ids[0]].some(x=>sets.every(s=>s.has(x.join(","))));let equal=h.every(x=>x[D]===h[0][D])&&Array.from({length:D},(_,t)=>Math.max(...h.map(x=>cdf(x,t-L)))<=Math.min(...h.map(x=>cdf(x,t)))).every(Boolean);ck(common===equal,"triple");if(equal){let g=Array.from({length:D},(_,t)=>Math.min(...h.map(x=>cdf(x,t))));let out=g.map((v,t)=>v-(g[t-1]||0)).concat(h[0][D]);ck(sets.every(s=>s.has(out.join(","))),"earliest")}stat.triples++;if(equal)stat.privateTriples++}}
return stat}
console.log(JSON.stringify(run()));
