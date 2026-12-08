// Uncertain provenance regression; Node >=18, no dependencies.
// All counts and decisions are exact small bit-mask operations.
function benchmark(){
 const assert=(v,msg)=>{if(!v)throw Error(msg)};
 const parity=(f,u,v)=>((f>>u)^(f>>v))&1;
 const signature=(f,edges)=>edges.reduce((s,[u,v],i)=>s|(parity(f,u,v)<<i),0);
 function partitions(n){
   let out=[];function rec(i,p){if(i===n){out.push(p);return}
     for(let j=0;j<p.length;j++)rec(i+1,p.map((m,k)=>k===j?m|(1<<i):m));
     rec(i+1,[...p,1<<i]);
   }rec(0,[]);return out;
 }
 function masks(dom,b){let a=new Set([0]);for(let i=0;i<b;i++){let next=new Set(a);for(let m of a)for(let d of dom)next.add(m|d);a=next}return [...a]}
 function disconnected(edges,deleted,u,v){let reach=1<<u;for(let k=0;k<edges.length;k++){for(let i=0;i<edges.length;i++){let [a,b]=edges[i];if(!(deleted>>i&1)&&((reach>>a&1)||(reach>>b&1)))reach|=(1<<a)|(1<<b)}}return !(reach>>v&1)}
 function conflict(edges,A,B,u,v){return A.some(a=>B.some(b=>disconnected(edges,a|b,u,v)))}
 // Independently enumerate the actual possible observed words by toggling
 // every subset of every allowed fault mask, rather than using graph cuts.
 function transcripts(edges,allowed,u,v,n){
   let out=Array(2**edges.length).fill(0);
   for(let f=0;f<2**(n-1);f++){let s=signature(f,edges),bit=1<<parity(f,u,v);
     for(let m of allowed){let q=m;while(true){out[s^q]|=bit;if(q===0)break;q=(q-1)&m}}
   }return out;
 }
 const disagree=(a,b)=>!!(((a&1)&&(b&2))||((a&2)&&(b&1)));
 function compatible(A,B){return !A.some((a,y)=>disagree(a,B[y]))}
 function chromatic(adj){
   if(adj.some((a,i)=>a[i]))return null;
   for(let k=1;k<=adj.length;k++){let c=Array(adj.length).fill(-1);
     function rec(i){if(i===adj.length)return true;
       for(let j=0;j<k;j++){if(c.slice(0,i).some((v,h)=>v===j&&adj[i][h]))continue;c[i]=j;if(rec(i+1))return true;c[i]=-1}return false}
     if(rec(0))return {k,colors:c};
   }throw Error("coloring");
 }
 let E=[];for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)E.push([u,v]);
 let graphs=[];for(let m=0;m<64;m++){let e=E.filter((_,i)=>m>>i&1);if(e.length===4)graphs.push(e)}
 graphs.push([[0,1],[0,1],[0,1],[0,1]]);
 let maps=partitions(4).flatMap(d=>[0,1,2].map(b=>({d,b,M:masks(d,b)})));
 let pairChecks=0,transcriptChecks=0,crossUnsafe=0,bothSafe=0,distinctSafe=0,unsafeDistinct=0;
 for(let edges of graphs)for(let [u,v] of E){
   let Y=maps.map(m=>transcripts(edges,m.M,u,v,4));
   let self=Y.map(y=>compatible(y,y));
   for(let i=0;i<maps.length;i++)for(let j=0;j<maps.length;j++){
     let bad=conflict(edges,maps[i].M,maps[j].M,u,v), actual=!compatible(Y[i],Y[j]);
     assert(bad===actual,"cross map cut equivalence");
     pairChecks++;transcriptChecks+=Y[i].length;
     if(self[i]&&self[j]){bothSafe++;if(bad)crossUnsafe++;if(i!==j){distinctSafe++;if(bad)unsafeDistinct++}}
   }
 }
 let e4=graphs.at(-1), a=masks([3,4,8],1),b=masks([1,2,12],1);
 let ya=transcripts(e4,a,0,1,4),yb=transcripts(e4,b,0,1,4);
 assert(compatible(ya,ya)&&compatible(yb,yb)&&!compatible(ya,yb),"four record counterexample");
 assert(ya[3]===1&&yb[3]===2,"explicit conflicting transcript");
 let e6=Array.from({length:6},()=>[0,1]), ds=[[60,1,2],[51,4,8],[15,16,32]];
 let ms=ds.map(d=>masks(d,1)), ys=ms.map(m=>transcripts(e6,m,0,1,4));
 let adj=ms.map(a=>ms.map(b=>conflict(e6,a,b,0,1)));
 assert(adj.every((a,i)=>a.every((v,j)=>v===(i!==j))),"triangle");
 assert(adj.every((a,i)=>a.every((v,j)=>v===!compatible(ys[i],ys[j]))),"triangle transcripts");
 let color=chromatic(adj);assert(color.k===3,"three messages required");
 // Test true overlap and unequal budgets; one map has a trusted record.
 let overlap=[masks([3,6],1),masks([1,2,4,8],2),masks([3,12,5],1)];
 let overlappingChecks=0;
 for(let a of overlap)for(let b of overlap)for(let [u,v] of E){
   assert(conflict(e4,a,b,u,v)===!compatible(transcripts(e4,a,u,v,4),transcripts(e4,b,u,v,4)),"overlap");
   overlappingChecks++;
 }
 let global=masks([15],1);assert(chromatic([[conflict(e4,global,global,0,1)]])===null,"self conflict cannot be repaired by map-only disclosure");
 return {graphs:graphs.length,maps:maps.length,pairChecks,transcriptChecks,bothSafe,crossUnsafe,distinctSafe,unsafeDistinct,overlappingChecks,triangle:adj,minimumMessages:color.k,explicitTranscript:3};
}
console.log(JSON.stringify(benchmark(),null,2));
