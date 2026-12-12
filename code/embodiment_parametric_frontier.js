"use strict";
// Exact polynomial parametric Bellman solver; Node >=18, no dependencies.
function verify(){
  const assert=(x,m)=>{if(!x)throw Error(m)};
  const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
  const zero={lo:[0n,1n],c:0n,g:0n};
  const same=(a,b)=>a.c===b.c&&a.g===b.g;
  function solve(M,P,Q,independent=false){
    const J=Math.floor((M-1)/2),m=2*J+1,C=2n**BigInt(m),G=C*Q**BigInt(J);
    const reward=(n,s)=>s===0?G*P**BigInt(n/2)/Q**BigInt(n/2):0n;
    const key=(n,s)=>`${n},${Math.abs(s)}`;
    const dp=new Map();let states=0,segments=0,merges=0;
    function combine(A,B,w){
      let i=0,j=0,lo=[0n,1n];const out=[];
      function add(l,c,g){
        const p={lo:l,c,g};
        if(out.length&&cmp(out.at(-1).lo,l)===0)out.pop();
        if(!out.length||!same(out.at(-1),p))out.push(p);
      }
      for(;;){
        merges++;
        const c=C+(A[i].c+B[j].c)/2n,g=w+(A[i].g+B[j].g)/2n;
        assert((A[i].c+B[j].c)%2n===0n&&(A[i].g+B[j].g)%2n===0n,"integer scale");
        const cut=[g,c],a=A[i+1]?.lo,b=B[j+1]?.lo;
        const next=!a?b:!b?a:cmp(a,b)<=0?a:b;
        if(cmp(cut,lo)<=0){assert(cmp(cut,lo)===0,"crossed zero");add(lo,0n,0n);break}
        add(lo,c,g);
        if(!next||cmp(cut,next)<=0){add(cut,0n,0n);break}
        if(a&&cmp(a,next)===0)i++;
        if(b&&cmp(b,next)===0)j++;
        lo=next;
      }
      for(let k=1;k<out.length;k++){
        const a=out[k-1],b=out[k];
        assert(a.c>b.c&&a.g>b.g,"strict cost/gain ordering");
        assert(cmp(b.lo,[a.g-b.g,a.c-b.c])===0,"support continuity");
      }
      return out;
    }
    function get(n,s){return dp.get(key(n,s))||[zero]}
    for(let n=m-1;n>=0;n--)for(let s=n%2;s<=Math.min(n,m-1-n);s+=2){
      const h=combine(get(n+1,s+1),get(n+1,s-1),reward(n,s));
      dp.set(key(n,s),h);states++;segments+=h.length;
    }
    const root=get(0,0),bound=2+J*(J+1)/2;
    assert(states===(J+1)*(J+2)/2,"state count");
    assert(root.length<=bound,"triangular bound");
    // Independently solve the old Cartesian-product hull on small instances.
    if(independent){
      function hull(points){
        const map=new Map();
        for(const [c,g] of points)if(!map.has(c)||map.get(c)<g)map.set(c,g);
        const h=[];
        for(const p of [...map].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0)){
          if(h.length&&p[1]<=h.at(-1)[1])continue;
          while(h.length>=2){
            const a=h.at(-2),b=h.at(-1);
            if((b[1]-a[1])*(p[0]-b[0])>(p[1]-b[1])*(b[0]-a[0]))break;
            h.pop();
          }h.push(p);
        }return h;
      }
      const old=new Map(),g=(n,s)=>old.get(key(n,s))||[[0n,0n]];
      for(let n=m-1;n>=0;n--)for(let s=n%2;s<=Math.min(n,m-1-n);s+=2){
        const points=[[0n,0n]];
        for(const a of g(n+1,s+1))for(const b of g(n+1,s-1))
          points.push([C+(a[0]+b[0])/2n,reward(n,s)+(a[1]+b[1])/2n]);
        old.set(key(n,s),hull(points));
      }
      const h=g(0,0).reverse();
      assert(h.length===root.length&&h.every((p,i)=>p[0]===root[i].c&&p[1]===root[i].g),"old hull mismatch");
    }
    return {M,vertices:root.length,bound,states,segments,merges};
  }
  const result=[],controls=[];let crossChecks=0;
  for(const M of [...Array.from({length:17},(_,i)=>i+1),25,33,49,65]){
    result.push(solve(M,3367n,4096n,M<=17));if(M<=17)crossChecks++;
  }
  for(const [P,Q] of [[1n,2n],[1n,10n],[9n,10n],[1n,1n]]){
    for(const M of [5,9,17,25]){
      controls.push({r:`${P}/${Q}`,...solve(M,P,Q,M<=17)});if(M<=17)crossChecks++;
    }
  }
  return {result,controls,crossChecks};
}
console.log(JSON.stringify(verify(), null, 2));
