/* Spatial Mechanics V. Coordinate-free observation analysis.
 * Usage: node docs/experiments/blind-relational-geometry.mjs /path/to/numerion-calculator [evidence.json]
 * Node is orchestration, exact independent replay and finite enumeration;
 * primary dynamics, algebra, metric certificates and grammar counts go
 * through the shipping Numerion calculator's documented stdin interface.
 * No external math packages, spatial embedding or historical register map.
 */
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
import {writeFileSync} from "node:fs";

const calc=process.argv[2];
if(!calc)throw Error("Supply the native Numerion calculator executable");
const output=process.argv[3]??"blind-relational-geometry-evidence.json";
const S=376730313461n,N=39,P=4095,TRAIN=2048,MIN_PAIRS=256;
const MASK=n=>(1n<<BigInt(n))-1n;
const bit=(x,i)=>Number(x>>BigInt(i)&1n);
const pop=x=>{let n=0;while(x){x&=x-1n;n++}return n};
const str=x=>String(x);
const factorial=n=>{let x=1n;for(let k=2n;k<=BigInt(n);k++)x*=k;return x};
const hash=x=>createHash("sha256").update(x).digest("hex");
let rng=0x5a170c26;
function random(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return rng>>>0}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;--i){let j=random()%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const range=n=>Array.from({length:n},(_,i)=>i);
function native(lines) {
 const q=spawnSync(calc,["--work","1000000000","--ram","536870912","--display-work","1000000"],{
   input:lines.concat(":quit").join("\n")+"\n",encoding:"utf8",maxBuffer:80*1024*1024,timeout:180000
 });
 assert.equal(q.status,0,q.stderr||String(q.error));const a=q.stdout.trimEnd().split("\n");
 assert.equal(a.length,lines.length,JSON.stringify({lines:lines.length,results:a.length,tail:a.slice(-4)}));
 for(let i=0;i<a.length;i++)assert(!a[i].startsWith("refused"),lines[i].slice(0,160)+" => "+a[i]);
 return a;
}
const scalar=expression=>native([expression])[0];
function vec(a){
 a=a.map(str);if(a.length<=4)return "vector.of_"+["zero","one","two","three","four"][a.length]+"("+a.join(",")+")";
 let k=4*Math.ceil(a.length/8);
 return "vector.concat("+vec(a.slice(0,k))+","+vec(a.slice(k))+")";
}
function mat(rows){return "matrix.from_vector("+rows.length+","+rows[0].length+","+vec(rows.flat())+")"}
const spec=(rows,root)=>"record.pair("+mat(rows)+","+root+")";
const packed=(rows,n)=>rows.reduce((x,r,i)=>x|(r<<BigInt(Math.ceil(n/8)*8*i)),0n);
const transition=parents=>packed(parents.map((j,i)=>(1n<<BigInt(i))^(1n<<BigInt(j))),parents.length);
const stateFromTraces=(traces,t)=>traces.reduce((x,v,i)=>x|(BigInt(bit(v,t))<<BigInt(i)),0n);
function tracesOf(states,n){return range(n).map(i=>states.reduce((x,s,t)=>x|(BigInt(bit(s,i))<<BigInt(t)),0n))}
function referenceStep(x,n){return x^(((x<<1n)|(x>>BigInt(n-1)))&MASK(n))}
function referenceOrbit(x,n,count){const a=[];for(let k=0;k<count;k++){a.push(x);x=referenceStep(x,n)}return a}
function cycleLengths(parent){
 if(parent.some(j=>j<0)||new Set(parent).size!==parent.length)return [];
 const seen=new Set(),lens=[];for(let i=0;i<parent.length;i++)if(!seen.has(i)){let j=i,k=0;do{seen.add(j);k++;j=parent[j]}while(j!==i);lens.push(k)}
 return lens.sort((a,b)=>a-b)
}
function slice(x,start,length){return (x>>BigInt(start))&MASK(length)}
function candidates(ts,start,end){
 const length=end-start-1,m=MASK(length),x=ts.map(t=>slice(t,start,length));
 return ts.map((t,i)=>{let d=(x[i]^slice(t,start+1,length))&m;return range(ts.length).filter(j=>d===x[j])});
}
function lagClasses(ts,start,end,d){
 const length=end-start-d;assert(length>0);
 const map=new Map();for(let i=0;i<ts.length;i++){
   let z=slice(ts[i]^(ts[i]>>BigInt(d)),start,length);
   if(!map.has(z))map.set(z,[]);map.get(z).push(i)
 }
 return [...map.values()].sort((a,b)=>a[0]-b[0])
}
const classSizes=a=>a.map(x=>x.length).sort((a,b)=>a-b);
const pairs=a=>a.reduce((s,x)=>s+x.length*(x.length-1)/2,0);
const equalGroups=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
// No period, factor, or spatial permutation enters the lag search. All
// admissible integer lags are searched; reject the trivial all-equal case.
// Maximum duplicate-pair score, earliest lag on ties. Holdout not consulted.
function discover(ts,train=TRAIN,total=P){
 const cand=candidates(ts,0,train), parent=cand.map(c=>c.length===1?c[0]:-1);
 const held=candidates(ts,train,total);
 let best=null, ties=[],nontrivial=0;
 for(let d=1;d<=Math.min(train,total-train)-MIN_PAIRS;d++){
   const g=lagClasses(ts,0,train,d);
   if(g.length===1||g.length===ts.length)continue;
   nontrivial++;
   let score=pairs(g);
   if(!best||score>best.score){best={lag:d,score,groups:g};ties=[d]}
   else if(score===best.score)ties.push(d);
 }
 return {candidateCounts:cand.map(c=>c.length),parent,uniqueEdges:parent.filter(j=>j>=0).length,
         heldOutEdges:parent.filter((j,i)=>j>=0&&held[i].includes(j)).length,
         cycles:cycleLengths(parent),nontrivialLags:nontrivial,best:best?{
           ...best,ties,validationGroups:lagClasses(ts,train,total,best.lag),
           stable:equalGroups(best.groups,lagClasses(ts,train,total,best.lag))
         }:null}
}
function grammarInside(rows,root){
 const a=native(["G = "+spec(rows,root),"combinatorics.grammar.inside(G)"]);
 return a[1]
}
function grammarCountMaps(counts){
 // All unconstrained one-source assignments, with each valid local
 // choice weight 1/cost 0, invalid local choice weight 0/cost 1.
 // Sum product counts exact fits; count counts *all* maps.
 const rows=[];let k=0,root;
 for(let m of counts){rows.push([k,0,0,0,m,0,1],[k,0,0,0,counts.length-m,1,0]);k++}
 root=0;for(let i=1;i<counts.length;i++){rows.push([k,2,root,i,1,0,1]);root=k++}
 return grammarInside(rows,root)
}
function grammarRefinements(groups){
 // Bell recursion: choose the size of the block containing the first
 // unused labeled element. C(n-1,k-1) alternatives; recurse on rest.
 // No required block size. Each block contributes cost 1.
 const rows=[[0,0,0,0,1,0,1]],max=Math.max(...groups.map(g=>g.length));
 const choose=(n,k)=>factorial(n)/(factorial(k)*factorial(n-k));
 for(let j=1;j<=max;j++)for(let k=1;k<=j;k++)rows.push([j,1,j-k,0,choose(j-1,k-1),1,1]);
 let root=groups[0].length,next=max+1;
 for(const g of groups.slice(1)){rows.push([next,2,root,g.length,1,0,1]);root=next++}
 const out=native(["G = "+spec(rows,root),"combinatorics.grammar.inside(G)",
   "O = combinatorics.grammar.optimal(G,0,256)","record.field(O,0)",
   "D = record.field(O,1)","R = combinatorics.grammar.rank(G,D)",
   "combinatorics.grammar.encode(G,D)","matrix.equal(D,combinatorics.grammar.unrank(G,R,256))"]);
 assert.equal(out.at(-1),"1");
 return {inside:out[1],min:out[3],optimumRank:out[5].split(" = ")[1],code:out[6],roundTrip:out[7]}
}
// Infer quotient-state transition support without an external bit order:
// relative parity projection is invariant under complement and equivariant
// under permutations of the discovered class. Enumerate all words seen.
function relativeWord(ts,g,t){let u=g.reduce((x,i,k)=>x|(bit(ts[i],t)<<k),0),p=pop(BigInt(u))&1;
 return p?u^((1<<g.length)-1):u
}
function stateTransitions(ts,g,start,end){
 const states=new Set(),links=new Map();for(let t=start;t<end;t++)states.add(relativeWord(ts,g,t));
 const words=[...states].sort((a,b)=>a-b),idx=new Map(words.map((w,i)=>[w,i]));
 let count=Array.from({length:words.length},()=>Array(words.length).fill(0));
 for(let t=start;t<end-1;t++){let a=idx.get(relativeWord(ts,g,t)),b=idx.get(relativeWord(ts,g,t+1));count[a][b]++}
 return {words,count,edges:count.flat().filter(x=>x).length}
}
function distances(adj){
 const n=adj.length;return adj.map((_,i)=>{
 let ds=Array(n).fill(-1),q=[i];ds[i]=0;
 for(let k=0;k<q.length;k++)for(const j of adj[q[k]])if(ds[j]<0){ds[j]=ds[q[k]]+1;q.push(j)}
 assert(ds.every(x=>x>=0));return ds
 })
}
function undirected(parent){
 return parent.map((j,i)=>[...new Set([j,...range(parent.length).filter(k=>parent[k]===i)])].sort((a,b)=>a-b))
}
function nativeMetric(d){
 assert(d.every((row,i)=>row.every((x,j)=>x===d[j][i])),"metric must be symmetric");
 const squared=d.map(row=>row.map(x=>x*x));
 // Anchored Gram = (d_0i^2+d_0j^2-d_ij^2)/2. Native exact
 // distance-profile provider forms the Gram and decides PSD/rank.
 const a=native(["D = "+mat(squared),"Q = geometry.euclidean.squared_distance_profile(D)",
  "record.field(Q,0)","record.field(Q,1)","matrix.symmetric_inertia(record.field(Q,2))"]);
 return {valid:a[2],affineRank:a[3],gramInertia:a[4]}
}
function graphBalls(d){let n=d.length;return range(Math.max(...d[0])+1).map(r=>d[0].filter(x=>x<=r).length)}
function distinctTriples(ts,start,end){
 const n=ts.length,ss=ts.map(x=>slice(x,start,end-start)),triples=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if((ss[i]^ss[j]^ss[k])===0n)triples.push([i,j,k]);
 return triples
}

console.error("Native observation generation: 39 anonymous bit traces");
const knownParents=range(N).map(i=>(i+N-1)%N),A=transition(knownParents);
const header=native(["A = "+A,"gf2.dynamics.state_period(39,A,"+S+",4095)",
 "gf2.dynamics.seed_minimal_polynomial(39,A,"+S+")"]);
assert.equal(header[1],String(P));const raw=[];
for(let i=0;i<N;i+=7){
 const sel=range(Math.min(7,N-i)).map(j=>i+j);
 const a=native(["A = "+A,...sel.map(j=>"gf2.dynamics.observable_period_trace(39,A,"+(1n<<BigInt(j))+","+S+",4095)")]);
 raw.push(...a.slice(1).map(BigInt))
}
const ref=referenceOrbit(S,N,P),refTraces=tracesOf(ref,N);
assert.deepEqual(raw,refTraces);
assert.equal(referenceStep(ref.at(-1),N),S);
const perm=shuffle(range(N)),ts=perm.map(i=>raw[i]); // unseen by discover()
const main=discover(ts);
assert.equal(main.uniqueEdges,N);assert.equal(main.heldOutEdges,N);assert.deepEqual(main.cycles,[N]);
assert(main.best?.stable);
assert(main.parent.every((j,i)=>perm[j]===(perm[i]+N-1)%N)); // only after blind selection
const groups=main.best.groups, groupOf=Array(N);
for(let i=0;i<groups.length;i++)for(let j of groups[i])groupOf[j]=i;
const quotient=groups.map(g=>{let p=groupOf[main.parent[g[0]]];assert(g.every(i=>groupOf[main.parent[i]]===p));return p});
console.error("Native algebra and recursive combinatorics");
const anonymousA=transition(main.parent),anonS=stateFromTraces(ts,0),states=range(39).map(t=>stateFromTraces(ts,t));
const rowTape=packed(states,N);
const nativeAlgebra=native(["A = "+anonymousA,"gf2.dynamics.seed_minimal_polynomial(39,A,"+anonS+")",
 "gf2.matrix.rank(39,39,"+rowTape+")",
 "gf2.matrix.kernel_basis(39,39,"+rowTape+")",
 "gf2.dynamics.state_period(39,A,"+anonS+",4095)",
 "H = 2^(2^65536)","R = mod(H,4095)","gf2.dynamics.state_at(39,A,"+anonS+",R)"]);
assert.equal(nativeAlgebra[1],header[2]);assert.equal(nativeAlgebra[4],String(P));
const rank=Number(nativeAlgebra[2]),kernelPacked=BigInt(nativeAlgebra[3]),ker=range(N-rank).map(i=>(kernelPacked>>BigInt(i*40))&MASK(N));
assert(ker.every(k=>ts.reduce((s,t,i)=>s^(bit(k,i)?t:0n),0n)===0n));
const Hres=Number(nativeAlgebra[6].split(" = ").at(-1));
assert.equal(BigInt(nativeAlgebra[7]),stateFromTraces(ts,Hres));
const ambig=scalar("2^("+N+"*("+N+"-"+rank+"))");
const learning=[];
for(let samples of [1,2,3,4,5,6,7,8,9,10,12,16,24,32,39,64]){
 const c=candidates(ts,0,samples+1).map(a=>a.length);
 const fit=c.reduce((p,x)=>p*BigInt(x),1n);
 learning.push({samples,fit:String(fit),uniquelyIdentified:c.filter(x=>x===1).length});
}
const trainMaps=grammarCountMaps(main.candidateCounts);
const earlyMap=grammarCountMaps(candidates(ts,0,7).map(a=>a.length));
const refinement=grammarRefinements(groups);
let expectedCount=(BigInt(N)**BigInt(N)).toString();
assert(trainMaps.startsWith("triple("+expectedCount+",1,"));
const relTrain=groups.map(g=>stateTransitions(ts,g,0,TRAIN)),relTest=groups.map(g=>stateTransitions(ts,g,TRAIN,P));
assert(relTrain.every(r=>r.words.length===4&&r.edges===16));assert(relTest.every(r=>r.words.length===4&&r.edges===16));
let counts=relTrain.concat(relTest).flatMap(r=>r.count.flat());
const localD=distances(relTrain[0].count.map((r,i)=>range(r.length).filter(j=>j!==i&&r[j]>0)));
const fullD=distances(undirected(main.parent)),quotD=distances(undirected(quotient));
console.error("Exact Euclidean metric certificates and geometry controls");
function cycleWitness(parent,d){
 const seq=[0];while(parent[seq.at(-1)]!==0)seq.push(parent[seq.at(-1)]);
 // Four roughly equally spaced positions, recovered graph order only.
 const k=[0,1,2,3].map(i=>seq[Math.floor(i*seq.length/4)]);
 const sub=k.map(i=>k.map(j=>d[i][j]));
 const alpha=[1,-1,1,-1];let q=0;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)q+=alpha[i]*alpha[j]*sub[i][j]**2;
 assert(q>0);return {vertices:k,distances:sub,negativeTypeViolation:q,native:nativeMetric(sub)}
}
const localMetric=nativeMetric(localD),quotMetric=cycleWitness(quotient,quotD),fullMetric=cycleWitness(main.parent,fullD);
assert.equal(localMetric.valid,"1");
assert.equal(quotMetric.native.valid,"0");assert.equal(fullMetric.native.valid,"0");
let relativeTs=ts.map((v,i)=>v^groups[groupOf[i]].reduce((a,j)=>a^ts[j],0n));
const circuitsTrain=distinctTriples(relativeTs,0,TRAIN),circuitsTest=distinctTriples(relativeTs,TRAIN,P);
assert.deepEqual(circuitsTrain,circuitsTest);
// Direct native GF(2) rank of recovered common and relative observations.
const commonTs=ts.map((_,i)=>groups[groupOf[i]].reduce((a,j)=>a^ts[j],0n));
const rankTrace=t=>Number(scalar("gf2.matrix.rank(39,39,"+packed(range(39).map(k=>stateFromTraces(t,k)),39)+")"));
const componentRanks=[rankTrace(commonTs),rankTrace(relativeTs)];
const commonLead=main.best.lag;
const commonLag=groups.map(g=>slice(ts[g[0]]^(ts[g[0]]>>BigInt(commonLead)),0,P-commonLead));
assert(groups.every(g=>g.every(i=>slice(ts[i]^(ts[i]>>BigInt(commonLead)),0,P-commonLead)===commonLag[groupOf[g[0]]])));
const commonSeed=stateFromTraces(commonTs,0),relativeSeed=stateFromTraces(relativeTs,0);
const componentNative=native(["A = "+anonymousA,
 "gf2.dynamics.state_period(39,A,"+commonSeed+",4095)",
 "gf2.dynamics.state_period(39,A,"+relativeSeed+",4095)",
 "gf2.dynamics.seed_minimal_polynomial(39,A,"+commonSeed+")",
 "MR = gf2.dynamics.seed_minimal_polynomial(39,A,"+relativeSeed+")",
 "GCD = gf2.polynomial.gcd("+header[2]+","+((1n<<BigInt(main.best.lag))|1n)+")",
 "number.rational_compare(GCD,MR)"
 ]);
