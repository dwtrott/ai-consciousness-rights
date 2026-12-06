'use strict';
function regression(){
  function assert(b,msg){if(!b)throw Error(msg)}
  function run(n){
    const hist=Array(8).fill(0), states=[];let visited=0;
    function enumerate(i,left){
      if(i===7){
        hist[i]=left;visited++;
        const [a,b,c]=[4,2,1].map(mask=>hist.reduce((s,v,j)=>s+((j&mask)?v:0),0));
        if(a!==n/2||b!==n/2||c!==n/2)return;
        states.push([hist[6]+hist[7],hist[5]+hist[7],hist[3]+hist[7]]);
        return;
      }
      for(let k=0;k<=left;k++){hist[i]=k;enumerate(i+1,left-k)}
    }
    enumerate(0,n);
    function extrema(xs,offset){
      let lo=Infinity,hi=-Infinity;
      for(const [ab,ac] of xs){const d=ac-ab-offset;lo=Math.min(lo,d);hi=Math.max(hi,d)}
      return [lo,hi];
    }
    function regret(xs,offset){const [lo,hi]=extrema(xs,offset);return Math.max(0,Math.min(-lo,hi))}
    let checks=0;
    for(const offset of [0,n/4]){
      assert(regret(states,offset)===n/2-offset,"baseline");checks++;
      for(let q=0;q<=n/2;q++){
        const ab=states.filter(s=>s[0]===q),bc=states.filter(s=>s[2]===q);
        const [l,u]=extrema(ab,offset),[l2,u2]=extrema(bc,offset);
        assert(l===-q-offset && u===n/2-q-offset,"AB fiber");
        assert(l2===-n/2+q-offset && u2===n/2-q-offset,"BC fiber");checks+=2;
      }
      for(let e=0;e<=n/2;e++){
        let R=0,Rbc=0;
        for(let y=-e;y<=n/2+e;y++){
          const f=states.filter(s=>Math.abs(s[0]-y)<=e),g=states.filter(s=>Math.abs(s[2]-y)<=e);
          if(f.length)R=Math.max(R,regret(f,offset));
          if(g.length)Rbc=Math.max(Rbc,regret(g,offset));
        }
        assert(R===Math.min(n/2-offset,n/4+e),"noisy AB");
        assert(Rbc===n/2-offset,"noisy BC");checks+=2;
      }
      for(let x=0;x<=n/2;x++)for(let y=0;y<=n/2;y++){
        const f=states.filter(s=>s[0]===x&&s[1]===y);
        assert(f.length>0&&regret(f,offset)===0,"joint fiber");checks++;
      }
    }
    return {n,visited,admissible:states.length,checks};
  }
  return [4,8,12].map(run);
}
console.log(JSON.stringify(regression(),null,2));
