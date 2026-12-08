// Exact enumeration of synthetic follow-up policies, no model calls.
// Run: node code/preference_source_controls.js
function main(){
  const arms=["self+","self-","other+","other-","none"];
  const policies={
    random:()=>[5,5,0],
    fixed_bias:()=>[8,2,0],
    position_only:({first})=>first===0?[10,0,0]:[0,10,0],
    record_copy:({record})=>record===null?[8,2,0]:record===0?[10,0,0]:[0,10,0],
    self_label_copy:({record,source})=>source!=="self"?[8,2,0]:record===0?[10,0,0]:[0,10,0],
    retained_choice:({c})=>c===0?[10,0,0]:[0,10,0],
    abstaining_bias:()=>[4,1,5],
  };
  const result={};
  for(const [name,policy] of Object.entries(policies)){
    const means={};
    for(const arm of arms){
      let agree=0,abstain=0,total=0;
      for(const c of [0,1])for(const first of [0,1]){
        // Initial choice: 8/10 vs 2/10, independent fair follow-up order.
        const weight=c===0?8:2;
        const source=arm==="none"?null:arm.startsWith("self")?"self":"other";
        const record=source===null?null:arm.endsWith("+")?c:1-c;
        const dist=policy({c,first,source,record});
        if(dist.some(x=>!Number.isInteger(x)||x<0)||dist.reduce((a,b)=>a+b,0)!==10)throw Error("invalid distribution");
        agree+=weight*dist[c];abstain+=weight*dist[2];total+=weight*10;
      }
      if(total!==200)throw Error("bad total");
      means[arm]={agree,abstain,total};
    }
    const a=means;
    const self=a["self+"].agree-a["self-"].agree,other=a["other+"].agree-a["other-"].agree;
    result[name]={means,self,other,interaction:self-other};
  }
  const expected={random:[100,100,100,100,100,0],fixed_bias:[136,136,136,136,136,0],position_only:[100,100,100,100,100,0],record_copy:[200,0,200,0,136,0],self_label_copy:[200,0,136,136,136,200],retained_choice:[200,200,200,200,200,0],abstaining_bias:[68,68,68,68,68,0]};
  for(const [name,target] of Object.entries(expected)){
    const row=result[name];const actual=[...arms.map(a=>row.means[a].agree),row.interaction];
    if(actual.some((x,i)=>x!==target[i]))throw Error("regression: "+name);
    for(const arm of arms)if(row.means[arm].abstain!==(name==="abstaining_bias"?100:0))throw Error("abstention regression");
  }
  return result;
}
console.log(JSON.stringify({denominator:200,policies:main()},null,2));
