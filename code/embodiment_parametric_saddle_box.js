// Uniform outward-rounded BigInt interval certificate; no dependencies.
// Run with node (native Node not tested in this contribution).
function certificate(){
const S=10n**45n;
const floor=(a,b)=>{if(b<0n){a=-a;b=-b}let q=a/b;return a<0n&&a%b!==0n?q-1n:q};
const ceil=(a,b)=>-floor(-a,b);
const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
const dec=x=>{let t=String(x),sign=t.startsWith('-')?-1n:1n;if(sign<0)t=t.slice(1);let [a,b='']=t.split('.');return sign*(BigInt(a||'0')*S+BigInt(b||'0')*10n**BigInt(45-b.length))};
const I=(a,b=a)=>[dec(a),dec(b)], zero=I(0),one=I(1);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>{let z=a.flatMap(x=>b.map(y=>x*y));return [floor(min(z),S),ceil(max(z),S)]};
const rat=(a,b)=>[floor(BigInt(a)*S,BigInt(b)),ceil(BigInt(a)*S,BigInt(b))];
const norm=a=>max([a[1],-a[0]]),num=a=>Number(a)/Number(S);
const sum=a=>a.reduce(add,zero),pow=(a,n)=>{let z=one;for(let i=0;i<n;i++)z=mul(z,a);return z};
const pa=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]||zero,b[i]||zero));
const ps=(a,s)=>a.map(x=>mul(x,s));
const pm=(a,b)=>{let z=Array(a.length+b.length-1).fill(zero);a.forEach((x,i)=>b.forEach((y,j)=>z[i+j]=add(z[i+j],mul(x,y))));return z};
const tr=a=>{while(a.length>1&&norm(a[a.length-1])===0n)a.pop();return a};
const comp=(a,b)=>tr(a.reduceRight((z,x)=>pa(pm(z,b),[x]),[zero]));
const ev=(a,x)=>a.reduceRight((z,y)=>add(mul(z,x),y),zero);
const der=a=>a.slice(1).map((x,i)=>mul(x,I(i+1)));
const mix=(a,b,w)=>pa(b,ps(pa(a,ps(b,I(-1))),w));
const P=a=>a.map(x=>I(x));
function tree(t){if(t==='A')return [[one],[zero]];if(t==='B')return [[zero],[zero]];let [a,n]=tree(t[0]),[b,m]=tree(t[1]);return [pa(pm(P([1,-1]),a),pm(P([0,1]),b)),pa([one],pa(pm(P([1,-1]),n),pm(P([0,1]),m)))]}
const [A,N]=tree(['A',[['A','B'],'B']]),[B,M]=tree(['A',[['A',[['A','B'],'B']],'B']]),D=P([0,'-.05','.2','-.25','.1']);
const center=['.305511256240700','.653461172909227','.454592213728147','.319046190043558'].map(x=>I(x));
function eq(x,e,c){let [a,b,w,p]=x;let loss=(W,K,l)=>{let r=[l?e:neg(e),one];return pa(pm(D,pa(comp(W,r),[I(l?-1:0)])),ps(comp(K,r),c))};
let L3=loss(A,N,true),L5=loss(B,M,true),H3=loss(A,N,false),H5=loss(B,M,false);
let DL=pa(L3,ps(L5,I(-1))),DH=pa(H3,ps(H5,I(-1))),L=pa(L5,ps(DL,w)),H=pa(H5,ps(DH,w));
let l=ev(DL,a),h=ev(DH,b),ld=ev(der(DL),a),hd=ev(der(DH),b),la=ev(der(L),a),hb=ev(der(H),b);
return {L,H,f:[la,hb,sub(ev(L,a),ev(H,b)),add(mul(p,l),mul(sub(one,p),h))],J:[[ev(der(der(L)),a),zero,ld,zero],[zero,ev(der(der(H)),b),hd,zero],[la,neg(hb),sub(l,h),zero],[mul(p,ld),mul(sub(one,p),hd),zero,sub(l,h)]]}}
function inv(j){let z=j.map((row,i)=>[...row.map(x=>num(x[0])),...Array.from({length:4},(_,k)=>+(i===k))]);for(let i=0;i<4;i++){let k=i;for(let t=i+1;t<4;t++)if(Math.abs(z[t][i])>Math.abs(z[k][i]))k=t;[z[i],z[k]]=[z[k],z[i]];let v=z[i][i];z[i]=z[i].map(x=>x/v);for(let k=0;k<4;k++)if(k!==i){let v=z[k][i];z[k]=z[k].map((x,t)=>x-v*z[i][t])}}return z.map(row=>row.slice(4).map(x=>I(x.toFixed(16))))}
const R=inv(eq(center,I('.1'),I('.00005')).J),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i])));
const C=(n,k)=>{let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a};
function run(er,cr,rr){let e=add(I('.1'),[-dec(er),dec(er)]),c=add(I('.00005'),[-dec(cr),dec(cr)]),rad=dec(rr),box=center.map(x=>add(x,[-rad,rad])),[a,b,w,p]=box;
let z=eq(center,e,c),{L,H,J}=eq(box,e,c),res=max(R.map(row=>norm(dot(row,z.f)))),contr=max(R.map((row,i)=>row.reduce((v,_,k)=>v+norm(sub(I(+(i===k)),dot(row,J.map(x=>x[k])))),0n)));
let stage='contraction',checks=0;const assert=(ok,msg)=>{if(!ok)throw Error(stage+': '+msg)};
try{assert(contr<S/2n&&res<rad/2n,`res ${num(res)}, contr ${num(contr)}`);
let W=tr(mix(A,B,w)),K=tr(mix(N,M,w)),U=ev(L,a);
function bern(poly,l,h,k){poly=tr(poly);let n=poly.length-1;for(let j=0;j<k;j++){let p=comp(poly,[add(l,mul(sub(h,l),rat(j,k))),mul(sub(h,l),rat(1,k))]);for(let i=0;i<=n;i++){let v=sum(Array.from({length:i+1},(_,t)=>mul(p[t]||zero,rat(C(i,t),C(n,t)))));assert(v[0]>=0n,`${j}/${k}, coefficient ${i}: ${num(v[0])}`);checks++}}}
stage='shape';for(let [poly,l,h] of [[ps(der(W),I(-1)),I(0),I(1)],[der(K),I(0),I('.61')],[pa([I('-.5')],ps(der(W),I(-1))),I('.39'),I(1)],[pa([I(3)],ps(der(K),I(-1))),I(0),I(1)]])bern(poly,l,h,20);
assert(e[1]<dec('.11')&&e[0]>dec('.09')&&c[0]>0n&&mul(I(11),c)[1]<U[0],'parameter bounds');
stage='primal';for(let [poly,l,x,y,h] of [[L,I(0),I('.29'),I('.32'),I('.5')],[H,I('.5'),I('.64'),I('.67'),I(1)]]){bern(ps(der(der(poly)),I(-1)),x,y,20);bern(pa([U],ps(poly,I(-1))),l,x,100);bern(pa([U],ps(poly,I(-1))),y,h,100)}
assert(a[0]>dec('.29')&&a[1]<dec('.32')&&b[0]>dec('.64')&&b[1]<dec('.67')&&w[0]>0n&&w[1]<S&&p[0]>0n&&p[1]<S,'root interior');
stage='dual';let R0=add(a,e),R1=sub(b,e),m=neg(ev(D,a)),v=ev(D,b),next=Array(41).fill(zero),opts={};
for(let n=39;n>=0;n--){let now=[];for(let s=0;s<=n;s++){let x=mul(p,mul(pow(R0,s),pow(sub(one,R0),n-s))),y=mul(sub(one,p),mul(pow(R1,s),pow(sub(one,R1),n-s)));let o=[mul(v,y),mul(m,x),add(mul(c,add(x,y)),add(next[s],next[s+1]))];opts[`${n},${s}`]=o;now.push([min(o.map(z=>z[0])),min(o.map(z=>z[1]))])}next=now}
let strict={'0,0':2,'1,0':0,'1,1':2,'2,1':2,'2,2':1,'3,1':0,'4,2':2,'4,3':1,'5,2':0,'5,3':1};
for(let [s,k] of Object.entries(strict))assert(opts[s].every((x,i)=>i===k||opts[s][k][1]<x[0]),s);
let o=opts['3,2'];assert(o[0][0]>max([o[1][1],o[2][1]]),'tie A');
stage='uniqueness';assert(sub(mul(m,pow(sub(one,R0),2)),mul(c,sub(I(2),R0)))[0]>0n,'nonzero slope');
return {ok:true,er,cr,rr,res:num(res),contr:num(contr),checks,U:U.map(num)};
}catch(err){return {ok:false,er,cr,rr,res:num(res),contr:num(contr),checks,error:String(err)}}
}
return {polynomials:[A,B,N,M].map(z=>z.map(x=>num(x[0]))),results:[run('.000000000001','.000000000000001','.0000001'),run('.00000000001','.00000000000001','.000001'),run('.0000000001','.0000000000001','.00001'),run('.000000001','.000000000001','.0001')]};
}
const result=certificate(); console.log(JSON.stringify(result,null,2)); if(!result.results[0].ok) throw Error('baseline parameter box not certified');