// The selected lag kills relative temporal modes, so its polynomial GCD
// must coincide with the relative seed minimal polynomial.
assert.equal(componentNative[6],"0");

// Second discovery route: finite minimal triple circuits in *raw temporal
// differences*, without applying the grouping-derived parity projection.
// Scan proper divisors of the measured period within the same training cap.
function filterCircuits(t,d,start,end){
 const w=t.map(x=>slice(x^(x>>BigInt(d)),start,end-start-d)),ans=[];
 for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)for(let k=j+1;k<w.length;k++)
  if(w[i]&&w[j]&&w[k]&&w[i]!==w[j]&&w[i]!==w[k]&&w[j]!==w[k]&&(w[i]^w[j]^w[k])===0n)ans.push([i,j,k]);
 return ans;
}
function exactCoverGrammar(circuits,n){
 const masks=circuits.map(g=>g.reduce((u,i)=>u|(1n<<BigInt(i)),0n));
 const rows=[[0,0,0,0,1,0,1]],memo=new Map([[0n,0]]);let next=1;
 function compile(rest){
   if(memo.has(rest))return memo.get(rest);
   if(next>10000)throw Error("exact-cover physical chart cap");
   const first=rest&-rest,children=[];
   for(let i=0;i<masks.length;i++)if((masks[i]&first)&&(masks[i]&rest)===masks[i])children.push(compile(rest^masks[i]));
   const id=next++;memo.set(rest,id);for(let child of children)rows.push([id,1,child,0,1,1,1]);
   if(!children.length)rows.push([id,0,0,0,0,0,1]);
   return id;
 }
 const root=compile(MASK(n));return {states:next,inside:grammarInside(rows,root)}
}
const filterScan=[];
for(let lag=1;lag<=Math.min(TRAIN,P-TRAIN)-MIN_PAIRS;lag++)if(P%lag===0){
 const a=filterCircuits(ts,lag,0,TRAIN),b=filterCircuits(ts,lag,TRAIN,P);
 filterScan.push({lag,triples:a.length,heldOutExact:equalGroups(a,b),
    disjointCover:a.length*3===N&&new Set(a.flat()).size===N,
    sameGroups:equalGroups(a,groups)})
}
const independentLag=Number(componentNative[1]),rawCircuits=filterCircuits(ts,independentLag,0,TRAIN);
assert.deepEqual(rawCircuits,groups);
assert.deepEqual(filterCircuits(ts,independentLag,TRAIN,P),groups);
const cover=exactCoverGrammar(rawCircuits,N);
assert.equal(cover.inside,"triple(1,1,triple(1,13,13))");

