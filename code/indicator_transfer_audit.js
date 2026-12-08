// Synthetic operational indicator calibration. Node >=18; no dependencies.
// No labels for consciousness or welfare.
function run(){
 const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
 const assert=(v,m)=>{if(!v)throw Error(m)};
 function interval(sl,su,fl,fu,ql,qu){
  let lo=[0,1],hi=[1,1];
  for(const [a,b] of [[sl-fl,qu-fl],[fu-su,fu-ql]]){
   if(a===0){if(b<0)return null;}
   else if(a>0){if(cmp([b,a],hi)<0)hi=[b,a];}
   else{if(cmp([-b,-a],lo)>0)lo=[-b,-a];}
  }
  return cmp(lo,hi)<=0?[lo,hi]:null;
 }
 const funcs=[(r,t)=>r,(r,t)=>r^t,(r,t)=>t,()=>0];
 const fixture=funcs.map((fn,i)=>{
  const label=Number([0,1].some(t=>fn(0,t)!==fn(1,t)));
  const proxy=Number(fn(0,0)!==fn(1,1));
  assert(label===Number(i<2)&&proxy===Number(i%2===0),"mechanism");
  return [label,proxy];
 });
 assert(JSON.stringify([funcs[0](0,0),funcs[0](1,1)])===JSON.stringify([funcs[2](0,0),funcs[2](1,1)]),"positive mimic");
 assert(JSON.stringify([funcs[1](0,0),funcs[1](1,1)])===JSON.stringify([funcs[3](0,0),funcs[3](1,1)]),"negative mimic");
 let boxes=0,checks=0,witnesses=0;
 const N=5;
 const bands=[];for(let l=0;l<=N;l++)for(let u=l;u<=N;u++)bands.push([l,u]);
 for(const [sl,su] of bands)for(const [fl,fu] of bands)for(const [ql,qu] of bands){
  const v=interval(sl,su,fl,fu,ql,qu);boxes++;
  for(let p=0;p<=N;p++){
   const low=p*sl+(N-p)*fl, high=p*su+(N-p)*fu;
   const expected=Math.max(low,N*ql)<=Math.min(high,N*qu);
   const found=v!==null&&cmp(v[0],[p,N])<=0&&cmp([p,N],v[1])<=0;
   assert(expected===found,"interval membership");checks++;
   if(expected){
    const target=Math.max(low,N*ql);
    const d=high-low,num=target-low;
    if(d===0)assert(target===low,"degenerate");
    else {
     const sn=sl*d+(su-sl)*num,fn=fl*d+(fu-fl)*num;
     assert(sn>=sl*d&&sn<=su*d&&fn>=fl*d&&fn<=fu*d,"conditional witness");
     assert(p*sn+(N-p)*fn===target*d,"mixture witness");
    }
    witnesses++;
   }
  }
 }
 const cases=[];
 for(let e=0;e<=10;e++){
  const v=interval(Math.max(0,9-e),Math.min(10,9+e),Math.max(0,1-e),Math.min(10,1+e),5,5);
  cases.push([e/10,...v.map(([a,b])=>a/b)]);
 }
 assert(cmp(interval(8,10,0,2,5,5)[0],[3,8])===0&&cmp(interval(8,10,0,2,5,5)[1],[5,8])===0,"example");
 assert(interval(9,9,1,1,0,0)===null,"incompatible target");
 assert(cmp(interval(5,5,5,5,5,5)[0],[0,1])===0&&cmp(interval(5,5,5,5,5,5)[1],[1,1])===0,"singular");
 return {fixture,boxes,checks,witnesses,cases};
}
console.log(JSON.stringify(run(), null, 2));
