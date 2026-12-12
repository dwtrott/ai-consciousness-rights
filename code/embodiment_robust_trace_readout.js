// Embodiment XXVII: exact synthetic ternary readout checks (Node >=18).
function audit(){
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 // Units D=10. signed score -1,0,+1. Dynamic programming computes
 // worst error over all grid-valued conditional distributions separately at each history.
 const D=10;
 function dp(n,m,w,robust){
   let v=new Map(); for(let s=-n;s<=n;s++)v.set(s,BigInt(s<0?2:s===0?1:0));
   let c=0;
   for(let t=n-1;t>=0;t--){
     let u=new Map();
     for(let s=-t;s<=t;s++){
       let best=-1n;
       for(let z=0;z<=m;z++)for(let b=0;b<=w;b++){
         if(z+b>D)continue;
         if(!robust&&(z!==m||b!==w))continue;
         const x=BigInt(b)*v.get(s-1)+BigInt(z)*v.get(s)+BigInt(D-z-b)*v.get(s+1);
         if(x>best)best=x;
         c++;
       }
       u.set(s,best);
     }
     v=u;
   }
   return [v.get(0),2n*BigInt(D)**BigInt(n),c];
 }
 // Independent enumeration of all iid observation sequences, with fair tie.
 function enumerate(n,m,w){
   let err=0n;
   function f(t,s,p){
     if(t===n){err+=p*BigInt(s<0?2:s===0?1:0);return}
     f(t+1,s-1,p*BigInt(w));f(t+1,s,p*BigInt(m));f(t+1,s+1,p*BigInt(D-m-w));
   }
   f(0,0,1n);return err;
 }
 let configs=0,transitions=0,checks=0;
 for(let m=0;m<=D;m++)for(let w=0;m+2*w<D;w++)for(let n=1;n<=8;n++){
   let [a,d,c]=dp(n,m,w,true),[b]=dp(n,m,w,false);
   assert(a===b,"worst policy differs from iid");
   assert(a===enumerate(n,m,w),"enumeration differs");
   assert(a*2n<=d,"risk above chance");
   configs++;transitions+=c;checks+=3;
 }
 // Nonidentifiable boundary: common channel with equal positive/negative masses.
 let boundaries=0;
 for(let m=0;m<=D;m++)for(let w=0;w<=D-m;w++)if(m+2*w>=D){
   assert(D-m<=2*w,"common law infeasible");boundaries++;
 }
 const rows=[];
 for(let n of [1,3,5,7,9,15,25,50]){
   let [a,d]=dp(n,2,1,false);
   rows.push({n,error:Number(a)/Number(d),numerator:String(a),denominator:String(d)});
 }
 // Same one-call marginal, every repeated readout copies a single draw.
 // With m=.2,w=.1 its Bayes/minimax error is w+m/2=.2 for every n.
 assert(dp(1,2,1,false)[0]===4n,"one-read risk");
 return {configs,transitions,checks,boundaries,rows};
}
console.log(JSON.stringify(audit(),null,2));