// The learned one-step subtraction map R acts bijectively on the
// 3-element fibers. Follow it once around the recovered quotient, then
// induce its permutation of the four observed relative words.
const baseGroup=groups[0],holonomy=baseGroup.map(i=>{
 let j=i;for(let k=0;k<groups.length;k++)j=main.parent[j];
 return baseGroup.indexOf(j)
});
assert(holonomy.every(i=>i>=0));assert.deepEqual(cycleLengths(holonomy),[3]);
const words=relTrain[0].words,wordTransport=words.map(w=>words.indexOf(holonomy.reduce((z,j,i)=>z|(bit(BigInt(w),i)<<j),0)));
assert.deepEqual(cycleLengths(wordTransport),[1,3]);
// All translations appearing as quotient readout differences are verified
// against the learned predecessor relation on both temporal partitions.
let translations=new Set(),lawChecks=0;
for(let t=0;t<P-1;t++)if(t!==TRAIN-1)for(let g of groups){
 let x=relativeWord(ts,g,t),y=relativeWord(ts,g,t+1),incoming=0;
 for(let k=0;k<g.length;k++){
  const j=main.parent[g[k]],pg=groups[groupOf[j]];
  incoming|=bit(BigInt(relativeWord(ts,pg,t)),pg.indexOf(j))<<k
 }
 assert.equal(y,x^incoming);lawChecks++;if(g===baseGroup)translations.add(incoming)
}
assert.deepEqual([...translations].sort((a,b)=>a-b),words);
const generators=[wordTransport,...[...translations].map(v=>words.map(w=>words.indexOf(w^v)))];
const id=range(words.length),perms=[id],seen=new Set([id.join(",")]);
for(let i=0;i<perms.length;i++)for(let g of generators){const q=perms[i].map(k=>g[k]),key=q.join(",");if(!seen.has(key)){seen.add(key);perms.push(q)}}
const orders={};for(let p of perms){let r=[...p],k=1;while(r.some((x,i)=>x!==i)){r=r.map(j=>p[j]);k++}orders[k]=(orders[k]||0)+1}
assert.deepEqual(orders,{1:1,2:3,3:8});
// Native exact matrix certificates for the holonomy permutation M and M^3.
const hm=range(3).map(i=>range(3).map(j=>holonomy[j]===i?1:0));
const holNative=native(["M = "+mat(hm),"matrix.characteristic_polynomial(M)",
 "matrix.equal(matrix.multiply(matrix.multiply(M,M),M),matrix.identity(3))"]);
