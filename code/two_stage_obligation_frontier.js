"use strict";
// Standalone deterministic two-stage audit; Node >=18, no dependencies.
function audit(){
  "use strict";
  const assert=(b,m)=>{if(!b)throw Error(m)};
  const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
  const subset=(a,b)=>(a&b)===a;
  const masks=(n,k)=>Array.from({length:1<<n},(_,i)=>i).filter(i=>pop(i)===k);
  const witnesses={
    tight:[[],[],["01"],["012"],["013","023","123"],["012","013","014","234"],["012","023","045","134","135","245"],["012","034","056","135","146","236","245"],["014","026","037","056","123","145","167","247","257","346","357"]],
    padded:[[],[],[],["012"],["012","013"],["024","034","124","134"],["025","034","124","135"],["016","023","045","124","135","256","346"],["024","036","057","127","135","146","256","347"]]
  };
  let witnessChecks=0, configs=0, transitions=0, partitions=0, comparisons=0;
  function residual(s,mode){
    const edges=masks(s,2).filter(e=>mode==="tight"||!Array.from({length:Math.floor(s/2)},(_,j)=>3<<(2*j)).includes(e));
    const blocks=witnesses[mode][s].map(t=>[...t].reduce((m,x)=>m|(1<<Number(x)),0));
    const degree=Array.from({length:s},(_,i)=>edges.filter(e=>e&(1<<i)).length);
    const lb=Math.ceil(degree.reduce((z,d)=>z+Math.ceil(d/2),0)/3);
    assert(blocks.length===lb,"incidence bound");
    assert(blocks.every(b=>pop(b)<=3&&b<(1<<s)),"block size");
    for(const e of edges){assert(blocks.some(b=>subset(e,b)),"residual cover");witnessChecks++}
    return blocks.length;
  }
  const rows=[];
  for(let n=3;n<=8;n++)for(let p=0;p<=Math.floor(n/2);p++){
    const s=n-2*p;
    rows.push({n,p,initial:n-p,tight:p*(n-2)+residual(s,"tight"),padded:p*(n-2)+residual(s,"padded")});
  }
  function* partitionsOf(u){
    if(!u){yield [];return}
    const a=u&-u, rem=u^a;
    for(const tail of partitionsOf(rem))yield [a,...tail];
    for(let b=rem;b;b&=b-1){const q=b&-b;for(const tail of partitionsOf(rem^q))yield [a|q,...tail]}
  }
  for(let n=3;n<=5;n++){
    const all=(1<<n)-1, triples=masks(n,3), reqs=[...masks(n,2),...triples];
    const cover=triples.map(t=>reqs.reduce((z,r,i)=>subset(r,t)?z|(1<<i):z,0));
    const fam=[];
    for(let a=0;a<(1<<triples.length);a++){let c=0;for(let i=0;i<triples.length;i++)if(a&(1<<i))c|=cover[i];fam.push([pop(a),c])}
    fam.sort((a,b)=>a[0]-b[0]);
    const cache=new Map();
    function exact(R){if(!cache.has(R)){const v=fam.find(([,c])=>subset(R,c));assert(v,"cover exists");cache.set(R,v[0])}return cache.get(R)}
    const best=new Map();
    for(const cells of partitionsOf(all)){
      partitions++;
      const p=cells.filter(c=>pop(c)===2).length;
      const choices=cells.map(c=>pop(c)===2?[c]:[c,...masks(n,1).filter(x=>!(x&c)).map(x=>c|x)]);
      function walk(i,ds){
        if(i<cells.length){for(const d of choices[i])walk(i+1,[...ds,d]);return}
        configs++;
        let R=0;
        for(let j=0;j<cells.length;j++)for(const x of masks(n,1))if(!(ds[j]&x)){
          // All histories in this cell receive the same input, hence their union must fit one next block.
          const union=cells[j]|x, q=reqs.indexOf(union);assert(q>=0,"union index");R|=1<<q;transitions++;
        }
        const v=exact(R), tight=ds.every((d,j)=>d===cells[j]);
        const prev=best.get(p)||[Infinity,Infinity];prev[1]=Math.min(prev[1],v);if(tight)prev[0]=Math.min(prev[0],v);best.set(p,prev);
      }
      walk(0,[]);
    }
    for(const [p,[tight,padded]] of best){const r=rows.find(r=>r.n===n&&r.p===p);assert(tight===r.tight&&padded===r.padded,"direct enumeration discrepancy");comparisons+=2}
  }
  return {rows,witnessChecks,partitions,configs,transitions,comparisons};
}
console.log(JSON.stringify(audit(),null,2));
