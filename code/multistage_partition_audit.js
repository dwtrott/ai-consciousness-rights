"use strict";
// Exact synthetic checks. Probability units: 1/20; tolerance 5/20.
function main(){
 let assertions=0,scalarCases=0,scalarPartitions=0,forestPartitions=0;
 function check(x){assertions++;if(!x)throw Error("assertion "+assertions)}
 function partitions(n,visit){const a=Array(n).fill(0);function go(i,k){if(i===n){visit(a,k);return}for(let b=0;b<=k;b++){a[i]=b;go(i+1,Math.max(k,b+1))}}go(1,1)}
 function valid(p,a){for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)if(a[i]===a[j]&&Math.abs(p[i]-p[j])>5)return false;return true}
 function greedy(p){const s=[...p].sort((a,b)=>a-b);let k=0,l=-Infinity;for(const q of s)if(q-l>5){k++;l=q}return k}
 function scalar(p){scalarCases++;let best=p.length;partitions(p.length,(a,k)=>{scalarPartitions++;if(valid(p,a))best=Math.min(best,k)});check(best===greedy(p))}
 function lists(p,min,n){if(p.length===n){scalar(p);return}for(let i=min;i<=19;i+=2)lists([...p,i],i,n)}
 for(let n=1;n<=5;n++)lists([],1,n);
 const results=[];
 for(let m=1;m<=4;m++){
   const p=[2,14];for(let i=0;i<m;i++)p.push(6,10);
   let minimum=Infinity,local=Infinity,localTotal=Infinity,admissible=0;
   partitions(p.length,(a,k)=>{
     forestPartitions++;if(!valid(p,a))return;admissible++;
     let roots=2;
     for(let i=0;i<m;i++)roots+=a[2+2*i]===a[3+2*i]?1:2;
     const total=roots+k+2;
     minimum=Math.min(minimum,total);
     if(k<local){local=k;localTotal=total}else if(k===local)localTotal=Math.min(localTotal,total);
     if(k===2){check(a[0]!==a[1]);for(let i=0;i<m;i++)check(a[2+2*i]===a[0]&&a[3+2*i]===a[1]);}
   });
   check(local===2);check(localTotal===2*m+6);check(minimum===Math.min(2*m+6,m+7));results.push({m,admissible,local,localTotal,minimum});
 }
 return {scalarCases,scalarPartitions,forestPartitions,assertions,results};
}
console.log(JSON.stringify(main(), null, 2));
