// Exact finite synthetic regression; run with node >=18.
(function regression(){
 const assert=(c,m)=>{if(!c)throw Error(m)};
 // All probabilities integer multiples of 1/8; joint denominator 8^(n+2).
 const law=(p,c,h)=>{const n=p.length,M=1<<n, joint=[Array(M).fill(0),Array(M).fill(0)],w=Array(M).fill(0);
 for(let x=0;x<2;x++)for(let k=0;k<2;k++)for(let y=0;y<M;y++){
 let mass=(x?h:8-h)*(k?c:8-c);
 for(let j=0;j<n;j++) mass*=(((y>>j)&1)===(x^k))?p[j]:8-p[j];
 joint[x][y]+=mass;w[y]+=mass;
 }
 return {joint,w,D:8**(n+2)};
 };
 const moment=(a,mask)=>a.w.reduce((s,v,y)=>{let b=y&mask,r=1;while(b){r=-r;b&=b-1;}return s+r*v},0);
 const opt=a=>a.joint[0].reduce((s,v,y)=>s+Math.max(v,a.joint[1][y]),0);
 let designs=0,worlds=0,cellChecks=0,moments=0,anchorChecks=0,policyChecks=0,anchorMixtureChecks=0;
 for(let n of [3,4])for(let k=0;k<4**n;k++){
 const p=Array.from({length:n},(_,j)=>5+((k>>(2*j))&3));const base=law(p,0,4);designs++;
 for(let c=0;c<=4;c++){
 const a=law(p,c,4);worlds++;
 for(let y=0;y<a.w.length;y++){assert(a.w[y]===base.w[y],"unlabeled law");cellChecks++;}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){assert(64*moment(a,(1<<i)|(1<<j))===a.D*(2*p[i]-8)*(2*p[j]-8),"pair moment");moments++;}
 assert(8*(2*opt(a)-a.D)===(8-2*c)*(2*opt(base)-base.D),"Bayes contraction");
 if(n===3){for(let f=0;f<256;f++){let hit=0,hit0=0;for(let y=0;y<8;y++){const z=(f>>y)&1;hit+=a.joint[z][y];hit0+=base.joint[z][y];}assert(8*(2*hit-a.D)===(8-2*c)*(2*hit0-base.D),"decoder contraction");policyChecks++;}}
 for(let h of [0,1,2,3,5,6,7,8]){
 const b=law(p,c,h),b0=law(p,0,h),bf=law(p,0,8-h);
 for(let i=0;i<n;i++){assert(512*moment(b,1<<i)===b.D*(8-2*h)*(8-2*c)*(2*p[i]-8),"anchor moment");anchorChecks++;}
 for(let y=0;y<b.w.length;y++){assert(8*b.w[y]===(8-c)*b0.w[y]+c*bf.w[y],"anchor mixture");anchorMixtureChecks++;}
 }
 }
 }
 const a=law([7,7,7],0,4),b=law([7,7,7],2,4),d=law([7,7,7],4,4);
 assert(opt(a)/a.D===245/256,"example");assert(opt(b)/b.D===373/512,"quarter common fault");assert(opt(d)/d.D===.5,"fair common fault");
 console.log(JSON.stringify({designs,worlds,cellChecks,moments,anchorChecks,anchorMixtureChecks,policyChecks,example:[opt(a)/a.D,opt(b)/b.D,opt(d)/d.D]}));
})();
