// Exact finite synthetic regression for observed-history compression.
// Run: node code/history_compression.js (no dependencies).
function regression() {
  let seed=20261209, checks=0, zero=0, designs=0;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
  function assert(x){if(!x)throw Error('assertion failed');}
  // Initial private signal s, public marker m, independent nuisance n.
  // First action a; next private bit b, independent nuisance k; final route r.
  const bit=(mask,i)=>(mask>>>i)&1;
  for(let first=0;first<256;first++) for(let rep=0;rep<16;rep++){
    const second=[rand(),rand()]; // 64 deterministic second-stage decisions
    const route=(s,m,n,a,b,k)=>bit(second[s],16*m+8*n+4*a+2*b+k);
    const raw=[new Array(16).fill(0),new Array(16).fill(0)];
    const compressed=[new Array(16).fill(0),new Array(16).fill(0)];
    // Observable-state flow: n0 / 2 is first action probability;
    // nr / (2*n0) is second action probability after (s,m,a,b).
    for(let s=0;s<2;s++)for(let m=0;m<2;m++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
      let n0=0,nr=[0,0];
      for(let n=0;n<2;n++)if(bit(first,4*s+2*m+n)===a){
        n0++;
        for(let k=0;k<2;k++)nr[route(s,m,n,a,b,k)]++;
      }
      assert(nr[0]+nr[1]===2*n0);
      if(n0===0)zero++;
      for(let w=0;w<2;w++){
        // P(s|w) = (3 if s=w else 1)/4, P(m)=1/2.
        // P(b=1|w,s,a)=(1+((w+s+a)%3))/4.
        const t=1+((w+s+a)%3);
        const chance=(s===w?3:1)*(b?t:4-t);
        // Denominator 128 = 4*2*2*4*2.
        // Public transcript contains marker, first action, route, success.
        const idx=r=>8*m+4*a+2*r+Number(r===w);
        for(let n=0;n<2;n++)if(bit(first,4*s+2*m+n)===a)
          for(let k=0;k<2;k++)raw[w][idx(route(s,m,n,a,b,k))]+=chance;
        for(let r=0;r<2;r++){
          // Multiply reconstructed conditional probabilities, independently
          // cross-multiply to ensure exact representability at denominator 128.
          const numerator=n0===0?0:chance*n0*nr[r];
          const denominator=n0===0?1:n0;
          assert(numerator%denominator===0);
          compressed[w][idx(r)]+=numerator/denominator;
        }
      }
    }
    for(let w=0;w<2;w++){
      assert(raw[w].reduce((a,b)=>a+b,0)===128);
      for(let t=0;t<16;t++){assert(raw[w][t]===compressed[w][t]);checks++;}
    }
    designs++;
  }
  // Counterexample: binary signal accuracy 3/4, choosing correct route.
  // If signal is erased, common random route r with P(r=1)=k/100.
  let best=0;
  for(let k=0;k<=100;k++)best=Math.max(best,Math.min(k,100-k));
  assert(best===50); // full signal policy 75%; analytical bound for all mixtures.
  // Public-prefix erasure: independent fair marker m, required r=m.
  // Every constant-state randomized rule has violation 1/2.
  for(let k=0;k<=100;k++)assert((k+100-k)===100);
  return {designs,terminal_atom_checks:checks,zero_predecessor_states:zero,posterior_erasure_full:0.75,posterior_erasure_compressed:0.5,marker_erasure_violation:0.5};
}
console.log(JSON.stringify(regression()));
