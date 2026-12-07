// Dependency-free finite regression; no empirical AI data.
function check() {
 const assert=(p,msg)=>{if(!p)throw Error(msg)};
 const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
 let games=0, pairs=0, families=0, cellChecks=0, auditChecks=0;
 for(let n=2;n<=8;n++)for(let k=1;k<n;k++){
   const all=(1<<n)-1, sets=Array.from({length:1<<n},(_,i)=>i).filter(x=>pop(x)===k), N=sets.length;
   games++;
   for(const a of sets){
     let sum=0, successes=0;
     for(const w of sets){
       // Independent simulation: serve a in flexible slots, then singleton slots for complement of w.
       let served=a;
       for(let i=0;i<n;i++)if(!((w>>i)&1))served|=1<<i;
       const count=pop(served);
       assert(count===n-k+pop(a&w),"count");
       assert((count===n)===(a===w),"unique success");
       sum+=count;successes+=+(count===n);pairs++;
     }
     assert(successes===1 && n*sum===N*(n*(n-k)+k*k),"symmetric row");
   }
   for(const w of sets){
     let sum=0;for(const a of sets)sum+=pop(a|(all^w));
     assert(n*sum===N*(n*(n-k)+k*k),"symmetric column");
   }
   for(let m=1;m<=N;m++){
     const cells=Array.from({length:m},()=>[]);
     sets.forEach((w,i)=>cells[i%m].push(w));
     const L=Math.max(...cells.map(c=>c.length));
     assert(L===Math.ceil(N/m),"balanced partition");
     for(const c of cells)for(const w of c){
       assert(c.filter(a=>(a|(all^w))===all).length===1,"cell lottery");
     }
     auditChecks++;
   }
   if(n<=4)for(let mask=1;mask<(1<<N);mask++){
     const H=sets.filter((_,i)=>(mask>>i)&1);families++;
     // For an arbitrary information cell, every action covers at most one world;
     // uniform on admissible worlds covers each exactly once.
     for(const a of sets){assert(H.filter(w=>(a|(all^w))===all).length<=1,"cell upper bound");cellChecks++}
     for(const w of H){assert(H.filter(a=>(a|(all^w))===all).length===1,"cell lower bound");cellChecks++}
   }
 }
 return {games,pairs,families,cellChecks,auditChecks,failures:0};
}
console.log(JSON.stringify(check(),null,2));
