'use strict';
// Node >=18; exact integers (<2^53), no dependencies or external data.
const assert=(x,m)=>{if(!x)throw Error(m)};
function pop(m){let n=0;while(m){m&=m-1;n++;}return n;}
function subsets(n,k){const a=[];for(let m=0;m<2**n;m++)if(pop(m)===k)a.push(m);return a;}
const C=4,D=5,K=3,L=2,b=8,T=K*L;
const rows=subsets(C,K),cols=subsets(D,L),N=rows.length*cols.length;
function histogram(m){let h=Array(T+1).fill(0);for(const e of rows)for(const f of cols){let x=0;for(let i=0;i<C;i++)if(e&(1<<i))x+=pop(m[i]&f);h[x]++;}return h;}
function score(h,a,d){return h.reduce((s,n,x)=>s+n*a**x*d**(T-x),0);}
let n=0,best=[Infinity,Infinity],counts=[0,0],overlap=0,by=[];
let histograms=new Set();
function visit(m,lo,remaining){
 if(m.length===C){
  if(remaining!==0)return;n++;const h=histogram(m);
  assert(h.reduce((s,x)=>s+x,0)===N,'count');
  assert(h.reduce((s,x,i)=>s+x*i,0)===96,'mean');
  const scores=[score(h,1,4),score(h,3,4)];histograms.add(h.join(','));
  by.push({m:[...m],h,scores});
  for(let j=0;j<2;j++){if(scores[j]<best[j]){best[j]=scores[j];counts[j]=1;}else if(scores[j]===best[j])counts[j]++;}
  return;
 }
 for(let x=lo;x<2**D;x++){const p=pop(x);if(p<=remaining)visit([...m,x],x,remaining-p);}
}
visit([],0,b);
for(const z of by)if(z.scores.every((v,j)=>v===best[j]))overlap++;
assert(n===6225,'enumeration count');assert(best[0]===9184&&best[1]===84000,'minima');
assert(counts[0]===10&&counts[1]===90&&overlap===0,'disjoint');
const cross=[];
for(let j=0;j<2;j++){let a=by.filter(z=>z.scores[j]===best[j]);let v=Math.min(...a.map(z=>z.scores[1-j]));cross.push(v);console.log(JSON.stringify({j,counts:a.length,cross:v,examples:a.filter(z=>z.scores[1-j]===v).slice(0,1)}));}
assert(cross[0]===84192&&cross[1]===9760,'cross minima');
console.log(JSON.stringify({n,distinctHistograms:histograms.size,best,counts,overlap,den:N*4**T,assertionFailures:0}));
