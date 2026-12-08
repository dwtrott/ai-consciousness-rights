// Exact finite synthetic joint-mask verifier design regression. Node >=18; no dependencies.
function benchmark(){
 const assert=(v,m)=>{if(!v)throw Error(m)};
 const pop=n=>{let k=0;while(n){n&=n-1;k++}return k};
 const sub=(mask,fn)=>{let s=mask;while(true){fn(s);if(!s)break;s=(s-1)&mask}};
 const parity=(f,u,v)=>((f>>u)^(f>>v))&1;
 const sig=(f,edges)=>edges.reduce((s,[u,v],i)=>s|(parity(f,u,v)<<i),0);
 // Each map has a fixed predicate word and explicit maximal joint corruption masks.
 function rows(p){
  const m=p.edges.length,full=(1<<p.k)-1,rec=(1<<m)-1,R=new Set();
  for(let i=0;i<p.maps.length;i++)for(let j=i;j<p.maps.length;j++)
   for(let s=0;s<(1<<p.n);s++)if(parity(s,...p.target)){
    let cut=sig(s,p.edges);
    for(const a of p.maps[i].masks)for(const b of p.maps[j].masks){
     const u=a|b;if(cut&(rec^ (u&rec)))continue;
     R.add((p.maps[i].word^p.maps[j].word)&(full^((u>>m)&full)));
    }
   }
  return [...R];
 }
 function oracle(p,S){
  const m=p.edges.length,keep=((1<<m)-1)|(S<<m),states=new Map();
  for(const {word,masks} of p.maps)for(let f=0;f<(1<<p.n);f++){
   let x=(sig(f,p.edges)|(word<<m))&keep,h=1<<parity(f,...p.target);
   for(const mask of masks)sub(mask&keep,e=>{let y=x^e;states.set(y,(states.get(y)||0)|h)});
  }
  return {ambiguous:[...states.values()].filter(v=>v===3).length,feasible:states.size};
 }
 const cost=(S,c)=>c.reduce((a,v,j)=>a+((S>>j&1)?v:0),0);
 const covers=(R,S)=>R.every(r=>r&S);
 function exact(p,R,allow=()=>true){
  let best=null;for(let S=0;S<(1<<p.k);S++)if(allow(S)&&covers(R,S)&&(best===null||cost(S,p.cost)<cost(best,p.cost)))best=S;
  return best;
 }
 function greedy(p,R){
  let S=0,remaining=R.slice();
  while(remaining.length){
   let best=-1,gain=0;
   for(let j=0;j<p.k;j++)if(!(S>>j&1)){
    let g=remaining.filter(r=>r>>j&1).length;
    if(g*p.cost[best]>gain*p.cost[j]||best<0&&g>0){best=j;gain=g}
   }
   if(best<0)return null;S|=1<<best;remaining=remaining.filter(r=>!(r>>best&1));
  }return S;
 }
 const m=4,k=5;
 const masks=(rec,att)=>rec.flatMap(r=>att.map(a=>r|(a<<m)));
 const fixture={n:2,edges:[[0,1],[0,1],[0,1],[0,1]],target:[0,1],k,cost:[1,1,1,4,5],maps:[
 {word:0,masks:masks([0,3,4,8],[0,7,8,16])},
 {word:31,masks:masks([0,1,2,12],[0,7,8,16])}
 ]};
 let R=rows(fixture),opt=exact(fixture,R),cheap=oracle(fixture,7),robust=oracle(fixture,opt);
 assert(cost(opt,fixture.cost)===10&&cheap.ambiguous>0&&robust.ambiguous===0,"fixture");
 assert(exact(fixture,R,S=>(S&24)!==24)===null,"privacy");
 let seed=20261208;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
 let checks=0,feasible=0,infeasible=0,greedySuboptimal=0,largestRatio=0;
 for(let t=0;t<256;t++){
  let p={n:3,edges:[[0,1],[1,2],[0,2],[0,1]],target:[0,1],k:5,cost:Array.from({length:5},()=>1+rnd(8)),maps:[]};
  for(let i=0;i<3;i++){let word=rnd(32),ms=[0];for(let j=0;j<3;j++){let a=rnd(16),b=rnd(32);if(t%4===0)a&=3;if(t%4===1)b&=3;if(t%4===2)a=0;ms.push(a|(b<<4))}p.maps.push({word,masks:ms})}
  let r=rows(p),o=exact(p,r),g=greedy(p,r),oracleBest=null;
  for(let S=0;S<32;S++){let pass=oracle(p,S).ambiguous===0;assert(pass===covers(r,S),"criterion");checks++;if(pass&&(oracleBest===null||cost(S,p.cost)<cost(oracleBest,p.cost)))oracleBest=S}
  assert(o===oracleBest,"optimality");assert((g===null)===(o===null),"greedy feasibility");
  if(o===null)infeasible++;else{feasible++;let co=cost(o,p.cost),cg=cost(g,p.cost);assert(cg>=co,"cost");if(cg>co)greedySuboptimal++;if(co)largestRatio=Math.max(largestRatio,cg/co)}
 }
 return {fixture:{rows:R,opt,cost:cost(opt,fixture.cost),cheap,robust,privacyFeasible:false},checks,feasible,infeasible,greedySuboptimal,largestRatio};
}
console.log(JSON.stringify(benchmark(),null,2));