assert.equal(holNative[2],"1");

console.error("Native pair-impulse intervention scan (all unordered pairs)");
const pairList=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)pairList.push([i,j]);
const pairPeriods={},pairRecords=[],samePeriods=[];
for(let k=0;k<pairList.length;k+=40){
 const chunk=pairList.slice(k,k+40);
 const a=native(["A = "+anonymousA,...chunk.map(([i,j])=>"gf2.dynamics.state_period(39,A,"+((1n<<BigInt(i))|(1n<<BigInt(j)))+",4095)")]);
 for(let z=0;z<chunk.length;z++){
   const [i,j]=chunk[z],p=Number(a[z+1]),same=groupOf[i]===groupOf[j];pairRecords.push([i,j,p]);
   pairPeriods[p]=(pairPeriods[p]||0)+1;
   if(same)samePeriods.push([i,j,p])
 }
}
assert.equal(samePeriods.length,39);
assert(pairRecords.every(([i,j,p])=>(p===1365)===(groupOf[i]===groupOf[j])));
// Factor the native minimal polynomial with the native modular
// squarefree Berlekamp engine; determine each factor's exact time
// order from all divisors of the proved orbit period.
const divs=range(P+1).filter(d=>d>0&&P%d===0);
function coefficients(p){let a=[];for(let x=BigInt(p);x;x>>=1n)a.push(Number(x&1n));return a}
function factorNative(p){
 const a=scalar("polynomial.modular.factor_squarefree_prime(2,"+vec(coefficients(p))+")");
 assert(a.startsWith("pair(1,"),a);
 const fs=JSON.parse(a.slice(7,-1)).map(row=>row.reduce((x,b,i)=>x|(BigInt(b)<<BigInt(i)),0n));
 const mul=native(["F = "+fs[0],...fs.slice(1).map(x=>"F = gf2.polynomial.multiply(F,"+x+")"),"number.rational_compare(F,"+p+")"]);
 assert.equal(mul.at(-1),"0");
 return fs.map(f=>{
  const a=native(["F = "+f,...divs.map(d=>"gf2.polynomial.power_mod(2,"+d+",F)")]);
  let j=a.slice(1).indexOf("1");assert(j>=0);
  return {polynomial:String(f),degree:f.toString(2).length-1,order:divs[j]}
 })
}
const spectralFactors=factorNative(header[2]);
const vtest=(1n<<BigInt(samePeriods[0][0]))|(1n<<BigInt(samePeriods[0][1]));
const impulseMinimal=scalar("gf2.dynamics.seed_minimal_polynomial(39,"+anonymousA+","+vtest+")");
const relativeImpulseFactors=factorNative(impulseMinimal);
const portChecks=[];
for(let [i,j,p] of samePeriods){
 const v=(1n<<BigInt(i))|(1n<<BigInt(j));
 const a=native(["A = "+anonymousA,"K = gf2.dynamics.observable_period_trace(39,A,"+v+","+v+","+p+")",
 "Z = periodic.zero_schedules("+p+",K)","number.rational_compare(Z,2^39+2^105)"]);
 assert.equal(a[3],"0");portChecks.push([i,j,p,"39|d or 105|d"])
}
console.error("Held-out controls: matched seeds, time shuffles, independent phase shifts and other widths");
function summarize(d){return {unique:d.uniqueEdges,held:d.heldOutEdges,cycles:d.cycles,
 lag:d.best?.lag??null,sizes:d.best?classSizes(d.best.groups):[],stable:d.best?.stable??false}}
