'use strict';
// Exact integer regression; no dependencies. Run with Node.js.
function regression(){
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 const D=4, P=[[3],[1,2]], pop=x=>((x&1)>0)+((x&2)>0);
 const metrics=[];for(let s=0;s<4;s++)for(const p of P)for(let k=1;k<=2;k++)metrics.push([s,p,k]);
 const vals=Array.from({length:16},(_,x)=>metrics.map(([s,p,k])=>{
   let u=((s&1)?x&3:0)|((s&2)?(x>>2)&3:0);
   return p.reduce((a,b)=>a+Math.min(k,pop(u&b)),0);
 }));
 const table=new Map();let distributions=0;
 const mass=Array(16).fill(0);
 function visit(i,left){
   if(i<15){for(let a=0;a<=left;a++){mass[i]=a;visit(i+1,left-a)}return;}
   mass[i]=left;distributions++;
   const marg=Array(4).fill(0), v=Array(metrics.length).fill(0);
   for(let x=0;x<16;x++)if(mass[x]){
     for(let j=0;j<4;j++)if(x&(1<<j))marg[j]+=mass[x];
     for(let j=0;j<v.length;j++)v[j]+=mass[x]*vals[x][j];
   }
   const key=marg.join(",");let entry=table.get(key);
   if(!entry){entry={marg,min:v.slice()};table.set(key,entry)}
   else for(let j=0;j<v.length;j++)entry.min[j]=Math.min(entry.min[j],v[j]);
 }
 visit(0,D);let endpointChecks=0, nestedChecks=0, submodChecks=0;
 for(const {marg,min} of table.values()){
   const nested=Array(metrics.length).fill(0);
   for(let t=0;t<D;t++){
     let mask=0;for(let j=0;j<4;j++)if(t<marg[j])mask|=1<<j;
     for(let j=0;j<nested.length;j++)nested[j]+=vals[mask][j];
   }
   for(let j=0;j<metrics.length;j++){
     const [s,p,k]=metrics[j];
     const r=[0,1].map(i=>Math.max(s&1?marg[i]:0,s&2?marg[i+2]:0));
     const f=p.reduce((a,b)=>a+r.filter((_,i)=>b&(1<<i)).sort((x,y)=>y-x).slice(0,k).reduce((x,y)=>x+y,0),0);
     assert(min[j]===f,"sharp endpoint");endpointChecks++;
     assert(nested[j]===f,"nested joint witness");nestedChecks++;
   }
   for(let j=0;j<4;j++){
     assert(min[4+j]+min[8+j]>=min[12+j]+min[j],"submodularity");submodChecks++;
   }
 }
 let greedyFailures=0;
 for(let M=2;M<=50;M++){
   const w=[[M,0],[0,M],[1,1]];
   const score=s=>Math.min(...[0,1].map(j=>w.reduce((a,x,i)=>a+((s&(1<<i))?x[j]:0),0)));
   let s=0;for(let t=0;t<2;t++){
     const choices=[0,1,2].filter(i=>!(s&(1<<i)));
     choices.sort((a,b)=>score(s|(1<<b))-score(s|(1<<a))||a-b);s|=1<<choices[0];
   }
   assert(score(s)===1 && Math.max(score(3),score(5),score(6))===M,"greedy counterexample");
   assert(score(1)+score(2)<score(3)+score(0),"robust objective not submodular");
   greedyFailures++;
 }
 return {distributions,marginalTuples:table.size,endpointChecks,nestedChecks,submodChecks,greedyFailures};
}
console.log(JSON.stringify(regression(), null, 2));
