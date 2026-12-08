// Deterministic bounded-error audit certificates; Node >=18, no dependencies.
function benchmark(){
const assert=(v,s)=>{if(!v)throw Error(s)};
const pc=n=>{let c=0;while(n){n&=n-1;c++}return c};
const edges=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)edges.push([i,j]);
const parity=(f,u,v)=>((f>>u)^(f>>v))&1;
const signature=(f,es)=>es.reduce((s,[u,v],i)=>s|(parity(f,u,v)<<i),0);
const cuts=Array.from({length:8},(_,f)=>signature(f,edges));
let designs=0, transcripts=0, feasible=0, ambiguous=0,infeasible=0, targetOnly=[0,0,0], robust=[0,0,0], nontrivial=0;
for(let A=0;A<64;A++)for(let T=1;T<64;T++){
 const zero=cuts.filter(c=>!(c&T)),one=cuts.filter(c=>c&T);
 const d=Math.min(...one.map(c=>pc(c&A)));
 const cross=Math.min(...zero.flatMap(x=>one.map(y=>pc((x^y)&A))));
 assert(d===cross,"cross-distance/mincut");
 const full=Math.min(...cuts.slice(1).map(c=>pc(c&A)));
 for(let b=0;b<=2;b++){
  designs++;let bad=false;
  for(let y=0;y<64;y++)if(!(y&~A)){
   transcripts++;
   const z=zero.some(c=>pc((c^y)&A)<=b);
   const o=one.some(c=>pc((c^y)&A)<=b);
   if(z||o)feasible++;else infeasible++;
   if(z&&o){bad=true;ambiguous++}
  }
  assert(bad===(d<=2*b),"sharp uniform sign criterion");
  if(!bad){robust[b]++;if(full<=2*b)targetOnly[b]++}
 }
 nontrivial++;
}
// Exact score extrema, not just sign, with repeated records.
function interval(n,records,pairs,b){
 let low=Infinity,high=-Infinity,count=0;
 for(let f=0;f<2**(n-1);f++){
  const errors=records.reduce((s,[u,v,y])=>s+(parity(f,u,v)!==y),0);
  if(errors>b)continue;
  const score=pairs.reduce((s,[u,v,w])=>s+w*parity(f,u,v),0);
  low=Math.min(low,score);high=Math.max(high,score);count++;
 }
 return count?{low,high,count}:null;
}
const target=[[0,1,1],[1,0,1],[2,2,1],[3,3,1]];
const two=[[0,1,1],[0,2,0],[2,1,0]]; // disagreeing paths: two disjoint routes
const three=[[0,1,1],[0,2,0],[2,1,0],[0,3,0],[3,1,1]];
const first=interval(4,two,target,1),second=interval(4,three,target,1);
assert(first.low===0&&first.high===2,"two routes ambiguous");
assert(second.low===2&&second.high===2,"three routes robust");
assert(interval(3,[[0,1,0],[1,2,0],[0,2,1]],[],0)===null,"conflict retained");
const weightFixture=interval(4,[[0,1,1],[0,1,1],[0,1,0]],[[0,1,2],[2,3,5]],1);
assert(weightFixture.low===2&&weightFixture.high===7,"weighted partial identification");
// Cheapest additions to the initial path 0-2-1, one record per pair, four vertices.
const init=[[0,2],[2,1]], allowed=[[0,1],[0,3],[3,1],[2,3]];
let minAdd=Infinity,plans=[];
for(let m=0;m<2**allowed.length;m++){
 const extra=allowed.filter((_,i)=>(m>>i)&1),a=[...init,...extra];
 const d=Math.min(...Array.from({length:8},(_,f)=>f).filter(f=>parity(f,0,1)).map(f=>pc(signature(f,a))));
 if(d>=3){if(extra.length<minAdd){minAdd=extra.length;plans=[]}if(extra.length===minAdd)plans.push(extra)}
}
assert(minAdd===3&&plans.length===1,"targeted design");
return {nontrivial,designs,transcripts,feasible,infeasible,ambiguous,robust,targetOnly,first,second,weightFixture,minAdd,plans};
}
console.log(JSON.stringify(benchmark(),null,2));
