// Shared provenance fault model; Node >=18, no dependencies.
// Tiny exact regression; bit masks limit the fixture size, not the theorem.
function benchmark(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const pc=x=>{let k=0;while(x){x&=x-1;k++}return k};
 const edges=[];for(let u=0;u<4;u++)for(let v=u+1;v<4;v++)edges.push([u,v]);
 const parity=(f,u,v)=>((f>>u)^(f>>v))&1;
 const sig=(f,es)=>es.reduce((a,[u,v],i)=>a|(parity(f,u,v)<<i),0);
 function masks(dom,b){const a=[];for(let f=0;f<2**dom.length;f++)if(pc(f)<=b)a.push(dom.reduce((m,d,i)=>m|((f>>i&1)?d:0),0));return [...new Set(a)]}
 const covered=(d,ms)=>ms.some(m=>(d&~m)===0);
 function connected(es,deleted,u,v){let reach=1<<u;for(let i=0;i<es.length+1;i++){let old=reach;es.forEach(([a,b],j)=>{if(!(deleted>>j&1)&&((reach>>a&1)||(reach>>b&1)))reach|=(1<<a)|(1<<b)});if(old===reach)break}return !!(reach>>v&1)}
 function distance(es,dom,u,v,n){for(let k=0;k<=dom.length;k++)if(masks(dom,k).some(m=>!connected(es,m,u,v)))return k;return Infinity}
 function interval(es,dom,y,b,n,targets){let lo=Infinity,hi=-Infinity,count=0;let ms=masks(dom,b);for(let f=0;f<2**(n-1);f++){if(!covered(sig(f,es)^y,ms))continue;let d=targets.reduce((a,[u,v,w])=>a+w*parity(f,u,v),0);lo=Math.min(lo,d);hi=Math.max(hi,d);count++}return count?{lo,hi,count}:null}
 let designs=0,transcripts=0,ambiguous=0,infeasible=0,robust=[0,0,0],naiveFalse=[0,0,0];
 // Each of six edges absent or assigned one of three disjoint fault labels.
 for(let a=0;a<4**6;a++){
  let es=[],dom=[0,0,0];for(let i=0;i<6;i++){let d=(a>>(2*i))&3;if(d){dom[d-1]|=1<<es.length;es.push(edges[i])}}
  const ss=Array.from({length:8},(_,f)=>sig(f,es));
  const ms=[0,1,2].map(b=>masks(dom,b));
  const feasible=ms.map(m=>Array.from({length:2**es.length},(_,y)=>ss.map(s=>covered(s^y,m))));
  for(let [u,v] of edges){
   const d=distance(es,dom,u,v,4);
   const raw=distance(es,es.map((_,i)=>1<<i),u,v,4);
   for(let b=0;b<=2;b++){
    designs++;let bad=false;
    for(const fs of feasible[b]){
     transcripts++;let z=false,o=false;fs.forEach((ok,f)=>{if(ok){if(parity(f,u,v))o=true;else z=true}});
     if(z&&o){bad=true;ambiguous++}if(!z&&!o)infeasible++;
    }
    assert(bad===(d<=2*b),"domain deletion equivalence");
    if(!bad)robust[b]++;if(raw>2*b&&bad)naiveFalse[b]++;
   }
  }
 }
 const parallel=[[0,1],[0,1],[0,1]];
 const same=interval(parallel,[7],7,1,2,[[0,1,1]]);
 const distinct=interval(parallel,[1,2,4],7,1,2,[[0,1,1]]);
 const overlap=interval(parallel,[1,2,4,7],7,1,2,[[0,1,1]]);
 assert(same.lo===0&&same.hi===1&&distinct.lo===1&&distinct.hi===1&&overlap.lo===0,"common-mode fixtures");
 // Six two-edge routes with every pair of four labels; min label cut=3,
 // but no three label-disjoint routes exist. Labels form a partition.
 let routes=[],d4=[0,0,0,0],pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let v=pairs.length+2;pairs.push((1<<i)|(1<<j));d4[i]|=1<<routes.length;routes.push([0,v]);d4[j]|=1<<routes.length;routes.push([v,1])}
 let maxPack=0;for(let m=0;m<64;m++){let used=0,ok=true;pairs.forEach((p,i)=>{if(m>>i&1){if(p&used)ok=false;used|=p}});if(ok)maxPack=Math.max(maxPack,pc(m))}
 let routeDistance=distance(routes,d4,0,1,8);
 assert(routeDistance===3&&maxPack===2,"path packing gap");
 // One existing A record, candidate repeated A, B,C,D; costs 1,2,3,5.
 let best=Infinity,plans=[];for(let m=0;m<16;m++){let es=[[0,1]],ds=[1,0,0,0],cost=0;[0,1,2,3].forEach((d,i)=>{if(m>>i&1){ds[d]|=1<<es.length;es.push([0,1]);cost+=[1,2,3,5][i]}});if(distance(es,ds,0,1,2)>2){if(cost<best){best=cost;plans=[]}if(cost===best)plans.push(m)}}
 assert(best===5&&plans.length===1&&plans[0]===6,"least-cost augmentation");
 // Overlapping domain cover: two domains together cover all three records.
 assert(distance(parallel,[3,6],0,1,2)===2,"overlap union not label counting");
 return {designs,transcripts,ambiguous,infeasible,robust,naiveFalse,same,distinct,overlap,routeDistance,maxPack,best,plans};
}
console.log(JSON.stringify(benchmark(),null,2));
