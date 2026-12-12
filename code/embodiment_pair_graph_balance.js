// Synthetic exact small-integer regression; Node >=18, no dependencies.
const run = function run(){
  const assert=(x,m)=>{if(!x)throw Error(m)};
  const choose2=x=>x*(x-1)/2,choose3=x=>x*(x-1)*(x-2)/6;
  const bal=(s,n)=>{let q=Math.floor(s/n),r=s%n;return n*choose2(q)+r*q};
  const G=(c,d)=>bal(2*c,d)+(d-4)*bal(c,choose2(d));
  const mixed=(c,d)=>bal(c*(d-2)+choose2(d-3),choose3(d));
  const edges=d=>{let a=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)a.push([i,j]);return a};
  const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
  const masks=(d,k)=>Array.from({length:1<<d},(_,i)=>i).filter(i=>pop(i)===k);
  function construct(c,d){let es=edges(d),E=es.length,q=Math.floor(c/E),r=c%E, a=Array.from({length:d},()=>Array(d).fill(0)),deg=Array(d).fill(0);
    for(let i=0;i<r;i++){let [u,v]=es[i];a[u][v]=a[v][u]=1;deg[u]++;deg[v]++}
    for(;;){let u=deg.indexOf(Math.max(...deg)),v=deg.indexOf(Math.min(...deg));if(deg[u]-deg[v]<=1)break;let w=deg.findIndex((_,w)=>w!==u&&w!==v&&a[u][w]&&!a[v][w]);assert(w>=0,"switch exists");a[u][w]=a[w][u]=0;a[v][w]=a[w][v]=1;deg[u]--;deg[v]++}
    return es.map(([u,v])=>q+a[u][v]);
  }
  let constructions=0,pairCases=0,pairProfiles=0,globalCases=0,globalProfiles=0,certified=0,total=0;
  for(let d=4;d<=20;d++){let es=edges(d),E=es.length;
    for(let c=2;c<=3*E;c++){let m=construct(c,d),deg=Array(d).fill(0),direct=0;
      es.forEach(([u,v],i)=>{deg[u]+=m[i];deg[v]+=m[i]});
      for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)for(let k=j+1;k<d;k++){
        let n=0;es.forEach(([u,v],l)=>{if((u===i||u===j||u===k)&&(v===i||v===j||v===k))n+=m[l]});direct+=choose2(n);
      }
      assert(m.reduce((a,b)=>a+b,0)===c,"row count");assert(Math.max(...deg)-Math.min(...deg)<=1,"balanced vertices");assert(Math.max(...m)-Math.min(...m)<=1,"balanced edges");assert(direct===G(c,d),"constructed optimum");constructions++;
      if(d>=5&&c<=E){total++;if(mixed(c,d)>=G(c,d))certified++}
    }
  }
  for(let d=4;d<=7;d++){const es=masks(d,2),F=masks(d,3);
    for(let c=2;c<=5;c++){let best=Infinity,rows=[];
      function rec(start){if(rows.length===c){pairProfiles++;let n=F.reduce((a,f)=>a+choose2(rows.filter(s=>(s&f)===s).length),0);best=Math.min(best,n);return}for(let i=start;i<es.length;i++){rows.push(es[i]);rec(i);rows.pop()}}
      rec(0);assert(best===G(c,d),"pair optimum");pairCases++;
    }
  }
  for(let d=4;d<=5;d++){const F=masks(d,3),S=Array.from({length:1<<d},(_,i)=>i).filter(i=>pop(i)<=4);
    for(let c=2;c<=5;c++){let best=Infinity,bestMixed=Infinity,rows=[];
      function rec(start,b){if(rows.length===c){if(b!==2*c)return;globalProfiles++;let n=F.reduce((a,f)=>a+choose2(rows.filter(s=>(s&f)===s).length),0);best=Math.min(best,n);if(rows.some(s=>pop(s)!==2))bestMixed=Math.min(bestMixed,n);return}for(let i=start;i<S.length;i++){let x=b+pop(S[i]);if(x>2*c)continue;rows.push(S[i]);rec(i,x);rows.pop()}}
      rec(0,0);assert(best<=G(c,d),"global upper");if(d>=5){assert(bestMixed>=mixed(c,d),"mixed lower");if(mixed(c,d)>=G(c,d))assert(best===G(c,d),"global certificate")}globalCases++;
    }
  }
  // Equal vertex degrees alone are insufficient: two repeated disjoint pairs vs a cycle.
  const direct=(rows,d)=>masks(d,3).reduce((a,f)=>a+choose2(rows.filter(s=>(s&f)===s).length),0);
  const negative=[direct([3,3,12,12],5),direct([3,6,12,9],5)];
  // Four records on four of five vertices: both have degrees (2,2,2,2,0).
  assert(negative[0]===6&&negative[1]===4,"parallel negative");
  return {constructions,pairCases,pairProfiles,globalCases,globalProfiles,certified,total,negative,fixture:{G:G(6,5),mixed:mixed(6,5)}};
};
console.log(JSON.stringify(run(),null,2));
