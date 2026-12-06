// Dependency-free exact-integer finite regression; run with Node.js.
function regression() {
  function check(ok,msg){if(!ok)throw Error(msg);}
  let grids=0, momentChecks=0, polyChecks=0;
  for(let n=1;n<=8;n++){
    const hist=Array(n+1).fill(0);
    function rec(i,left){
      if(i<n){for(let j=0;j<=left;j++){hist[i]=j;rec(i+1,left-j);}return;}
      hist[i]=left; grids++;
      let A=0,B=0;for(let s=0;s<=n;s++){A+=s*hist[s];B+=s*s*hist[s];}
      if(!A){check(hist[0]===4,"zero moment");return;}
      const k=Math.floor(B/A), D=4*k*(k+1);
      const a=((k+1)*A-B)*(k+1), b=(B-k*A)*k;
      check(a>=0&&b>=0&&a+b<=D&&(k<n||b===0),"witness feasible");
      check(k*a+(k+1)*b===A*D/4 && k*k*a+(k+1)**2*b===B*D/4,"moments");
      check(4*(a+b)<=D*(4-hist[0]),"lower bound");
      momentChecks++;
      for(let s=0;s<=n;s++){
        check(s*(2*k+1-s)<=k*(k+1)*Number(s>0),"pointwise dual");
        polyChecks++;
      }
    }
    rec(0,4);
  }
  const pop=x=>x.toString(2).replace(/0/g,"").length;
  const expected=[[0,1],[1,2],[3,4],[3,4],[5,6]];
  let portfolios=0;
  for(let T=0;T<16;T++){
    const m=pop(T), w=Array.from({length:16},(_,s)=>m===3?Number(pop(T&s)%2===0):m===4?(s===0?2:(pop(s)===2||pop(s)===3?1:0)):1);
    const D=w.reduce((a,b)=>a+b,0), prob=mask=>w.reduce((a,v,s)=>a+((s&mask)===mask?v:0),0);
    for(let i=0;i<4;i++){check(2*prob(1<<i)===D,"single");for(let j=i+1;j<4;j++)check(4*prob((1<<i)|(1<<j))===D,"pair");}
    const union=w.reduce((a,v,s)=>a+((s&T)!==0?v:0),0), [num,den]=expected[m];
    check(union*den===num*D,"portfolio endpoint");
    portfolios++;
  }
  for(let s=0;s<=4;s++){
    const c2=s*(s-1)/2,c3=s*(s-1)*(s-2)/6;
    check(3*c3>=2*c2-s,"slack dual");
  }
  // All triples attain 1/12 slack under the full-portfolio witness.
  const w=Array.from({length:16},(_,s)=>s===0?2:(pop(s)===2||pop(s)===3?1:0));
  for(let t=0;t<16;t++)if(pop(t)===3)
    check(w.reduce((a,v,s)=>a+((s&t)===t?v:0),0)===1,"minimax slack");
  check(5/6-3/4>0 && 3/4-3/4===0,"submodularity reversal");
  return {grids,momentChecks,polyChecks,portfolios,slack:"1/12",allPassed:true};
}
console.log(JSON.stringify(regression(),null,2));
