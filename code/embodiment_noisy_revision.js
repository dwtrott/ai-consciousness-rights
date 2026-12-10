// Exact finite-horizon synthetic benchmark; Node >=18, no dependencies.
function audit(){
 const rows=[];let fixedDesigns=0,states=0,bruteTrees=0;
 for(const n of [3,4,5])for(const q of [1,2,3,4,5])for(const [a,b] of [[1,0],[0,1],[1,1],[1,4],[4,1]]){
  const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
  const initial=[pairs.length,...pairs.map(()=>1)], W0=2*pairs.length;
  const branch=(w,i,z)=>w.map((v,k)=>v*(k===0?(z?1:3):(pairs[k-1].includes(i)===Boolean(z)?3:1)));
  const terminal=w=>{const W=w.reduce((x,y)=>x+y,0),D=Math.max(w[0],W-w[0]);let G=0;for(let y=0;y<n;y++){const ws=pairs.map((p,k)=>p.includes(y)?w[k+1]:0);G+=Math.max(W-ws.reduce((x,y)=>x+y,0),...ws)}return a*n*D+b*G};
  const memo=new Map();function dp(w,t){if(!t)return terminal(w);let k=t+":"+w.join();if(memo.has(k))return memo.get(k);let v=Math.max(...Array.from({length:n},(_,i)=>dp(branch(w,i,0),t-1)+dp(branch(w,i,1),t-1)));memo.set(k,v);return v}
  function fixed(w,seq,k=0){if(k===seq.length)return terminal(w);return fixed(branch(w,seq[k],0),seq,k+1)+fixed(branch(w,seq[k],1),seq,k+1)}
  let f=-1;function enumSeq(s,lo){if(s.length===q){fixedDesigns++;f=Math.max(f,fixed(initial,s));return}for(let i=lo;i<n;i++)enumSeq([...s,i],i)}enumSeq([],0);
  let ad=dp(initial,q),den=n*W0*4**q; if(ad<f||ad>(a+b)*den)throw Error("bounds");states+=memo.size;
  // Independent exhaustive tree and direct action/outcome scoring for the 3-action, 3-probe fixture.
  if(n===3&&q===3){
   let best=-1;
   for(let code=0;code<3**7;code++){
    let t=code,tree=[];for(let j=0;j<7;j++){tree.push(t%3);t=Math.floor(t/3)}
    let score=0;
    for(let bits=0;bits<8;bits++){
     let w=initial.slice(),node=0;
     for(let j=0;j<3;j++){let z=(bits>>j)&1,i=tree[node];w=w.map((v,k)=>v*(Boolean(z)===(k>0&&pairs[k-1].includes(i))?3:1));node=2*node+1+z}
     let D=Math.max(w[0],w.slice(1).reduce((s,x)=>s+x,0)),G=0;
     for(let goal=0;goal<n;goal++){let vals=[];for(let x=0;x<n;x++){let v=0;for(let k=0;k<w.length;k++){let y=x;if(k>0&&pairs[k-1].includes(x))y=pairs[k-1].find(j=>j!==x);if(y===goal)v+=w[k]}vals.push(v)}G+=Math.max(...vals)}
     score+=a*n*D+b*G;
    }best=Math.max(best,score);bruteTrees++;
   }if(best!==ad)throw Error("tree disagreement");
  }
  rows.push({n,q,a,b,ad,f,den});
 }
 const get=(a,b)=>rows.find(r=>r.n===3&&r.q===3&&r.a===a&&r.b===b);
 if(get(1,0).ad!==888||get(0,1).ad!==864||get(1,1).ad!==1744||get(1,1).f!==1722)throw Error("fixture");
 if(get(1,0).ad+get(0,1).ad<=get(1,1).ad)throw Error("tradeoff");
 return {configurations:rows.length,strictAdaptive:rows.filter(r=>r.ad>r.f).length,fixedDesigns,states,bruteTrees,rows};
}
console.log(JSON.stringify(audit(), null, 2));