const controls=[];
function referenceControl(seed,n,name,sourcePermutation=null){
 let r=referenceOrbit(seed,n,P),p=sourcePermutation??shuffle(range(n)),t=tracesOf(r,n);
 const d=discover(p.map(i=>t[i]));
 const rankExpr="gf2.matrix.rank("+n+","+n+","+packed(r.slice(0,n),n)+")";
 return {name,width:n,seed:String(seed),weight:pop(seed),rank:Number(scalar(rankExpr)),...summarize(d)}
}
for(let i=0;i<32;i++){
 let ix=shuffle(range(N)).slice(0,pop(S)),seed=ix.reduce((x,j)=>x|(1n<<BigInt(j)),0n);
 controls.push(referenceControl(seed,N,"same-weight-"+i));
}
for(let n of [15,21,33,35,37,41,45])for(let j=0;j<4;j++){
 const k=2*Math.round(pop(S)*n/N/2),seed=shuffle(range(n)).slice(0,k).reduce((x,i)=>x|(1n<<BigInt(i)),0n);
 controls.push(referenceControl(seed,n,"width-"+n+"-"+j));
}
for(let i=0;i<8;i++){
 const order=shuffle(range(P)),ss=order.map(t=>stateFromTraces(ts,t));
 const time=discover(tracesOf(ss,N));
 const phase=discover(ts.map(x=>{const k=BigInt(random()%P);return ((x>>k)|(x<<BigInt(P)-k))&MASK(P)}));
 controls.push({name:"time-shuffle-"+i,width:N,...summarize(time)},{name:"phase-scramble-"+i,width:N,...summarize(phase)});
}
const evidence={
 checkpoint:"2194b7a1bc60518cb0b4b57b6b7984bd0693dd9c",historicalSeed:String(S),period:P,train:TRAIN,holdout:P-TRAIN,minPairs:MIN_PAIRS,
 inputAssumption:"Synchronous 39-channel circular XOR rule T=I+R, no physical coordinates or supplied neighborhood to inference.",
 traceSHA256:hash(raw.map(x=>x.toString(16)).join("\n")),permutationAfterAnalysis:perm,
 dynamics:{minimalPolynomial:header[2],rank,kernelMasks:ker.map(x=>x.toString(16)),unrestrictedLinearMaps:ambig,hereditaryTimeRemainder:Hres,hereditaryTimeState:nativeAlgebra[7]},
 discovery:main,quotientCycles:cycleLengths(quotient),quotient,learning,
 grammar:{allSparseMapsAndExactFit:trainMaps,firstSixTransitions:earlyMap,refinements:refinement},
 geometry:{local:{distances:localD,native:localMetric},cycle:{balls:graphBalls(fullD),nonEuclideanWitness:fullMetric},quotient:{balls:graphBalls(quotD),nonEuclideanWitness:quotMetric},
 transitionSupport:{train:relTrain.map(x=>x.edges),holdout:relTest.map(x=>x.edges),minCount:Math.min(...counts),maxCount:Math.max(...counts),trainMatrices:relTrain,testMatrices:relTest},
 relativeParityCircuits:circuitsTrain,componentRanks,componentPeriods:componentNative.slice(1,3),componentMinimalPolynomials:[componentNative[3],componentNative[4].split(" = ").at(-1)],lagGCDMatchesRelative:componentNative[6]==="0"},
 secondRoute:{filterScan,independentLag,rawCircuits,exactCover:cover},
 holonomy:{fiberPermutation:holonomy,wordPermutation:wordTransport,observedTranslations:[...translations].sort((a,b)=>a-b),lawChecks,orderHistogram:orders,nativeCharacteristic:holNative[1],nativeCubeIdentity:holNative[2]},
 intervention:{pairPeriods,pairRecords,protectedPorts:portChecks,impulseMinimal,relativeImpulseFactors},
 spectralFactors,
 controls
};
writeFileSync(output,JSON.stringify(evidence,null,2)+"\n");
console.log(JSON.stringify({dynamics:evidence.dynamics,discovery:{edges:main.uniqueEdges,held:main.heldOutEdges,cycles:main.cycles,best:main.best},quotient:evidence.quotientCycles,learning,grammar:evidence.grammar,geometry:{local:evidence.geometry.local,cycle:evidence.geometry.cycle,quotient:evidence.geometry.quotient,componentRanks,componentPeriods:evidence.geometry.componentPeriods,circuits:circuitsTrain.length,transitionCountRange:[Math.min(...counts),Math.max(...counts)]},
 secondRoute:evidence.secondRoute,holonomy:evidence.holonomy,spectralFactors,intervention:{pairPeriods,protectedPorts:portChecks.length,impulseMinimal,relativeImpulseFactors},controlSummary:Object.fromEntries(["same-weight","width-15","width-21","width-33","width-35","width-37","width-41","width-45","time-shuffle","phase-scramble"].map(prefix=>[prefix,controls.filter(c=>c.name.startsWith(prefix)).map(c=>({unique:c.unique,held:c.held,cycles:c.cycles,lag:c.lag,sizes:c.sizes,stable:c.stable,rank:c.rank}))]))},null,2))
