// Exact small-integer synthetic regression. All intermediates in tested ranges are safe integers.
// q rows are integer masses for reference agreement/disagreement; budgets are integer masses.
// Double all masses to represent half-integral polygon vertices exactly.
function solve(q,e1,e2){
  const n=q[0].length-1,N=q.flat().reduce((a,b)=>a+b,0),d=2*q[1].reduce((a,b)=>a+b,0);
  const cap1=2*e1,cap2=2*e2,tot=2*N;
  if(d>cap1+cap2)return null;
  const lines=[[1,1,cap1],[1,-1,cap2-d]];
  for(let t=0;t<2;t++)for(let reverse of [false,true]){
    let s=0;lines.push(t?[0,1,0]:[1,0,0]);
    for(let k=0;k<=n;k++){s+=2*q[t][reverse?n-k:k];lines.push(t?[0,1,s]:[1,0,s]);}
  }
  const base=q.reduce((s,row)=>s+row.reduce((v,x,k)=>v+2*k*x,0),0);
  function gain(t,a,reverse){let v=0;for(let i=0;i<=n;i++){const k=reverse?n-i:i,z=Math.min(a,2*q[t][k]);v+=(n-2*k)*z;a-=z;}if(a!==0)throw Error("capacity");return v;}
  let lo=Infinity,hi=-Infinity;
  for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
    const [a,b,c]=lines[i],[x,y,z]=lines[j],det=a*y-b*x;
    if(!det)continue;
    const A=(c*y-b*z)/det,B=(a*z-c*x)/det;
    if(A<0||B<0||A>tot-d||B>d||A+B>cap1||d+A-B>cap2)continue;
    if(!Number.isInteger(A)||!Number.isInteger(B))throw Error("not integral");
    lo=Math.min(lo,base+gain(0,A,true)+gain(1,B,true));
    hi=Math.max(hi,base+gain(0,A,false)+gain(1,B,false));
  }
  if(!Number.isFinite(lo))throw Error("missing vertices");
  return [lo,hi,n*tot];
}

function brute(q,e1,e2){
 const n=q[0].length-1,N=q.flat().reduce((a,b)=>a+b,0),d=2*q[1].reduce((a,b)=>a+b,0);
 const base=q.reduce((s,row)=>s+row.reduce((v,x,k)=>v+2*k*x,0),0);
 let lo=Infinity,hi=-Infinity;
 function rec(i,A,B,v){
  if(i===2*(n+1)){if(A+B<=2*e1&&d+A-B<=2*e2){lo=Math.min(lo,v);hi=Math.max(hi,v);}return;}
  const t=Math.floor(i/(n+1)),k=i%(n+1);
  for(let z=0;z<=2*q[t][k];z++)rec(i+1,A+(t===0?z:0),B+(t===1?z:0),v+(n-2*k)*z);
 }
 rec(0,0,0,base);return Number.isFinite(lo)?[lo,hi,2*N*n]:null;
}

function* hist(length,N,head=[]){if(length===1){yield [...head,N];return;}for(let x=0;x<=N;x++)yield*hist(length-1,N-x,[...head,x]);}

function verify(){
 let tests=0,infeasible=0;
 for(let n=2;n<=4;n++)for(let N=1;N<=4;N++)for(const h of hist(2*(n+1),N)){
   const q=[h.slice(0,n+1),h.slice(n+1)];
   for(let e1=0;e1<=N;e1++)for(let e2=0;e2<=N;e2++){
    const a=solve(q,e1,e2),b=brute(q,e1,e2);tests++;
    if(a===null)infeasible++;
    if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({q,e1,e2,a,b}));
   }
 }
 const a=solve([[6,2,0],[1,0,1]],1,1),b=solve([[7,0,1],[0,2,0]],1,1);
 if(JSON.stringify(a)!=="[4,12,40]"||JSON.stringify(b)!=="[8,8,40]")throw Error("fixture");
 const dup=solve([[7,2,1],[0,0,0]],1,1);
 return {tests,infeasible,a,b,dup};
}
console.log(JSON.stringify(verify()));
