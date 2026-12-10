'use strict';
// Synthetic finite-state audit; no network, real data or AI interaction.
function runAudit(maxEpoch, mode="safe") {
  // Booleans encoded as 0/1. e is target custody generation, m/a bitsets
  // of issued/received receipts. Durable state survives a modeled crash.
  const initial={e:0,s:1,d:0,v:0,m:0,a:0,c:0,z:0,k:0,w:0};
  const key=s=>JSON.stringify(s);
  const pending=s=>!s.z&&!s.k;
  function steps(s){
    const out=[], add=(name,p)=>{const t={...s,...p}; if(key(t)!==key(s))out.push([name,t]);};
    if(pending(s)){
      if(s.s && !s.v) add("receive authorized record",{v:1});
      if(s.v && !s.d) add("persist record",{d:1});
      if(s.d || (mode==="volatile-receipt"&&s.v)) add("issue receipt",{m:s.m|(1<<s.e)});
      for(let i=0;i<=s.e;i++)if(s.m&(1<<i)) {
        add("deliver receipt "+i,{a:s.a|(1<<i)});
        add("lose receipt "+i,{m:s.m&~(1<<i)});
      }
      if(s.s && (mode==="stale-receipt"?s.a:(s.a&(1<<s.e)))) {
        add("release source custody",mode==="receipt-is-completion"?{s:0,z:1}:{s:0});
      }
      // Change recipients only while source retains the durable obligation.
      // Old issued/received receipts deliberately survive and can replay.
      if(s.s && s.e<maxEpoch) add("rotate target",{e:s.e+1,d:0,v:0,w:0});
      if(!s.s && s.d) {
        if(mode==="split-effect"){
          if(!s.w && s.c<2)add("external effect",{c:s.c+1,w:1});
          if(s.w)add("persist completion",{z:1,w:0});
        }else add("atomic effect and completion",{c:s.c+1,z:1});
      }
      if(s.c===0)add("authorized cancellation",{s:0,d:0,v:0,k:1,w:0});
    }
    if(s.v||s.w)add("crash: lose volatile state",{v:0,w:0});
    return out;
  }
  function bad(s){
    if(pending(s)&&!s.s&&!s.d)return "pending obligation has no durable custodian";
    if(s.z&&s.c!==1)return "completion without exactly one effect";
    if(s.c>1)return "duplicate effect";
    if(s.k&&s.c!==0)return "effect after cancellation";
    return null;
  }
  const states=[initial], links=[null], seen=new Map([[key(initial),0]]);
  let transitions=0, completed=0,cancelled=0, overlaps=0;
  for(let i=0;i<states.length;i++){
    const s=states[i],problem=bad(s);
    if(problem){
      const trace=[];let j=i;while(links[j]){const [parent,name]=links[j];trace.push(name);j=parent;}
      return {maxEpoch,mode,problem,trace:trace.reverse(),state:s,statesDiscovered:states.length,transitions};
    }
    completed+=s.z;cancelled+=s.k;overlaps+=Number(!!(pending(s)&&s.s&&s.d));
    for(const [name,t] of steps(s)){
      transitions++;
      const k=key(t);if(!seen.has(k)){seen.set(k,states.length);states.push(t);links.push([i,name]);}
    }
  }
  return {maxEpoch,mode,states:states.length,transitions,completed,cancelled,overlaps,problem:null};
}

function main(){
  const modes=["volatile-receipt","stale-receipt","receipt-is-completion","split-effect"];
  const safe=[0,1,2,3].map(n=>runAudit(n));
  const negative=modes.map(m=>runAudit(2,m));
  if(safe.some(x=>x.problem)||negative.some(x=>!x.problem))throw Error("unexpected invariant result");
  return {safe,negative};
}

if(require.main===module) console.log(JSON.stringify(main(),null,2));
module.exports={runAudit,main};
