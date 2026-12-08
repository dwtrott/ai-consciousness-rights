'use strict';
// Synthetic finite causal alignment audit. All counts are exact integers.
const span = (a,b) => [0,a,b,a^b];
const d = (f,v) => Array.from({length:8},(_,x)=>((f>>x)^(f>>(x^v)))&1).reduce((a,b)=>a+b,0);
function main(){
  let total=0,wrong=0,fp=0,fn=0,ambig=0,exact=0,controlZero=0,identifiedClassification=0,tri=0,anchored=0,nonuniform=null;
  const assert=(b,m)=>{if(!b)throw Error(m);};
  for(let f=0;f<256;f++){
    const ds=Array.from({length:8},(_,v)=>d(f,v));
    for(let v=0;v<8;v++)for(let w=0;w<8;w++){
      assert(Math.abs(ds[v]-ds[w])<=ds[v^w],"triangle");tri++;
    }
    for(let t=1;t<8;t++)for(let n=1;n<8;n++){
      if(t===n)continue;
      const s=span(t,n),vs=[1,2,3,4,5,6,7].filter(v=>!s.includes(v));
      const lo=Math.min(...vs.map(v=>ds[v])),hi=Math.max(...vs.map(v=>ds[v]));
      anchored++;
      assert(hi-lo<=Math.min(8,ds[t]+ds[n]),"width");
      if(!ds[t]&&!ds[n]){controlZero++;assert(lo===hi,"zero");}
      if(lo!==hi)ambig++;else exact++;
      for(let r of vs){
        total++;
        const truth=ds[r]>0,naive=ds[1]>0;
        if(truth!==naive){wrong++;if(naive)fp++;else fn++;}
        assert(ds[r]>=lo&&ds[r]<=hi,"interval");
        if(lo>0||hi===0)identifiedClassification++;
      }
    }
  }
  outer:for(let f=0;f<256;f++)for(let x=0;x<8;x++)for(let v=1;v<8;v++)for(let w=1;w<8;w++){
    const D=u=>((f>>x)^(f>>(x^u)))&1;
    if(Math.abs(D(v)-D(w))>D(v^w)){
      nonuniform={f,x,v,w,dv:D(v),dw:D(w),dvxorw:D(v^w)};break outer;
    }
  }
  assert(nonuniform!==null,"nonuniform counterexample");
  return {total,wrong,fp,fn,ambig,exact,controlZero,tri,anchored,identifiedClassification,nonuniform};
}
console.log(JSON.stringify(main(),null,2));
