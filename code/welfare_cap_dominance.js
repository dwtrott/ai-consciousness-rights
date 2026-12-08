// Node.js, no dependencies. All arithmetic in integer mass units.
function regression(){
 const n=4, N=4, M=1<<n, pop=m=>m.toString(2).replace(/0/g,"").length;
 const counts=Array(M).fill(0), groups=new Map();let visits=0;
 function visit(){
   visits++; const p=Array(n).fill(0), c=Array(n).fill(0);
   for(let m=0;m<M;m++){for(let i=0;i<n;i++)if(m&(1<<i))p[i]+=counts[m];for(let k=1;k<=n;k++)c[k-1]+=counts[m]*Math.min(k,pop(m));}
   const key=p.join(","), g=groups.get(key)||{p,lo:Array(n).fill(Infinity),hi:Array(n).fill(-Infinity)};
   for(let k=0;k<n;k++){g.lo[k]=Math.min(g.lo[k],c[k]);g.hi[k]=Math.max(g.hi[k],c[k]);} groups.set(key,g);
 }
 function enumerate(i,left){if(i===M-1){counts[i]=left;visit();return;} for(let a=0;a<=left;a++){counts[i]=a;enumerate(i+1,left-a);}}
 enumerate(0,N);
 let endpoints=0;
 for(const {p,lo,hi} of groups.values()){const s=[...p].sort((a,b)=>b-a);for(let k=1;k<=n;k++){if(lo[k-1]!==s.slice(0,k).reduce((a,b)=>a+b,0)||hi[k-1]!==Math.min(k*N,p.reduce((a,b)=>a+b,0)))throw Error("bound");endpoints+=2;}}
 // Verify the cap basis for all nonincreasing integer increments on a 1/4 grid.
 let shapes=0, identities=0;
 for(let b=0;b<=4;b++)for(let c=0;c<=b;c++)for(let d=0;d<=c;d++){
   const inc=[4,b,c,d,0];shapes++;
   for(let s=0;s<=4;s++){const direct=inc.slice(0,s).reduce((a,b)=>a+b,0);const cap=inc.slice(0,4).reduce((a,v,i)=>a+(v-inc[i+1])*Math.min(s,i+1),0);if(direct!==cap)throw Error("basis");identities++;}
 }
 const A=[0,4,0,6],B=[1,0,9,0];const diffs=[1,2,3].map(k=>A.reduce((a,v,s)=>a+(v-B[s])*Math.min(s,k),0));
 if(diffs.join(",")!=="1,-2,4")throw Error("reversal");
 return {visits,marginalTuples:groups.size,endpoints,shapes,identities,reversalNumerators:diffs,denominator:10};
}
console.log(JSON.stringify(regression(),null,2));
