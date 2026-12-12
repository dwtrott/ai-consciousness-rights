"use strict";
function audit() {
  const assert=(b,msg)=>{if(!b)throw Error(msg)};
  const pop=x=>{let k=0;while(x){k+=x&1;x>>=1}return k};
  const chi=(s,x)=>pop(s&x)%2?-1:1;
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const stats={signedFunctions:0,convolutionCells:0,calibrationDesigns:0,fibers:0,mixtures:0,sharpWitnesses:0,correlatedControls:0,coverDesigns:0};
  for(let k=1;k<=3;k++){
    const n=2**k, odd=Array.from({length:n},(_,s)=>s).filter(s=>pop(s)%2);
    const ranges=[Array(k).fill(2),Array.from({length:k},(_,i)=>i+1),Array(k).fill(4)];
    const fs=[];
    for(let code=0;code<3**(n/2);code++){
      let z=code, f=Array(n).fill(0);
      for(let x=0;x<n/2;x++){f[x]=z%3-1;z=Math.floor(z/3);f[x^(n-1)]=-f[x]}
      const hat=odd.map(s=>sum(f.map((v,x)=>v*chi(s,x))));
      fs.push({f,hat});stats.signedFunctions++;
    }
    for(const ts of ranges){
      const D=4**k;
      const w=odd.map(s=>ts.reduce((v,t,i)=>v*((s>>i&1)?t:4),1));
      const rows=fs.map(({f,hat})=>{
        const y=Array.from({length:n},(_,x)=>sum(odd.map((s,i)=>hat[i]*w[i]*chi(s,x))));
        for(let x=0;x<n;x++){
          const direct=sum(f.map((v,z)=>v*ts.reduce((a,t,i)=>a*(4+chi(1<<i,x^z)*t),1)));
          assert(direct===y[x],"convolution mismatch");stats.convolutionCells++;
        }
        return {hat,y,norm:sum(y.map(Math.abs))};
      });
      for(let known=0;known<2**odd.length;known++){
        stats.calibrationDesigns++;
        const missing=odd.map((_,i)=>i).filter(i=>!(known>>i&1));
        const W=Math.max(0,...missing.map(i=>w[i]));
        const groups=new Map();
        for(const r of rows){
          const key=r.hat.filter((_,i)=>known>>i&1).join(",");
          if(!groups.has(key))groups.set(key,[]);
          groups.get(key).push(r);
        }
        const check=(list,mults)=>{
          const total=sum(mults);
          const gap=sum(list.map((r,i)=>mults[i]*r.norm))-sum(Array.from({length:n},(_,x)=>Math.abs(sum(list.map((r,i)=>mults[i]*r.y[x])))));
          assert(gap>=0 && gap<=total*n*n*W,"Jensen regret bound");
          stats.mixtures++;return gap;
        };
        for(const group of groups.values()){
          stats.fibers++;
          for(let i=0;i<group.length;i++)for(let j=i;j<group.length;j++){
            for(const a of [1,2,3])check([group[i],group[j]],[a,4-a]);
          }
          check(group,group.map(()=>1));
        }
        if(missing.length){
          const s=odd[missing.find(i=>w[i]===W)];
          const plus=rows.find(r=>r.hat[odd.indexOf(s)]===n);
          const minus=rows.find(r=>r.hat[odd.indexOf(s)]===-n);
          assert(plus&&minus&&plus.hat.every((v,i)=>!(known>>i&1)||v===minus.hat[i]),"witness same calibration");
          assert(check([plus,minus],[1,1])===2*n*n*W,"sharp witness");
          stats.sharpWitnesses++;
        }
      }
      // Every subset of three candidate arms (or all available for smaller k).
      const arms=Array.from({length:k},(_,i)=>odd.reduce((a,s,j)=>a|((s>>i&1)?1<<j:0),0));
      for(let selected=0;selected<2**k;selected++){
        let covered=0;arms.forEach((a,i)=>{if(selected>>i&1)covered|=a});
        const remaining=Math.max(0,...w.filter((_,i)=>!(covered>>i&1)));
        for(const threshold of [0,...w]){
          const required=w.reduce((a,v,i)=>a|(v>threshold?1<<i:0),0);
          assert((remaining<=threshold)===((covered&required)===required),"threshold cover");
          stats.coverDesigns++;
        }
      }
      assert(D>0,"scale");
    }
  }
  // Three correlated faults: all signs equal, and plus/minus point masses
  // give identical target laws and different signs for every target posterior.
  for(let a=1;a<=4;a++){
    const k=3,n=8, likelihood=x=> (4+a)**(k-pop(x))*(4-a)**pop(x);
    const signed=Array.from({length:n},(_,x)=>likelihood(x)-likelihood(x^7));
    const abs=sum(signed.map(Math.abs)); // denominator 2*8^3 for signed d
    // regret = abs/(4*8^3), equals (3t-t^3)/4.
    assert(abs===8*(3*a*16-a**3),"correlated exact regret");
    assert(abs>=4*8**3*a/8,"compare uniform bound");
    if(a<4)assert(abs>4*8**3*a/8,"strict correlation counterexample");
    stats.correlatedControls++;
  }
  return stats;
}
if(typeof module!=="undefined")module.exports=audit;
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(),null,2));
