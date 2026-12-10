// Confidential appeal marker frontier: exact finite rational checks. Node.js, no dependencies.
function main(){
 const N=6, byQ=Array.from({length:N+1},()=>[]);
 // All masses are integers in units of 1/N. A state has primary successes p,
 // actual appeals x, successful actual appeals y, and dummy-marker cap d.
 for(let p=0;p<=N;p++)for(let x=0;x<=N-p;x++)for(let y=0;y<=x;y++)for(let d=0;d<=N;d++){
   let q=p+y, feasible=new Set();
   // Independently enumerate dummy successes and dummy failures, and record
   // the complete public four-atom distribution (marker, final status).
   for(let s=0;s<=p;s++)for(let f=0;f<=N-p-x;f++)if(s+f<=d){
     const atoms=[y+s,q-y-s,x-y+f,N-q-(x-y+f)];
     if(atoms.some(v=>v<0)||atoms.reduce((a,b)=>a+b,0)!==N)throw Error("bad atoms");
     feasible.add(atoms.join(","));
   }
   byQ[q].push({p,x,y,d,q,feasible});
 }
 let comparisons=0, feasiblePairs=0, impossible=0, strict=0, maxExcess=0;
 function check(gs){
   const q=gs[0].q, u=Math.max(...gs.map(g=>g.y)),v=Math.max(...gs.map(g=>g.x-g.y)),R=u+v;
   const prediction=gs.every(g=>R<=g.x+g.d)?R:Infinity;
   let oracle=Infinity;
   for(const key of gs[0].feasible)if(gs.every(g=>g.feasible.has(key))){
     const a=key.split(",").map(Number);
     oracle=Math.min(oracle,a[0]+a[2]);
   }
   if(oracle!==prediction)throw Error(JSON.stringify({gs,prediction,oracle,q,u,v}));
   comparisons++;
   if(oracle===Infinity)impossible++;else{
     feasiblePairs++;
     const excess=oracle-Math.max(...gs.map(g=>g.x));
     if(excess>0)strict++;
     maxExcess=Math.max(maxExcess,excess);
   }
 }
 for(const states of byQ)for(let i=0;i<states.length;i++)for(let j=i;j<states.length;j++)check([states[i],states[j]]);
 // Seeded multi-category checks, independent of pairwise enumeration.
 let seed=173;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
 const pairComparisons=comparisons;
 for(let i=0;i<5000;i++){const gs=byQ[rand(N+1)],count=3+rand(3);check(Array.from({length:count},()=>gs[rand(gs.length)]));}
 // Exact tenths fixture: primary p=.2,.5, appeals x=.4,.2, successful y=.4,.1.
 // u=.4, v=.1, common marker=.5, dummy masses=.1,.3.
 const fixture=[{p:2,x:4,y:4,d:1},{p:5,x:2,y:1,d:3}];
 const u=Math.max(...fixture.map(g=>g.y)),v=Math.max(...fixture.map(g=>g.x-g.y));
 if(u!==4||v!==1||fixture.some(g=>u+v-g.x>g.d))throw Error("fixture");
 if(u+v<=Math.max(...fixture.map(g=>g.x)))throw Error("strict fixture");
 return {denominator:N,states:byQ.reduce((n,a)=>n+a.length,0),pairComparisons,multiComparisons:comparisons-pairComparisons,comparisons,feasible:feasiblePairs,impossible,strict,maxExcessUnits:maxExcess,fixture:{u,v,marker:u+v,dummy:fixture.map(g=>u+v-g.x)},assertionFailures:0};
}
console.log(JSON.stringify(main(), null, 2));
