'use strict';
// Synthetic finite reconciliation audit. Node >=18; no dependencies.
function audit(){
const assert=(x,m)=>{if(!x)throw Error(m)};
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const layer=(r,k)=>Array.from({length:1<<r},(_,i)=>i).filter(x=>pc(x)===k);
let states=0, branches=0, transcripts=0, schedules=0;
function adaptive(r,H,menus,q,b,e){
 const memo=new Map();
 function f(c,ms,t,z){
  const key=c.join(',')+'|'+ms.join(',')+'|'+t+'|'+z;
  if(memo.has(key))return memo.get(key);
  states++;
  let u=0;for(let i=0;i<H.length;i++)if(c[i]<=b)u|=H[i];
  let best=r-pc(u);
  if(best===r-pc(H[0])||!t||!ms.length){memo.set(key,best);return best}
  for(let d=0;d<ms.length;d++){
   if(d&&ms[d]===ms[d-1])continue;
   const rest=ms.slice(0,d).concat(ms.slice(d+1));
   for(let j=0;j<r;j++)if(ms[d]>>j&1){
    let worst=r;
    for(let v=0;v<2;v++){
     const next=c.map((x,i)=>Math.min(b+1,x+Number(((H[i]>>j)&1)!==v)));
     if(next.some(x=>x<=b)){branches++;worst=Math.min(worst,f(next,rest,t-1,z))}
    }
    if(z){branches++;worst=Math.min(worst,f(c,rest,t-1,z-1))}
    best=Math.max(best,worst);
   }
  }
  memo.set(key,best);return best;
 }
 return f(H.map(()=>0),menus.slice().sort((a,b)=>a-b),q,e);
}
// Independent static reference: enumerate ordered menu assignments, then enumerate all
// feasible answer strings for each actual history by choosing discrepant and erased slots.
// Union actual histories by transcript rather than using the adaptive recurrence.
function staticOracle(r,H,menus,q,b,e){
 let best=0;const seen=new Set();
 function evalSchedule(js){
  const key=js.slice().sort((a,b)=>a-b).join(',');
  if(seen.has(key))return;seen.add(key);schedules++;
  const by=new Map();
  for(const h of H){
   function replies(i,bb,ee,s){
    if(i===js.length){transcripts++;by.set(s,(by.get(s)||0)|h);return}
    const truth=(h>>js[i])&1;
    replies(i+1,bb,ee,s+truth);
    if(bb)replies(i+1,bb-1,ee,s+(1-truth));
    if(ee)replies(i+1,bb,ee-1,s+'?');
   }
   replies(0,b,e,'');
  }
  best=Math.max(best,Math.min(...Array.from(by.values(),u=>r-pc(u))));
 }
 function select(ms,js){
  evalSchedule(js);if(js.length===q)return;
  for(let d=0;d<ms.length;d++){if(d&&ms[d]===ms[d-1])continue;
   for(let j=0;j<r;j++)if(ms[d]>>j&1)select(ms.slice(0,d).concat(ms.slice(d+1)),js.concat(j));
  }
 }
 select(menus.slice().sort((a,b)=>a-b),[]);return best;
}
let formulaChecks=0, compareChecks=0, weightChecks=0;
for(let r=2;r<=6;r++)for(let k=1;k<r;k++)for(let e=0;e<=1;e++)for(let q=0;q<=r+1;q++){
 const m=Math.max(0,q-e), expected=m>=r-1?r-k:Math.max(0,m-k+1);
 const a=adaptive(r,layer(r,k),Array(q).fill((1<<r)-1),q,0,e);
 assert(a===expected,`erasure ${r},${k},${q},${e}: ${a} vs ${expected}`);formulaChecks++;
}
for(let r=2;r<=5;r++)for(let b=0;b<=1;b++)for(let e=0;e<=1;e++){
 const D=2*b+e+1, minQ=r*Math.floor(D/2)+(D%2?r-1:0);
 let found=Infinity;
 function weights(w,left){
  if(w.length===r){if(left)return;weightChecks++;
   const sorted=w.slice().sort((a,b)=>a-b);
   if(sorted[0]+sorted[1]>=D)found=Math.min(found,w.reduce((x,y)=>x+y,0));return}
  for(let i=0;i<=left;i++)weights(w.concat(i),left-i);
 }
 for(let q=0;q<=minQ;q++)weights([],q);
 assert(found===minQ,`static ${r},${b},${e}`);
}
const examples=[];
for(let q=0;q<=5;q++)for(let b=0;b<=1;b++)for(let e=0;e<=1;e++){
 let H=layer(3,1),ms=Array(q).fill(7);
 const a=adaptive(3,H,ms,q,b,e),s=staticOracle(3,H,ms,q,b,e);
 assert(a>=s,'static dominates adaptive');compareChecks++;
 if(b===1)examples.push({q,b,e,adaptive:a,static:s});
 const full=q>=3*Math.floor((2*b+e+1)/2)+((2*b+e+1)%2?2:0);
 assert((s===2)===full,'static distance formula');
}
const H=[3,6,9,17],ms=[31,31];
const a=adaptive(5,H,ms,2,0,0),s=staticOracle(5,H,ms,2,0,0);
assert(a===3&&s===2,'adaptive advantage fixture');compareChecks++;
// Two forbidden labels: even unlimited permitted coordinates cannot distinguish their swap.
assert(adaptive(4,[3,5],Array(4).fill(9),4,0,0)===1,'forbidden swap');
assert(adaptive(4,[3,5],Array(4).fill(15),4,0,0)===2,'authorized alternative');
return {formulaChecks,compareChecks,weightChecks,states,branches,schedules,transcripts,examples,restrictedCell:{adaptive:a,static:s}};
}
console.log(JSON.stringify(audit(),null,2));
