// Exact enumeration of mixtures of 16 binary response types.
// Order: (M=0,T=0), (M=1,T=0), (M=0,T=1), (M=1,T=1).
function check() {
 const report=[];
 const types=Array.from({length:16},(_,k)=>Array.from({length:4},(_,j)=>(k>>j)&1));
 const isSensitive=t=>Number(t[0]!==t[1]||t[2]!==t[3]);
 const bounds=(a,n)=>[Math.max(Math.abs(a[0]-a[1]),Math.abs(a[2]-a[3])),Math.min(n,Math.min(a[0]+a[1],2*n-a[0]-a[1])+Math.min(a[2]+a[3],2*n-a[2]-a[3]))];
 for(const n of [4,6]){
  const groups=new Map();let mixtures=0;
  function enumerate(start,left,a,s){
   if(!left){mixtures++;const k=a.join(",");const old=groups.get(k)||[Infinity,-Infinity];groups.set(k,[Math.min(old[0],s),Math.max(old[1],s)]);return;}
   for(let i=start;i<types.length;i++)enumerate(i,left-1,a.map((v,j)=>v+types[i][j]),s+isSensitive(types[i]));
  }
  enumerate(0,n,[0,0,0,0],0);
  if(groups.size!==(n+1)**4)throw Error("missing marginal tuples");
  for(const [k,v] of groups){const b=bounds(k.split(",").map(Number),n);if(v[0]!==b[0]||v[1]!==b[1])throw Error(k);}
  report.push({n,mixtures,marginalTuples:groups.size,status:"sharp bounds passed"});
 }
 for(const a of [[5,5,5,5],[1,7,2,8],[1,2,8,9],[0,0,10,10]]) report.push({tenths:a,bounds:bounds(a,10)});
 return report;
}
console.log(JSON.stringify(check(),null,2));
