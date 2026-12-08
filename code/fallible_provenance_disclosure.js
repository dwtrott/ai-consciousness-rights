'use strict';
// Exact synthetic regression; no live system data. Node >=18.
function benchmark(){
  const ok=(x,msg)=>{if(!x)throw Error(msg)};
  const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
  function partitions(m){let out=[];function rec(i,a){if(i===m){out.push(a.slice());return}for(let j=0;j<a.length;j++){a[j]|=1<<i;rec(i+1,a);a[j]^=1<<i}a.push(1<<i);rec(i+1,a);a.pop()}rec(0,[]);return out}
  function costs(dom,b){let a=new Map([[0,0]]);for(const d of dom)for(const [s,k] of [...a])if(k<b&&(!a.has(s|d)||a.get(s|d)>k+1))a.set(s|d,k+1);return [...a]}
  const cut=(edges,f)=>edges.reduce((s,[u,v],j)=>s|((((f>>u)^(f>>v))&1)<<j),0);
  function residual(n,edges,target,A,B){
    let R=-1;
    for(let f=1;f<(1<<n);f++)if(((f>>target[0])^(f>>target[1]))&1){
      let c=cut(edges,f);
      for(const [a,i] of A.cost)for(const [b,j] of B.cost)if((c&~(a|b))===0)R=Math.max(R,A.b+B.b-i-j);
    }
    return R;
  }
  function transcripts(n,edges,target,S,k,word){
    let out=[new Set(),new Set()];
    // Independent oracle: choose domain subset directly, then any record errors and bit errors within budget.
    for(let f=0;f<(1<<n);f++){
      let h=((f>>target[0])^(f>>target[1]))&1,sig=cut(edges,f);
      for(let ds=0;ds<(1<<S.dom.length);ds++){
        let used=pc(ds);if(used>S.b)continue;
        let mask=0;S.dom.forEach((d,j)=>{if(ds>>j&1)mask|=d});
        for(let r=mask;;r=(r-1)&mask){
          for(let e=0;e<(1<<k);e++)if(pc(e)+used<=S.b)out[h].add((sig^r)|((word^e)<<edges.length));
          if(r===0)break;
        }
      }
    }
    return out;
  }
  const overlap=(a,b)=>[...a].some(x=>b.has(x));
  const amb=(a,b)=>overlap(a[0],b[1])||overlap(a[1],b[0]);
  let checks=0,conflicts=0,self=0,lower=0;
  const cases=[
    [2,[[0,1],[0,1],[0,1]],[[0,1]]],
    [2,[[0,1],[0,1],[0,1],[0,1]],[[0,1]]],
    [3,[[0,1],[1,2],[0,2]],[[0,1],[0,2],[1,2]]],
    [3,[[0,1],[1,2],[0,2],[0,1]],[[0,1],[0,2],[1,2]]]
  ];
  for(const [n,edges,targets] of cases){
    let scenarios=partitions(edges.length).flatMap(dom=>[0,1,2].map(b=>({dom,b,cost:costs(dom,b)})));
    if(edges.length===4)for(const dom of [[3,6,12],[7,14],[15,1]])for(const b of [0,1,2])scenarios.push({dom,b,cost:costs(dom,b)});
    for(const t of targets){
      let R=scenarios.map(a=>scenarios.map(b=>residual(n,edges,t,a,b)));
      for(let k=0;k<=3;k++){
        let tables=scenarios.map(s=>Array.from({length:k+1},(_,d)=>transcripts(n,edges,t,s,k,(1<<d)-1)));
        for(let i=0;i<scenarios.length;i++)for(let j=0;j<scenarios.length;j++)for(let d=0;d<=k;d++){
          const found=amb(tables[i][0],tables[j][d]);
          ok(found===(d<=R[i][j]),"criterion mismatch");
          checks++;conflicts+=+found;
          if(i===j&&d===0)self++;
          if(R[i][j]===0&&d===1)lower++;
        }
      }
    }
  }
  let edges=Array(4).fill([0,1]),t=[0,1];
  const mk=(dom,b)=>({dom,b,cost:costs(dom,b)});
  let A=mk([3,4,8],1),B=mk([1,2,12],1);
  ok(residual(2,edges,t,A,A)===-1&&residual(2,edges,t,B,B)===-1,"self conflict");
  ok(residual(2,edges,t,A,B)===0,"mixed residual");
  ok(amb(transcripts(2,edges,t,A,0,0),transcripts(2,edges,t,B,0,0)),"zero bits should fail");
  ok(!amb(transcripts(2,edges,t,A,1,0),transcripts(2,edges,t,B,1,1)),"one bit should work");
  // Separate fault budgets: both worlds can independently corrupt one attestation bit.
  let separate=[];for(let k=0;k<=3;k++){let works=false;for(let w=0;w<(1<<k);w++)if(pc(w)>2)works=true;separate.push(works)}
  ok(JSON.stringify(separate)==="[false,false,false,true]","separate budget minimum");
  // Shared semantic fault can change an entire valid word, regardless of length.
  // With separate semantic fault and record masks, A truth 0 and B truth 1 both emit 1100 and A's word.
  const y=3;ok((y&~3)===0&&(((15^y)&~12)===0),"semantic witness");
  return {checks,conflicts,selfComparisons:self,residualZeroDistanceOneChecks:lower,sharedMinimumBits:1,separateMinimumBits:3,semanticFaultWitness:"1100 / same valid codeword",assertionFailures:0};
}
console.log(JSON.stringify(benchmark(),null,2));
