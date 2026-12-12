// Embodiment II: exact synthetic permutation/affine remapping audit.
// Node >=18, no dependencies. No model or network calls.
function audit() {
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const fact=n=>{let z=1;for(let i=2;i<=n;i++)z*=i;return z};
  const range=n=>Array.from({length:n},(_,i)=>i);
  function* perms(a) {
    if(!a.length){yield [];return}
    for(let i=0;i<a.length;i++) for(const t of perms(a.filter((_,j)=>j!==i)))yield [a[i],...t];
  }
  const span=cols=>cols.reduce((s,c)=>s.concat(s.map(x=>x^c)),[0]);
  function* bases(n,d,cols=[]){
    if(cols.length===d){yield cols;return}
    const used=new Set(span(cols));
    for(let x=1;x<n;x++)if(!used.has(x))yield* bases(n,d,[...cols,x]);
  }
  const image=(x,b,cols)=>cols.reduce((v,c,i)=>v^((x>>i&1)?c:0),b);
  let maps=0,groups=0,posteriorChecks=0,closureChecks=0;
  const rows=[];
  for(let d=1;d<=3;d++){
    const n=2**d, xs=range(n), all=[...perms(xs)];
    const affine=[];
    for(const cols of bases(n,d))for(const b of xs)affine.push(xs.map(x=>image(x,b,cols)));
    const affineSet=new Set(affine.map(p=>p.join(",")));
    check(affineSet.size===affine.length,"duplicate affine map");
    check(all.filter(p=>xs.every(x=>p[x]===image(x,p[0],range(d).map(i=>p[1<<i]^p[0])))).length===affine.length,"affine enumeration cross-check");
    maps+=all.length+affine.length;
    for(let q=0;q<=d+1;q++){
      const probes=q===0?[]:[0,...range(q-1).map(i=>1<<i)];
      for(const [label,collection] of [["permutation",all],["affine",affine]]){
        const by=new Map();
        for(const p of collection){
          const key=probes.map(x=>p[x]).join(",");
          if(!by.has(key))by.set(key,{first:p,counts:new Uint32Array(n*n),size:0,closure:0});
          const g=by.get(key);g.size++;
          p.forEach((y,x)=>g.counts[y*n+x]++);
          if(q>0){
            const cols=probes.slice(1).map(x=>p[x]^p[0]);
            const s=span(cols);
            if(new Set(s).size===s.length&&range(2**(q-1)).every(x=>p[x]===image(x,p[0],cols)))g.closure++;
          }
        }
        let numerator=0, accepted=0, closure=0;
        const known=q===0?0:label==="affine"?2**(q-1):q;
        for(const g of by.values()){
          groups++;
          const knownOutputs=new Set((label==="affine"?range(known):probes).map(x=>g.first[x]));
          for(const y of xs){
            const counts=Array.from(g.counts.slice(y*n,(y+1)*n));
            const max=Math.max(...counts);numerator+=max;
            const certain=knownOutputs.has(y);
            check(counts.reduce((a,b)=>a+b,0)===g.size,"posterior normalization");
            check(certain?max===g.size:max*(n-known)===g.size,"posterior maximum");
            check(counts.filter(x=>x>0).length===(certain?1:n-known),"posterior support");
            posteriorChecks++;
          }
          if(q>0){
            const cols=probes.slice(1).map(x=>g.first[x]^g.first[0]);
            const valid=new Set(span(cols)).size===2**(q-1);
            if(valid){
              accepted+=g.size;closure+=g.closure;
              if(label==="permutation")check(g.closure*fact(n-q)===g.size*fact(n-2**(q-1)),"misspecified closure likelihood");
              else check(g.closure===g.size,"affine closure");
            }else check(g.closure===0,"invalid prefix");
            closureChecks++;
          }
        }
        const predicted=q===0?1:Math.min(n,known+1);
        check(numerator===predicted*collection.length,"overall optimum");
        if(q>0&&label==="permutation"){
          let prefixes=n;
          for(let j=1;j<q;j++)prefixes*=n-2**(j-1);
          check(accepted===prefixes*fact(n-q),"accepted prefix count");
        }
        rows.push({d,q,label,accuracy:`${predicted}/${n}`,accepted,closure,worlds:collection.length});
      }
    }
  }
  return {maps,groups,posteriorChecks,closureChecks,rows};
}
console.log(JSON.stringify(audit(), null, 2));
