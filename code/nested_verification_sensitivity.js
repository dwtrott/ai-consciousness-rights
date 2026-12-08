// Dependency-free integer-count solver and regression. Run: node code/nested_verification_sensitivity.js
function nestedVerification(){
  const assert=(p,msg)=>{if(!p)throw Error(msg)};
  // Each cell [q,m,y,cap] is oriented toward favorable endpoint (T1 or 1-T0).
  // Gamma = a/b >= 1; null means unrestricted missingness. Counts are integers.
  function cellOptions([q,m,y,cap],gamma){
    const u=q-m,out=[];
    for(let x=0;x<=m;x++){
      const cost=Math.abs(x-y);if(cost>cap)continue;
      let lo=0,hi=u;
      if(m&&gamma){
        const [a,b]=gamma;
        lo=Math.ceil(b*u*x/(a*(m-x)+b*x));
        hi=Math.floor(a*u*x/(b*(m-x)+a*x));
      }
      if(lo<=hi)out.push([cost,x+lo,x+hi]);
    }
    return out;
  }
  function endpoints(cells,B,gamma){
    let lo=Array(B+1).fill(Infinity),hi=Array(B+1).fill(-Infinity);lo[0]=hi[0]=0;
    for(const cell of cells){
      const l=Array(B+1).fill(Infinity),h=Array(B+1).fill(-Infinity);
      for(const [c,v,w] of cellOptions(cell,gamma))for(let i=0;i+c<=B;i++){
        l[i+c]=Math.min(l[i+c],lo[i]+v);h[i+c]=Math.max(h[i+c],hi[i]+w);
      }
      lo=l;hi=h;
    }
    const l=Math.min(...lo),h=Math.max(...hi);
    return l===Infinity?null:[l,h];
  }
  // Independent enumeration of actual reference false negatives, false positives,
  // and unverified truth; cross products rather than rational endpoint formulas.
  function bruteCell([q,m,y,cap],gamma){
    const u=q-m,out=[];
    for(let down=0;down<=y;down++)for(let up=0;up<=m-y;up++){
      const c=down+up;if(c>cap)continue;
      const x=y-down+up;
      for(let z=0;z<=u;z++){
        if(gamma&&m){
          const [a,b]=gamma;
          if(b*x*(u-z)>a*z*(m-x)||b*z*(m-x)>a*x*(u-z))continue;
        }
        out.push([c,x+z]);
      }
    }
    return out;
  }
  function brute(cells,B,gamma){
    let l=Infinity,h=-Infinity;
    function visit(i,c,t){
      if(i===cells.length){l=Math.min(l,t);h=Math.max(h,t);return}
      for(const [e,v] of bruteCell(cells[i],gamma))if(c+e<=B)visit(i+1,c+e,t+v);
    }
    visit(0,0,0);return l===Infinity?null:[l,h];
  }
  const cells=[];
  for(let q=0;q<=4;q++)for(let m=0;m<=q;m++)for(let y=0;y<=m;y++)for(let c=0;c<=m;c++)cells.push([q,m,y,c]);
  let comparisons=0,infeasible=0;
  for(const a of cells)for(const b of cells)for(const gamma of [null,[1,1],[2,1],[3,2],[4,1]]){
    for(let B=0;B<=a[1]+b[1];B++){
      const got=endpoints([a,b],B,gamma),want=brute([a,b],B,gamma);
      assert(JSON.stringify(got)===JSON.stringify(want),"DP vs brute");
      comparisons++;if(!got)infeasible++;
    }
  }
  const fixtures={};
  for(const gamma of [[1,1],[4,1],[9,1],null]){
    for(const B of [0,2]){
      const k=JSON.stringify([gamma,B]),e=endpoints([[100,20,16,20],[100,20,16,20]],B,gamma);
      fixtures[k]=e.map(x=>x-100);
    }
  }
  assert(fixtures["[[4,1],0]"][0]===12,"positive");
  assert(fixtures["[[4,1],2]"][0]===0,"integer boundary");
  assert(fixtures["[null,0]"][0]===-68,"arbitrary missing");
  assert(fixtures["[[1,1],0]"][0]===60,"exchangeability");
  assert(endpoints([[3,2,1,0]],0,[1,1])===null,"lattice infeasibility");
  assert(JSON.stringify(endpoints([[3,2,1,2]],1,[1,1]))==="[0,3]","lattice correction");
  return {cells:cells.length,comparisons,infeasible,fixtures,fixtureChecks:6};
}
console.log(JSON.stringify(nestedVerification(),null,2));
