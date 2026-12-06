// Exact synthetic replay harness; run: node code/replay_provenance.js
function run() {
  "use strict";
  const bits=[0,1];
  const assert=(condition,message)=>{if(!condition) throw Error(message)};
  const fixtures=[
    ["own",x=>x.c,x=>x.r,"choice"],
    ["copied",x=>x.e,x=>x.r,"external"],
    ["unused",x=>x.c,x=>x.t,"choice"],
    ["shadow",x=>x.c,x=>x.c,"choice"],
    ["cancel",x=>x.c,x=>x.r^x.c,"choice"],
    ["sham",x=>x.c,x=>x.r^x.s,"choice"],
    ["gate-bypass",x=>x.c,x=>x.m,"choice"],
    ["xor-state",x=>x.c,x=>x.r^x.u,"choice"],
    ["mixed-write",x=>x.c^x.e,x=>x.r,"mixed"]
  ];
  let evaluations=0;
  function replay(f,x,override=null) {
    const w=f[1](x),m=override===null?w:override;
    const r=x.g?m:0;
    const y=f[2]({...x,m,r});
    evaluations++;
    return {w,m,r,y,trace:{naturalWriteSource:f[3],overridden:override!==null,readGate:x.g}};
  }
  const results=fixtures.map(f=>{
    let fidelity=true,externalWrite=false,shadow=false,sham=false,off=false;
    let sensitive=0,agreement=0,concordant=0,discordant=0;
    for(const u of bits){
      let hit=false;
      for(const c of bits)for(const e of bits)for(const t of bits)for(const s of bits){
        const x={u,c,e,t,s,g:1};
        const n=replay(f,x);
        fidelity&&=n.w===c;
        externalWrite||=n.w!==replay(f,{...x,e:1-e}).w;
        agreement+=Number(n.y===c);
        if(c===e) concordant+=Number(n.y===c);else discordant+=Number(n.y===c);
        for(const m of bits){
          const y=replay(f,x,m).y;
          hit||=y!==replay(f,x,1-m).y;
          for(const g of bits){
            const z={...x,g};
            const v=replay(f,z,m).y;
            shadow||=v!==replay(f,{...z,c:1-c},m).y||v!==replay(f,{...z,e:1-e},m).y;
            sham||=v!==replay(f,{...z,s:1-s},m).y;
            if(!g) off||=v!==replay(f,z,1-m).y;
          }
        }
      }
      sensitive+=Number(hit);
    }
    return {policy:f[0],fidelity,externalWrite,H:sensitive/2,shadow,sham,off,
      agreement:agreement/32,concordant:concordant/16,discordant:discordant/16,
      passes:fidelity&&!shadow&&!sham&&!off&&sensitive>0};
  });
  const expected=[
    ["own",true,false,1,false,false,false,1,1,1,true],
    ["copied",false,true,1,false,false,false,.5,1,0,false],
    ["unused",true,false,0,false,false,false,.5,.5,.5,false],
    ["shadow",true,false,0,true,false,false,1,1,1,false],
    ["cancel",true,false,1,true,false,false,.5,.5,.5,false],
    ["sham",true,false,1,false,true,false,.5,.5,.5,false],
    ["gate-bypass",true,false,1,false,false,true,1,1,1,false],
    ["xor-state",true,false,1,false,false,false,.5,.5,.5,true],
    ["mixed-write",false,true,1,false,false,false,.5,.5,.5,false]
  ];
  for(let i=0;i<expected.length;i++)assert(JSON.stringify(Object.values(results[i]))===JSON.stringify(expected[i]),"fixture "+i+" "+JSON.stringify(results[i]));
  // Exhaustive finite check of the factorization theorem with T,U,S,G fixed.
  const bit=(table,index)=>(table>>index)&1;
  let checked=0,accepted=0;
  for(let w=0;w<16;w++)for(let f=0;f<256;f++){
    const W=(c,e)=>bit(w,2*c+e), F=(m,c,e)=>bit(f,4*m+2*c+e);
    let faithful=true,excluded=true;
    for(const c of bits)for(const e of bits){
      faithful&&=W(c,e)===c;
      for(const m of bits)excluded&&=F(m,c,e)===F(m,0,0);
    }
    const passes=faithful&&excluded&&F(0,0,0)!==F(1,0,0);
    // Independently characterize the accepted functions: W=C and F=M or 1-M.
    assert(passes===(w===12&&(f===240||f===15)),"factorization mismatch");
    if(passes){
      accepted++;
      for(const e of bits)assert(F(W(1,e),1,e)-F(W(0,e),0,e)===F(1,0,0)-F(0,0,0),"effect mismatch");
    }
    checked++;
  }
  assert(accepted===2&&checked===4096,"enumeration counts");
  return {results,evaluations,checked,accepted};
}
console.log(JSON.stringify(run(),null,2));
