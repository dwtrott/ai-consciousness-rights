// Exact finite synthetic benchmark; Node >=18, no dependencies.
function run(){
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const subsets=m=>{let a=[];for(let s=m;;s=(s-1)&m){a.push(s);if(!s)return a}};
const inf=Infinity;
// Each row is a complete feasible received transcript and operational label.
// A single joint fault mask is chosen per world, not independently at each query.
function build(words,masks,m,k){
 const groups=Array.from({length:1<<m},()=>new Map());
 for(let i=0;i<words.length;i++)for(let h=0;h<2;h++){
  const intended=(h?((1<<m)-1):0)|(words[i]<<m);
  for(const mask of masks[i])for(const flip of subsets(mask)){
   const z=intended^flip,y=z&((1<<m)-1),p=z>>m;
   groups[y].set(2*p+h,{p,h});
  }
 }
 return groups.map(g=>[...g.values()]);
}
function solve(rows,cost,forbidden){
 const k=cost.length, all=(1<<k)-1;
 const legal=s=>forbidden.every(f=>(s&f)!==f);
 const pure=F=>F.every(w=>w.h===F[0].h);
 const price=s=>cost.reduce((v,c,j)=>v+((s>>j)&1)*c,0);
 const memo=new Map();
 function dp(S,z){
  const key=S+":"+z;if(memo.has(key))return memo.get(key);
  const F=rows.filter(w=>(w.p&S)===z);
  if(!F.length||pure(F))return {v:0,j:-1};
  let best={v:inf,j:-1};
  for(let j=0;j<k;j++){
   const b=1<<j;if((S&b)||!legal(S|b))continue;
   const v=cost[j]+Math.max(dp(S|b,z).v,dp(S|b,z|b).v);
   if(v<best.v)best={v,j};
  }
  memo.set(key,best);return best;
 }
 // Independent fixed-batch check via pairwise distinctions.
 let fixed=inf;
 for(let S=0;S<=all;S++)if(legal(S)&&rows.every(a=>rows.every(b=>a.h===b.h||((a.p^b.p)&S)!==0)))fixed=Math.min(fixed,price(S));
 const opt=dp(0,0).v;
 // Independent exhaustive enumeration of query trees on explicit row subsets, no memoization.
 function oracle(F,S){
  if(!F.length||pure(F))return 0;
  let best=inf;
  for(let j=0;j<k;j++){
   const bit=1<<j;if((S&bit)||!legal(S|bit))continue;
   const a=F.filter(w=>!(w.p&bit)),b=F.filter(w=>w.p&bit);
   if(!a.length||!b.length)continue; // no information; positive cost and downward authorization
   best=Math.min(best,cost[j]+Math.max(oracle(a,S|bit),oracle(b,S|bit)));
  }
  return best;
 }
 assert(opt===oracle(rows,0),"tree oracle mismatch");
 assert(opt<=fixed,"adaptive worse than fixed");
 if(Number.isFinite(opt)){
  let worst=0;
  for(const w of rows){
   let S=0,z=0,c=0;
   while(true){
    const {j}=dp(S,z);
    if(j<0){const F=rows.filter(a=>(a.p&S)===z);assert(F.every(a=>a.h===w.h),"wrong leaf");break}
    const b=1<<j;assert(!(S&b)&&legal(S|b),"illegal acquisition");S|=b;z|=w.p&b;c+=cost[j];
   }
   worst=Math.max(worst,c);
  }
  assert(worst===opt,"policy cost mismatch");
 }
 return {adaptive:opt,fixed,first:dp(0,0).j};
}
const words=[0,2,1,5], rec=[[0,3,4,8],[0,1,2,12],[0,3,4,8],[0,1,2,12]];
const shared=rec.map(a=>[...a,16,32,64]);
const separate=rec.map(a=>a.flatMap(x=>[x,x|16]));
function assess(masks,forbidden,cost=[1,4,4]){
 const rows=build(words,masks,4,3), vals=rows.map(F=>solve(F,cost,forbidden));
 return {adaptive:Math.max(...vals.map(x=>x.adaptive)),fixed:Math.max(...vals.map(x=>x.fixed)),ambiguous:rows.filter(F=>F.some(x=>x.h===0)&&F.some(x=>x.h===1)).length,at1100:vals[3]};
}
const fixture={truthful:assess(rec,[]),truthfulPrivate:assess(rec,[6]),shared:assess(shared,[]),sharedPrivate:assess(shared,[6]),separateGate:assess(separate,[]),separatePrivate:assess(separate,[6])};
for(const k of ["truthful","shared"]){assert(fixture[k].adaptive===5&&fixture[k].fixed===8,k)}
for(const k of ["truthfulPrivate","sharedPrivate"]){assert(fixture[k].adaptive===5&&fixture[k].fixed===inf,k)}
assert(fixture.separateGate.adaptive===8&&fixture.separateGate.fixed===8,"separate");
assert(fixture.separatePrivate.adaptive===inf&&fixture.separatePrivate.fixed===inf,"separate private");
let seed=20261208;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
let stats={configs:256,baseTranscripts:0,adaptiveFeasible:0,fixedFeasible:0,strictFinite:0,adaptiveOnly:0,bothImpossible:0};
for(let i=0;i<stats.configs;i++){
 const w=Array.from({length:4},()=>rnd(8));
 const masks=w.map(()=>[0,...Array.from({length:3},()=>rnd(128))]);
 // Some structured fixtures ensure the randomized benchmark also includes nontrivial feasible cases.
 const model=i%4===0?rec:i%4===1?shared:masks;
 const labels=i%4<2?words:w;
 const cost=Array.from({length:3},()=>1+rnd(6)), forbid=i%3===0?[6]:[];
 const vals=build(labels,model,4,3).map(F=>solve(F,cost,forbid));
 stats.baseTranscripts+=vals.length;
 const a=Math.max(...vals.map(x=>x.adaptive)),f=Math.max(...vals.map(x=>x.fixed));
 if(Number.isFinite(a))stats.adaptiveFeasible++;
 if(Number.isFinite(f))stats.fixedFeasible++;
 if(a<f&&Number.isFinite(f))stats.strictFinite++;
 if(Number.isFinite(a)&&!Number.isFinite(f))stats.adaptiveOnly++;
 if(!Number.isFinite(a))stats.bothImpossible++;
}
return {fixture,stats};
}
console.log(JSON.stringify(run(), (_k,v)=>v===Infinity?'infeasible':v, 2));
