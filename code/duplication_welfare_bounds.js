"use strict";
function regression(){
 const partitions=[[[0,1,2]],[[0,1],[2]],[[0,2],[1]],[[1,2],[0]],[[0],[1],[2]]];
 const masks=Array.from({length:8},(_,m)=>m);
 const bit=(m,i)=>(m>>i)&1;
 const value=(p,m)=>p.reduce((a,b)=>a+Number(b.some(i=>bit(m,i))),0);
 function enumerate(n,d,fn,arr=[]){if(n===1){fn([...arr,d]);return;}for(let i=0;i<=d;i++)enumerate(n-1,d-i,fn,[...arr,i]);}
 function record(map,key,v){const a=map.get(key)||[Infinity,-Infinity];map.set(key,[Math.min(a[0],v),Math.max(a[1],v)]);}
 function eq(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));}
 const margins=(states,weights)=>[0,1,2].map(i=>states.reduce((s,x,j)=>s+weights[j]*bit(x.m,i),0));
 let fixed=0,checks=0,adaptive=0;
 for(const p of partitions){const map=new Map(),states=masks.map(m=>({m,p}));enumerate(8,4,w=>{fixed++;const a=margins(states,w);record(map,a.join(),states.reduce((s,x,j)=>s+w[j]*value(p,x.m),0));});
 for(const [key,range] of map){const a=key.split(",").map(Number);eq(range,[p.reduce((s,b)=>s+Math.max(...b.map(i=>a[i])),0),p.reduce((s,b)=>s+Math.min(4,b.reduce((t,i)=>t+a[i],0)),0)]);checks++;} }
 const ps=partitions.slice(1,4),states=ps.flatMap(p=>masks.map(m=>({p,m}))),joint=new Map(),reduced=new Map();
 enumerate(24,3,w=>{adaptive++;record(joint,margins(states,w).join(),states.reduce((s,x,j)=>s+w[j]*value(x.p,x.m),0));});
 enumerate(8,3,w=>{const a=margins(masks.map(m=>({m})),w).join();const lo=masks.reduce((s,m)=>s+w[m]*Math.min(...ps.map(p=>value(p,m))),0),hi=masks.reduce((s,m)=>s+w[m]*Math.max(...ps.map(p=>value(p,m))),0);record(reduced,a,lo);record(reduced,a,hi);});
 for(const [k,v] of joint)eq(v,reduced.get(k));
 eq(joint.get("2,2,2"),[3,6]);eq(joint.size,64);
 return {fixed,checks,adaptive,jointMarginals:joint.size,exampleNumerators:joint.get("2,2,2"),denominator:3};
}
console.log(JSON.stringify(regression(),null,2));
