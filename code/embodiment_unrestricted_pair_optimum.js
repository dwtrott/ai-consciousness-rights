'use strict';
// Exact finite arithmetic checks for the proof in research/embodiment-unrestricted-pair-optimum.md.
// Node >=18; no dependencies. Numbers are exact integers in these bounded checks.
function verify(){
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 const c2=n=>n*(n-1)/2, c3=n=>n*(n-1)*(n-2)/6;
 const B=(s,n)=>{let q=Math.floor(s/n);return n*c2(q)+(s%n)*q};
 const G=(C,D)=>B(2*C,D)+(D-4)*B(C,c2(D));
 const L=(C,D)=>B(C*(D-2)+c2(D-3),c3(D));
 const inc=(C,D)=>Math.floor((2*C-2)/D)+Math.floor((2*C-1)/D)+(D-4)*Math.floor((C-1)/c2(D));
 let residues=0,profiles=0, exceptions=[],small=[],slope=[];
 for(let D=5;D<=10;D++){
  const E=c2(D),H=c3(D),delta=c2(D-3);
  for(let C=E;C<2*E;C++){assert(L(C,D)>=G(C,D),`tail ${D},${C}`);residues++}
  let open=0;
  for(let C=2;C<E;C++){
   if(L(C,D)>=G(C,D))continue;
   open++;
   for(let u=0;u<=C;u++)for(let x=0;x<=C-u;x++){
    if(u+x===0)continue;
    for(let z=0;z<=Math.floor((2*u+x)/2);z++){
     const y=2*u+x-2*z,p=C-u-x-y-z;
     if(p<0)continue;
     profiles++;
     const pair=G(p,D)+(x+(D-2)*u)*p+(D-2)*c2(x)+c2(D-1)*x*u+H*c2(u)+u*y;
     const shadow=B(H*u+c2(D-1)*x+(D-2)*p+y,H);
     if(Math.max(pair,shadow)<G(C,D)){
      assert(D===6&&C===5&&u===0&&x===1&&p===3&&y===1&&z===0,"unexpected exception");
      assert(pair===3&&G(C,D)===4,"exception value");
      // Three pair records either contribute at least one themselves,
      // or form a perfect matching and one meets the singleton.
      exceptions.push({D,C,u,x,p,y,z});
     }
    }
   }
  }
  small.push({D,open});
 }
 assert(exceptions.length===1,"exception count");
 for(let D=11;D<=14;D++){
  let E=c2(D),start=Math.floor(D/2)+1,min=Infinity;
  assert(E-6*(D-2)>=0,"period slope");
  for(let C=start;C<start+E;C++){let v=C-2-2*inc(C,D);assert(v>=0,`slope ${D},${C}`);min=Math.min(v,min);residues++}
  slope.push({D,min});
 }
 // Independent enumeration of all row-set multisets at the full exact budget,
 // including empty and protected rows. Direct fault-triple counts, not bounds.
 let designs=0,checks=0;
 for(let D=4;D<=6;D++){
  const masks=Array.from({length:2**D},(_,i)=>i);
  const pop=m=>{let n=0;while(m){n+=m&1;m>>=1}return n};
  const faults=masks.filter(m=>pop(m)===3);
  for(let C=2;C<=(D===6?3:4);C++){
   let best=Infinity,rows=[];
   function rec(start,left,cost){
    if(cost<0||cost>D*left)return;
    if(!left){
     designs++;
     let V=0;
     for(const f of faults){let k=0;for(const s of rows)if((s&f)===s)k++;V+=c2(k)}
     best=Math.min(best,V);return;
    }
    for(let s=start;s<masks.length;s++){rows.push(s);rec(s,left-1,cost-pop(s));rows.pop()}
   }
   rec(0,C,2*C);assert(best===G(C,D),`exhaustive ${D},${C}`);checks++;
  }
 }
 return {residues,profiles,exceptions,small,slope,designs,checks};
}
console.log(JSON.stringify(verify(),null,2));
