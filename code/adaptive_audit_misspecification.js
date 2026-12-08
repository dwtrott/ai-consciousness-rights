"use strict";
// Synthetic integer-frame regression; no dependencies.
const assert = require("node:assert/strict");
const q=6, n=q+1, idx=(a,b,c)=>(a*n+b)*n+c;
let pairs=0, plans=0, selectorCases=0;
for(let delta=0;delta<=2*q;delta++){
  for(let k=1;k<=3;k++){
    const worlds=[];
    for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)for(let c=0;c<=q;c++){
      const x=[a,b,c], sum=a+b+c;
      if(x.slice(0,k).some(v=>sum-v<=delta))worlds.push(x);
    }
    // Store largest target difference for each exact coordinate separation.
    const widths=new Int32Array(n**3);
    for(const x of worlds)for(const z of worlds){
      const d=x.map((v,j)=>Math.abs(v-z[j]));
      const w=Math.abs(x.reduce((a,b)=>a+b,0)-z.reduce((a,b)=>a+b,0));
      const i=idx(...d);widths[i]=Math.max(widths[i],w);pairs++;
    }
    // Prefix maxima: maximum difference over every compatible pair.
    for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)for(let c=0;c<=q;c++){
      const i=idx(a,b,c);
      if(a)widths[i]=Math.max(widths[i],widths[idx(a-1,b,c)]);
      if(b)widths[i]=Math.max(widths[i],widths[idx(a,b-1,c)]);
      if(c)widths[i]=Math.max(widths[i],widths[idx(a,b,c-1)]);
    }
    const budgets=k===3?[q,2*q]:[q];
    for(const budget of budgets){
      let best=Infinity;
      for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)for(let c=0;c<=q;c++){
        if(a+b+c>budget)continue;
        const d=[q-a,q-b,q-c], total=d.reduce((x,y)=>x+y,0);
        const expected=Math.min(total,delta+Math.max(...d.slice(0,k)));
        const actual=widths[idx(...d)];
        assert.equal(actual,expected);plans++;best=Math.min(best,actual);
      }
      const optimum=budget===2*q?Math.min(q,delta+q/3):Math.min(2*q,delta+q*(1-1/k));
      assert.equal(best,optimum);
    }
  }
}
// Independently enumerate selector reports under integer missingness and error.
for(let tau=0;tau<=q;tau++)for(let r=0;r<=q;r++)for(let m=0;m<=r;m++){
  const reports=[new Set(),new Set(),new Set()];
  for(let j=0;j<3;j++)for(let x=0;x<=q;x++){
    if(Math.abs(x-j*q/2)>tau)continue;
    for(let t=Math.max(0,x-q+r);t<=Math.min(x,r);t++)
      for(let y=0;y<=r;y++)if(Math.abs(t-y)<=m)reports[j].add(y);
  }
  let k=0;
  for(let y=0;y<=r;y++)k=Math.max(k,reports.filter(s=>s.has(y)).length);
  const d=Math.min(q,q-r+2*m);
  assert.equal(k,Math.min(3,1+Math.floor(2*(d+2*tau)/q)));
  selectorCases++;
}
console.log(JSON.stringify({q,pairs,plans,selectorCases}));
