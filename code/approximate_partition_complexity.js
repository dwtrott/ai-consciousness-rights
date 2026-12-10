"use strict";
// Exact integer regression: run with node, no dependencies.
function main() {
  let checks=0, graphs=0, partitions=0, nonunique=0, improved=0;
  const histogram={};
  function check(ok,msg){checks++;if(!ok)throw Error(msg);}
  function allPartitions(n){
    const out=[];
    function go(labels,k){if(labels.length===n){out.push(labels.slice());return;}
      for(let c=0;c<=k;c++){labels.push(c);go(labels,Math.max(k,c+1));labels.pop();}}
    go([],0);return out;
  }
  function chromatic(n,edges){
    const color=Array(n).fill(-1);
    function search(v,k){if(v===n)return true;
      for(let c=0;c<k;c++){if(edges.some(([i,j])=>j===v&&color[i]===c))continue;
        color[v]=c;if(search(v+1,k))return true;color[v]=-1;}return false;}
    for(let k=1;k<=n;k++)if(search(0,k))return k;
  }
  for(let n=2;n<=5;n++){
    const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
    const ps=allPartitions(n);
    for(let mask=0;mask<2**pairs.length;mask++){
      graphs++;
      const edges=pairs.filter((_,i)=>(mask>>i)&1);
      const edgeSet=new Set(edges.map(([i,j])=>`${i},${j}`));
      const supports=Array.from({length:n},()=>[]);
      let m=0;
      for(const [i,j] of pairs)if(!edgeSet.has(`${i},${j}`)){supports[i].push(m);supports[j].push(m++);}
      for(const s of supports)while(s.length<n)s.push(m++);
      const rows=supports.map(s=>Array.from({length:m},(_,i)=>3*n-2+(s.includes(i)?m:0)));
      const den=m*(4*n-2);
      for(const row of rows)check(row.every(x=>x>0)&&row.reduce((a,b)=>a+b,0)===den,"positive normalized row");
      const conflict=pairs.map(([i,j])=>{
        const l1=rows[i].reduce((s,x,k)=>s+Math.abs(x-rows[j][k]),0);
        check(l1===2*m*(n-(edgeSet.has(`${i},${j}`)?0:1)),"distance formula");
        const bad=2*l1>den;
        check(bad===edgeSet.has(`${i},${j}`),"edge threshold");
        return bad;
      });
      let best=n+1, count=0;
      for(const p of ps){
        partitions++;
        const feasible=pairs.every(([i,j],t)=>p[i]!==p[j]||!conflict[t]);
        if(feasible){
          const k=1+Math.max(...p);
          if(k<best){best=k;count=1;}else if(k===best)count++;
        }
      }
      check(best===chromatic(n,edges),"independent coloring oracle");
      if(count>1)nonunique++;
      if(best<n)improved++;
      histogram[best]=(histogram[best]||0)+1;
    }
  }
  const r=[1,2,3];const valid=allPartitions(3).filter(p=>r.every((x,i)=>r.every((y,j)=>p[i]!==p[j]||4*Math.abs(x-y)<=5)));
  check(valid.length===3,"nontransitivity fixture");
  check(valid.filter(p=>Math.max(...p)===1).length===2,"two incomparable optima");
  return {graphs,partitions,checks,nonunique,improved,histogram};
}
console.log(main());
