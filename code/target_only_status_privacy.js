"use strict";
// Exact synthetic regression; no live data. Node >=18.
function audit(){
  const assert=(c,m)=>{if(!c)throw Error(m)};
  const subsets=(n,k)=>{const a=[];for(let s=0;s<1<<n;s++){let c=0;for(let x=s;x;x&=x-1)c++;if(c===k)a.push(Array.from({length:n},(_,i)=>i).filter(i=>s>>i&1))}return a};
  const transcript=(order,S,k)=>{let t=[],hits=0;for(const i of order){const bit=+S.includes(i);t.push([i,bit]);hits+=bit;if(hits===k)break}return JSON.stringify([t,hits===k?"pending":"unknown"])};
  let prefixes=0,pairChecks=0,frontierChecks=0,mixtureChecks=0,generalChecks=0,certificates=0;
  for(let n=2;n<=6;n++){
    const walk=(order,remain)=>{
      prefixes++;const L=order.length, ts=Array.from({length:n},(_,i)=>transcript(order,[i],1));let diff=0;
      for(let i=0;i<n;i++){assert((JSON.parse(ts[i])[1]==="pending")===order.includes(i),"coverage");for(let j=i+1;j<n;j++){const d=+(ts[i]!==ts[j]);assert(d===+(order.includes(i)||order.includes(j)),"pair event");diff+=d;pairChecks++}}
      assert(2*diff===L*(2*n-L-1),"pair count");assert(JSON.parse(transcript(order,[],1))[1]==="unknown","false certificate");
      for(const i of remain)walk([...order,i],remain.filter(j=>j!==i));
    };walk([],Array.from({length:n},(_,i)=>i));
    const laws=[];
    for(let q=0;q<=n;q++){
      const orders=subsets(n,q),den=orders.length;
      const maps=Array.from({length:n},(_,i)=>{const m=new Map();for(const o of orders){const t=transcript(o,[i],1);m.set(t,(m.get(t)||0)+1)}return m});
      let cov=0,tv=0;
      for(let i=0;i<n;i++){
        const c=[...maps[i]].reduce((s,[t,v])=>s+(JSON.parse(t)[1]==="pending"?v:0),0);
        assert(n*c===q*den,"uniform coverage");cov=c/den;
        for(let j=i+1;j<n;j++){
          let twice=0;for(const t of new Set([...maps[i].keys(),...maps[j].keys()]))twice+=Math.abs((maps[i].get(t)||0)-(maps[j].get(t)||0));
          assert(twice*n*(n-1)===2*den*q*(2*n-q-1),"uniform TV");tv=twice/(2*den);frontierChecks++;
        }
      }laws.push({cov,tv});
    }
    for(let q=1;q<=n;q++)for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)for(let w=0;w<=10;w++){
      const c=w*a+(10-w)*b, d=w*a*(2*n-a-1)+(10-w)*b*(2*n-b-1);
      assert(d>=c*(2*n-q-1),"mixture lower bound");
      assert(c<=10*q,"hard cap");mixtureChecks++;
    }
    for(let k=1;k<n;k++){
      const pending=subsets(n,k),done=subsets(n,k-1);
      for(let q=0;q<=n;q++)for(const o of subsets(n,q)){
        const ts=pending.map(S=>transcript(o,S,k)),ds=done.map(S=>transcript(o,S,k));
        assert(ds.every(t=>JSON.parse(t)[1]==="unknown"),"general soundness");
        for(let i=0;i<ts.length;i++){
          if(JSON.parse(ts[i])[1]!=="pending")continue;
          certificates++;assert(ts.filter(t=>t===ts[i]).length===1,"certificate identifies history");
          assert(!ds.includes(ts[i]),"certificate compatible with done");
        }
        generalChecks++;
      }
    }
  }
  return {prefixes,pairChecks,frontierChecks,mixtureChecks,generalChecks,certificates};
}
if (typeof module !== "undefined") module.exports = {audit};
if (typeof require !== "undefined" && require.main === module) console.log(JSON.stringify(audit(), null, 2));
