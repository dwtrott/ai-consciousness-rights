// Exact finite binary-grid regression for fault-tolerant calibration.
"use strict";
function regression() {
  const D=4;
  const assert=(x)=>{if(!x)throw Error("assertion failed")};
  function* vectors(k, values) {
    if(k===0){yield [];return}
    for(const a of values)for(const rest of vectors(k-1,values))yield [a,...rest];
  }
  function formula(r, masks) {
    let w=0;
    for(const a of masks)for(const b of masks){
      let v=D;
      for(let i=0;i<r.length;i++)if(!((a|b)&(1<<i)))v=Math.min(v,2*r[i]);
      w=Math.max(w,v);
    }
    return w;
  }
  // Oracle: enumerate all candidate true probabilities and check the actual
  // incompatibility mask against each allowed fault mask.
  function candidates(c,r,masks) {
    let out=[];
    for(let p=0;p<=D;p++){
      let bad=0;
      for(let i=0;i<r.length;i++)if(Math.abs(p-c[i])>r[i])bad|=1<<i;
      if(masks.some(a=>(bad&~a)===0))out.push(p);
    }
    return out;
  }
  let designs=0, reports=0, empty=0, disconnected=0;
  for(let k=1;k<=4;k++){
    const all=(1<<k)-1;
    const families=[];
    for(let b=0;b<=k;b++)families.push(Array.from({length:all+1},(_,i)=>i).filter(a=>a.toString(2).replace(/0/g,"").length<=b));
    // Also enumerate every family of up to two maximal masks.
    for(let a=0;a<=all;a++)for(let b=a;b<=all;b++)families.push([a,b]);
    for(const r of vectors(k,[0,1,2]))for(const masks of families){
      const predicted=formula(r,masks);
      let attained=0;
      for(const c of vectors(k,[0,1,2,3,4])){
        const p=candidates(c,r,masks);
        reports++;
        if(!p.length){empty++;continue}
        const width=p[p.length-1]-p[0];
        if(p.length!==width+1)disconnected++;
        assert(width<=predicted);
        attained=Math.max(attained,width);
      }
      assert(attained===predicted);
      designs++;
    }
  }
  assert(formula([1,1,1,1],[7,8])===D);
  assert(formula([0,0,1,1,2],[1,2,4,8,16])===2);
  return {designs,reports,empty,disconnected,failures:0};
}
if(typeof module!=="undefined")module.exports={regression};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(regression()));
