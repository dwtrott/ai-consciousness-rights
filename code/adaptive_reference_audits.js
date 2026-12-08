// Dependency-free exact integer regression; run with node.
function run(){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const q=6,B=12,worlds=[];for(let j=0;j<3;j++)for(let t=0;t<=q;t++){let x=[3*j,0,0,0];x[j+1]=t;worlds.push(x)}
 const L=x=>x[1]+x[2]+x[3];
 const width=S=>Math.max(...S.map(L))-Math.min(...S.map(L));
 const plans=(n,b,cap)=>{let out=[];function rec(p,s){if(p.length===n){out.push(p);return}for(let a=0;a<=Math.min(cap,b-s);a++)rec([...p,a],s+a)}rec([],0);return out};
 const ys=(x,r,m,q)=>[Math.max(0,x-q+r-m),Math.min(r,x+m)];
 function fiberWidth(S,a){let worst=0;function rec(i,F){if(i===a.length){worst=Math.max(worst,width(F));return}for(let y=0;y<=a[i];y++){const G=F.filter(x=>{let [l,u]=ys(x[i],a[i],0,q);return l<=y&&y<=u});if(G.length)rec(i+1,G)}}rec(0,S);return worst}
 function pairWidth(S,a){let worst=0;for(const x of S)for(const z of S)if(a.every((v,i)=>Math.abs(x[i]-z[i])<=q-v))worst=Math.max(worst,Math.abs(L(x)-L(z)));return worst}
 let fixed=Infinity, count=0;for(const a of plans(4,B,q)){let w=pairWidth(worlds,a);assert(w===fiberWidth(worlds,a),"fixed fibers");fixed=Math.min(fixed,w);count++}assert(fixed===2,"fixed optimum");
 const stagePlans=plans(3,q,q).map(a=>[0,...a]);let audits=0,branches=0,rows=[];
 for(let r=0;r<=q;r++)for(let m=0;m<=r;m++){
  let worst=0, maxK=0;
  for(let y=0;y<=r;y++){let S=worlds.filter(x=>{let [l,u]=ys(x[0],r,m,q);return l<=y&&y<=u});if(!S.length)continue;
   let k=new Set(S.map(x=>x[0])).size;maxK=Math.max(maxK,k);
   let best=Infinity;for(const a of stagePlans){best=Math.min(best,pairWidth(S,a));audits++}
   assert(best===q-Math.floor(q/k),"conditional allocation");worst=Math.max(worst,best);branches++;
  }
  const d=Math.min(q,q-r+2*m),k=Math.min(3,1+Math.floor(d/3));assert(maxK===k&&worst===q-Math.floor(q/k),"selector overlap");rows.push({r,m,k,worst});
 }
 // Finite box checks, using even returned masses to make central observations integral.
 let boxChecks=0;for(let a=0;a<=4;a+=2)for(let b=0;b<=4;b+=2)for(let m=0;m<=a;m++)for(let n=0;n<=b;n++){
  let A=[];for(let x=0;x<=4;x++)for(let y=0;y<=4;y++)A.push([x,y]);
  const F=A.filter(x=>[a,b].every((r,i)=>{const [lo,hi]=ys(x[i],r,[m,n][i],4);return lo<=r/2&&r/2<=hi}));
  let val=x=>x[0]+2*x[1], w=Math.max(...F.map(val))-Math.min(...F.map(val));
  assert(w===Math.min(4,4-a+2*m)+2*Math.min(4,4-b+2*n),"box central branch");boxChecks++;
 }
 return {fixedPlans:count,fixedOptimum:fixed,selectorChannelCases:rows.length,reachableBranches:branches,conditionalAllocationChecks:audits,boxChecks,perfectSelector:rows.find(x=>x.r===6&&x.m===0),oneError:rows.find(x=>x.r===6&&x.m===1),twoErrors:rows.find(x=>x.r===6&&x.m===2)};
}
console.log(JSON.stringify(run(), null, 2));
