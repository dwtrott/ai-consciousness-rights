"use strict";
// Exact small covering-design enumeration and illustrative expiry traces.
function audit() {
  const assert=(x,m)=>{if(!x)throw Error(m)};
  const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
  const subsets=(n,k)=>Array.from({length:1<<n},(_,i)=>i).filter(x=>pop(x)===k);
  const ceil=(a,b)=>Math.floor((a+b-1)/b);
  const bits=x=>{let b=0;while(2**b<x)b++;return b};
  let cases=0,independent=0,decoded=0,bruteFamilies=0,strictCounting=0,strictBits=0;
  const examples=[];
  for(let n=0;n<=6;n++)for(let k=0;k<=n;k++)for(let f=0;f<=n-k;f++){
    const worlds=subsets(n,k),blocks=subsets(n,k+f);
    const masks=blocks.map(b=>worlds.reduce((s,w,j)=>(w&b)===w?s|(1<<j):s,0));
    const full=(1<<worlds.length)-1;
    const memo=new Map([[0,[]]]);
    function solve(left){
      if(memo.has(left))return memo.get(left);
      const first=left&-left;
      let best=null;
      for(let j=0;j<masks.length;j++)if(masks[j]&first){
        const candidate=[j,...solve(left&~masks[j])];
        if(best===null||candidate.length<best.length)best=candidate;
      }
      memo.set(left,best);return best;
    }
    const chosen=solve(full),opt=chosen.length;
    if(n<=5){
      let brute=blocks.length;
      for(let s=1;s<(1<<blocks.length);s++){
        bruteFamilies++;
        let u=0;
        for(let j=0;j<blocks.length;j++)if(s&(1<<j))u|=masks[j];
        if(u===full)brute=Math.min(brute,pop(s));
      }
      assert(brute===opt,"brute family disagreement");
      independent++;
    }
    for(const w of worlds){
      const j=chosen.find(j=>(w&blocks[j])===w);
      assert(j!==undefined,"uncovered world");
      const r=blocks[j];
      assert((r&w)===w&&pop(r&~w)<=f,"invalid decoder");
      decoded++;
    }
    const count=ceil(worlds.length,subsets(k+f,k).length);
    let sch=1;
    for(let i=k-1;i>=0;i--)sch=ceil((n-i)*sch,k+f-i);
    assert(opt>=sch&&sch>=count,"lower bound");
    if(f===0)assert(opt===worlds.length,"exact membership");
    if(k===1)assert(opt===ceil(n,1+f),"singleton");
    if(k+f===n)assert(opt===1,"full block");
    if(opt>count)strictCounting++;
    if(bits(opt)>bits(count))strictBits++;
    if((n===4&&k===2&&f===1)||(n===6&&k===2)||(n===6&&k===3))examples.push({n,k,f,opt,count,sch,bits:bits(opt),witness:chosen.map(j=>blocks[j].toString(2).padStart(n,"0"))});
    cases++;
  }
  // An expired credential is denied, not identified as completed. Ghost state
  // tracks the actual effect independently of the retained completion record.
  const simulate=(mode)=>{
    let effect=0,record=false,expired=false;
    const invoke=(alias=false)=>{
      if(expired&&!alias&&mode!=="forget-only")return "expired-unresolved";
      if(alias&&mode!=="alias-bypass")return "reconciliation-required";
      if(record)return "blocked";
      effect++;record=true;return "performed";
    };
    const initial=invoke();expired=true;record=false;
    const retry=invoke(mode==="alias-bypass");
    return {initial,retry,effect};
  };
  const expiry=["fenced","forget-only","alias-bypass"].map(mode=>({mode,...simulate(mode)}));
  assert(expiry[0].effect===1&&expiry[0].retry==="expired-unresolved","fence");
  assert(expiry.slice(1).every(x=>x.effect===2),"mutants");
  return {cases,independent,decoded,bruteFamilies,strictCounting,strictBits,examples,expiry};
}
if (typeof module !== "undefined") { module.exports = {audit}; if (require.main === module) console.log(JSON.stringify(audit(),null,2)); }
