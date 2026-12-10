// Exact synthetic regression, Node >=18, no dependencies.
"use strict";
function check(ok, msg) { if (!ok) throw Error(msg); }
const parity = x => { let p=0; while(x){p^=1;x&=x-1;} return p; };
const sign = (a,z) => parity(a&z) ? -1 : 1;
const sum = a => a.reduce((x,y)=>x+y,0);
function mask(rows,s){let a=0;rows.forEach((r,i)=>{if(s>>i&1)a^=r;});return a;}
function sets(rows,biased){return new Set(Array.from({length:1<<rows.length},(_,s)=>s).filter(s=>biased||!parity(s)).map(s=>mask(rows,s)));}
function odd(rows){return new Set(Array.from({length:1<<rows.length},(_,s)=>s).filter(parity).map(s=>mask(rows,s)));}
function joint(w,rows,biased,p=3){ // H weights 2:2 or 3:1; residual p:(4-p)
  const n=1<<rows.length, a=Array(2*n).fill(0);
  for(let z=0;z<w.length;z++)for(let h=0;h<2;h++)for(let e=0;e<n;e++){
    let mass=w[z]*(biased?(h?1:3):2), y=0;
    rows.forEach((r,i)=>{let b=e>>i&1;mass*=b?4-p:p;y|=((h^parity(r&z)^b)<<i);});
    a[h*n+y]+=mass;
  }
  return a;
}
function marginal(j){let n=j.length/2;return j.slice(0,n).map((v,i)=>v+j[n+i]);}
function moment(w,a){return sum(w.map((v,z)=>v*sign(a,z)));}
function best(j){let n=j.length/2;return sum(j.slice(0,n).map((v,i)=>Math.max(v,j[n+i])));}
function delta(j){let n=j.length/2;return j.slice(0,n).map((v,i)=>v-j[n+i]);}
function eq(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i]);}
let momentChecks=0, decoderChecks=0, witnessChecks=0, armChecks=0;
for(let m=1;m<=3;m++){
  const N=1<<m, rowsList=[];
  for(let s=1;s<1<<(N-1);s++){
    const rows=Array.from({length:N-1},(_,i)=>i+1).filter((_,i)=>s>>i&1);
    if(rows.length<=3)rowsList.push(rows);
  }
  const uniform=Array(N).fill(2);
  const laws=[uniform,...Array.from({length:N-1},(_,i)=>uniform.map((v,z)=>v+sign(i+1,z))),...Array.from({length:N},(_,i)=>uniform.map((_,z)=>z===i?2*N:0))];
  for(const rows of rowsList){
    const k=rows.length,n=1<<k;
    for(const w of laws)for(const biased of [false,true]){
      const j=joint(w,rows,biased), y=marginal(j), d=delta(j);
      for(let s=0;s<n;s++){
        const obs=sum(y.map((v,b)=>v*sign(s,b)));
        const expect=moment(w,mask(rows,s));
        let pop=0;for(let x=s;x;x&=x-1)pop++;
        const scale=4**(k-pop)*2**pop;
        check(obs===expect*scale*(parity(s)?(biased?2:0):4),"observable moment");
        if(!biased){
          const dh=sum(d.map((v,b)=>v*sign(s,b)));
          check(dh===expect*scale*(parity(s)?4:0),"target signed moment");
        }
        momentChecks++;
      }
      if(!biased){
        let max=0;
        for(let g=0;g<1<<n;g++){
          let c=0;for(let b=0;b<n;b++)c+=j[((g>>b&1)*n)+b];
          max=Math.max(max,c);decoderChecks++;
        }
        check(max===best(j),"Bayes decoder");
      }
    }
    const E=sets(rows,false), O=odd(rows);
    for(const a of O){
      if(E.has(a))continue;
      const w=uniform.map((v,z)=>v+sign(a,z));
      const j0=joint(uniform,rows,false),j1=joint(w,rows,false);
      check(eq(marginal(j0),marginal(j1)),"target equivalence");
      check(best(j0)*2===sum(j0)&&best(j1)*2>sum(j1),"accuracy separation");
      witnessChecks++;
      for(const arm of rowsList)for(const biased of [false,true]){
        const same=eq(marginal(joint(uniform,arm,biased)),marginal(joint(w,arm,biased)));
        check(same===!sets(arm,biased).has(a),"arm equivalence iff missing");
        armChecks++;
      }
    }
  }
}
// Three singleton calibration arms plus all fair target observations miss the triple.
const rows=[1,2,4], u=Array(8).fill(1), triple=u.map((_,z)=>1+sign(7,z));
for(const r of rows)check(eq(marginal(joint(u,[r],true)),marginal(joint(triple,[r],true))),"singleton anchor");
for(const p of [3,4]){
  const a=joint(u,rows,false,p),b=joint(triple,rows,false,p);
  check(eq(marginal(a),marginal(b)),"three-sensor target law");
  check(best(a)*2===sum(a),"uniform accuracy");
  check(best(b)*2*4**3===sum(b)*(4**3+(2*p-4)**3),"triple accuracy");
}
check(!eq(marginal(joint(u,rows,true)),marginal(joint(triple,rows,true))),"joint anchor detects triple");
const result={momentChecks,decoderChecks,witnessChecks,armChecks,explicitTripleFixture:"passed"};
console.log(JSON.stringify(result));
