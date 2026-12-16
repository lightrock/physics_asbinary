# Z₀ machine — triangular relational rotor and synchronization-sensitive observation

**Exploratory experiment, December 16, 2026.** This follows Francom's suggestion to look for persistent electron-like activity near tetrahedral pointer relationships, before constructing a whole-apparatus interference model. These structures are native-bit-model candidates, not electrons, spinors, photons or measured physical particles.

## 1. Reversible minimal coupling

Keep the original 39-bit ring transformation $T=I+R$ over $\mathbb F_2$, where $R$ is cyclic left rotation. Compare perturbations in the even-parity subspace $E_{38}$, where T is reversible. In the $3\times13$ rail geometry define a read-operation and write-operation at column $j$:

$$\ell_j(x)=x_j\oplus x_{j+13},\quad v_j=e_j\oplus e_{j+13}.$$

Both are relative operations; $\ell_j(v_k)=0$ for all columns $j,k=0,\ldots,12$, including $j=k$. The even mask preserves the parity of any recipient. For a pair of machines use the symmetric shear

$$(x_i,x_k)\mapsto(x_i\oplus v_j\ell_j(x_k),\,x_k\oplus v_j\ell_j(x_i)).$$

This coupling is involutive: neither source reading is changed by the write operation. The whole-network layer $S=I+G$ with a sum of such directed writes is also involutive, since $G^2=0$. Apply the original T to each machine, then the simultaneous coupling layer S. Thus the combined update is reversible on $E_{38}^V$. This is a **supplied** coupling design, not a rule derived uniquely from the historical decimal digits of impedance. No continuous geometry, complex amplitudes, photon or electron rules have been supplied.

Four machines are placed at the vertices of a complete tetrahedral graph, whose six edges split into the three disjoint matchings $(01,23),(02,13),(03,12)$. Choose a column for each matching. Compare distinct ports and shared ports, as well as partial sharing.

## 2. Exact invariant-support test

Using GF(2) observability, find the dimension of initial perturbations supported on respectively the first one, two, or three machines whose complement remains identically zero at every subsequent tick. The full even state space has dimension $4\cdot38=152$. It suffices to enforce exterior zero at times 0 through 151: Cayley–Hamilton ensures all later exterior readings also vanish. The resulting dimensions come from exact bitwise elimination.

The invisible common-rail subspace is $\{x:Cx=x\}$ with $C=I+R^{13}+R^{26}$, of dimension 12 in the even-parity space, independently on every machine. It is annihilated by the chosen relative readings. In the full even state space the complementary relative subspace has dimension 26; the historical seed's relative orbit spans only 24 dimensions, a different statement.

| Port columns for the three matchings | One machine | First edge (0,1) | First face (0,1,2) |
|---|---:|---:|---:|
| 0,1,2 | 12 | 24 | 36 |
| 0,4,8 | 12 | 24 | 36 |
| 0,5,10 | 12 | 24 | 36 |
| 0,0,1 | 12 | 24 | 62 |
| 0,1,0 | 12 | 24 | 62 |
| 0,0,0 | 12 | 50 | 88 |

Distinct ports give only the independently invisible common modes. Shared ports give additional confined relative modes: 26 beyond common modes for the first edge and 52 beyond common modes for the first face when all ports are identical. Partial sharing depends on which face/edge is observed; the table fixes the specified subsets. This is an exact property of the chosen graph and couplings, not an enumeration of all admissible architectures.

Why shared ports matter: if two or three interior states XOR to zero, the exterior machine receives a zero sum of their readings. The interior can nevertheless have nonzero individual readings and nontrivial internal writes. Shared cancellation differs fundamentally from each machine being independently unreadable.

## 3. An active localized pair and a triangular phase rotor

Set the shared port to column 0, and write $v=e_0\oplus e_{13}$, $\ell(x)=x_0\oplus x_{13}$. On a face with $x_0\oplus x_1\oplus x_2=0$ and exterior $x_3=0$, the update of each face state simplifies to

$$ F(x)=T(x)\oplus v\ell(T(x)).$$

Indeed each site receives the XOR of the other two interior readings, equal to its own reading. The exterior receives the total zero reading. This gives an invariant relation on the face. There is an analogous active equal-state pair.

The exact pair initialized with states $(v,v,0,0)$ returns after **15,330 ticks**, with nonzero individual coupling reads on 3,832 of those ticks. Its constituent bit weights range from 2 to 26. The initial vector v has a degree-26 minimal polynomial under F (integer coefficient mask 0x5051415, bit k representing the coefficient of $z^k$), so it generates the 26-dimensional relative space.

Search for three distinct phases whose XOR vanishes and which cyclically permute after k applications of F. In the cyclic relative module, the relevant polynomial is

$$ \gcd(P(z),\,z^{2k}+z^k+1). $$

The first positive k with a nontrivial gcd is 5; the gcd is polynomial mask 0x13, or $z^4+z+1$. Applying $(P/g)(F)$ to v produces the following explicit nonzero state u, with a=$F^5u$ and b=$F^{10}u$.

| State | 39-bit value (MSB first) |
|---|---|
| u | 000100110101111000100110101101011110001 |
| a | 011010111100010011010111101111000100110 |
| b | 011110001001101011110001000010011010111 |

They satisfy $u\oplus a\oplus b=0$, and $F^5$ permutes u→a→b→u. The two face assignments

$$ (u,a,b,0),\quad (u,b,a,0) $$

therefore return exactly after 15 ticks, and rotate the three state labels in opposite orders at five-tick intervals. At 12 of the 15 ticks, two of the three interior coupling readouts are active, and at three all are zero. The exterior remains zero throughout, although the interior readouts are frequently nonzero.

We call this a **triangular relational rotor**: an exact stroboscopic permutation of state patterns, not physical rotation, angular momentum, spin-1/2 or charge. Opposite order is a distinguishable assignment relative to labeled ports, not evidence for a particle/antiparticle pair. The face and coupling architecture are predefined. The state pattern is distributed within the participating rings; it is spatially confined only in the supplied network sense.

## 4. Selective observer contact and return-time protection

Add a fifth machine, initially zero (zero perturbation, not necessarily absence of a physical background), and allow a selective reversible coupling to machine 1 in the face. At the contacted tick its readout initially vanishes, so it does not write into the face, but it receives the target readout. At phase t=2 the two opposite face orders yield different observer states:

* Forward orientation: observer state $v=8193$.
* Reverse orientation: observer state 0.

The four-machine tetrahedron evolves identically to its uncontacted reference during that tick. A single selective contact can therefore distinguish the two orders without changing the core trajectory. This is possible for a classical linear bit-state model and is not a proof of quantum measurement or an exemption from quantum no-cloning.

A useful stronger question is whether the **same** observer can repeatedly engage the structure without resetting and without changing its trajectory. Let contact spacing be positive integer d. The observer evolves by its own native T between contacts. Its response to a nonzero readout written at one contact is $T^{md}v$ at the m-th later contact, before any new write. Define

$$ h(t)=\ell(T^t v). $$

If $h(md)=0$ for every positive m, all earlier writes have zero returning readout at every contact, by linear superposition. Thus no probe back-action occurs on the core, irrespective of the sequence of binary signals written by the face. This is an exact sufficient condition for indefinite protection of the original core. For an initially zero observer receiving any nonzero signal, it is also necessary for feedback-free evolution at *every* contact: the earliest nonzero signal convolved with the earliest nonzero return response cannot be cancelled by subsequent signals at that first response time.

For this native write mask v, T has orbit period 1365. Exhaustively evaluate h on its full period, and classify contact spacings by $\gcd(d,1365)$. The return samples occupy exactly the subgroup of multiples of this gcd. Nonzero counts in each subgroup (excluding t=0, which has h=0):

| gcd | Nonzero return samples |
|---:|---:|
| 1 | 654 |
| 3 | 192 |
| 5 | 134 |
| 7 | 54 |
| 13 | 54 |
| 15 | 48 |
| 21 | 24 |
| 35 | 14 |
| 39 | 0 |
| 65 | 14 |
| 91 | 6 |
| 105 | 0 |
| 195 | 0 |
| 273 | 0 |
| 455 | 2 |
| 1365 | 0 |

Since 195, 273 and 1365 are multiples of 39 or 105, and both 39 and 105 divide 1365, the arithmetic criterion is exactly

$$\boxed{39\mid d\quad\text{or}\quad 105\mid d.}$$

Among d=1,...,4095 there are exactly 141 protected spacings (inclusion-exclusion: 105+39−3). The first nonzero native probe readout following a single written v occurs 13 ticks later. Thus a probe can carry an observable difference between contacts while being silent to the selected coupling exactly when it reconnects. No probe resets, attenuation rule or fitted coupling strength have been used. The probe is classical, and its chosen readout is only one of many possible observables. The repeated contact scheduler is still supplied externally; the model does not autonomously select the safe spacings.

## 5. Repeated-contact simulations

Start the observer at zero. At phase t=2 make the first contact to machine 1 and repeat every d ticks; leave the observer uncoupled in between, but it evolves normally at every tick. Compare the four-machine state after each update with an undisturbed reference trajectory. The observer is never reset. For the two labeled orientations separately, count ticks at which the original four-machine state differs.

| Contact spacing | Contacts per orientation | Total ticks | Forward core mismatches | Reverse core mismatches | Ticks with distinguishable probe states (forward vs reverse) |
|---:|---:|---:|---:|---:|---:|
| 38 | 1000 | 38002 | 37354 | 37316 | 38000 |
| 39 | 1000 | 39002 | 0 | 0 | 37908 |
| 40 | 1000 | 40002 | 39880 | 39840 | 39960 |
| 105 | 1000 | 105002 | 0 | 0 | 101010 |
| 195 | 200 | 39002 | 0 | 0 | 36270 |
| 273 | 200 | 54602 | 0 | 0 | 49140 |

At spacing 39 the probe's selected port itself differs between the orientations on 17,552 ticks. At spacing 105, on 51,079 ticks. These are actual bit-state differences, not detection probabilities or physical cross sections. At spacings 38 and 40 the original cycle is disrupted; at 38 the first forward-core mismatch is update 649, at 40 it is update 123. A continuously coupled probe at the selected phase also alters the core eventually (first mismatch after 14 ticks in the separate continuous-contact check).

The exact criterion, rather than the finite trajectories, establishes indefinite protection for the model at the safe spacings. The finite trials illustrate its consequences and show the nearby unsafe settings do not have that protection.

## 6. Interpretation and next experiment

This is a first concrete candidate for a recurring localized relational structure with an externally distinguishable orientation and a timing-dependent means of interaction that need not destroy the core. Its existence depends on the shared-port architecture and a specified selective contact schedule. The dark boundary cancellation of a free rotor must not be confused with physical electric fields. There is no derived charge, mass, fermionic exchange, two-valued spinor behavior, gauge field, stability under arbitrary disturbances or free motion independent of the tetrahedral scaffold. The orientation is not electric charge. No physical identification is established.

The next test is to replace the predetermined contact schedule with actual competing pointer relationships, allow different native column ports and delays, and determine whether synchronization protection can arise autonomously. Also test whether the rotor can be transferred between neighboring tetrahedral motifs while retaining its relational state, rather than just repeatedly turning at a fixed motif. Preserve the distinct-port controls, shared-port cancellation, and exact return criterion as benchmarks.

## Reproduction

Save the following JavaScript listing as z0_rotor.js and run with Node.js; no packages needed. All comparisons are deterministic exact GF(2) operations using BigInt. The full raw output from the successful run follows.

~~~javascript
"use strict";
// Exact bit experiments; run with Node.js. No packages required.
const N=39,M=(1n<<39n)-1n,D=152,v=1n|(1n<<13n);
const T=x=>x^(((x<<1n)&M)|(x>>38n));
const bit=(x,j)=>(x>>BigInt(j))&1n;
const ell=x=>bit(x,0)^bit(x,13);
const rot=(x,j)=>((x<<BigInt(j))&M)|(x>>BigInt(39-j));
const common=x=>x^rot(x,13)^rot(x,26);
const A=(s,msg)=>{if(!s)throw Error(msg)};
const pairs=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
function stepPorts(s,cols){
  const a=s.map(T),out=a.slice();
  for(let c=0;c<3;c++){
    let j=cols[c],w=(1n<<BigInt(j))|(1n<<BigInt(j+13));
    for(const [i,k] of pairs[c]){
      if(bit(a[k],j)^bit(a[k],j+13))out[i]^=w;
      if(bit(a[i],j)^bit(a[i],j+13))out[k]^=w;
    }
  }return out;
}
function rankRows(rows){
  const piv=new Map();
  for(let x of rows)while(x){
    const p=x.toString(2).length-1;
    if(piv.has(p))x^=piv.get(p);else{piv.set(p,x);break}
  }
  return piv.size;
}
function confined(cols,k){
  let states=[];
  for(let i=0;i<k;i++)for(let j=0;j<38;j++){
    let a=[0n,0n,0n,0n];a[i]=(1n<<BigInt(j))|(1n<<38n);states.push(a);
  }
  const rows=[],width=states.length;
  // Cayley-Hamilton: 152 observations of the exterior suffice on E^4.
  for(let t=0;t<D;t++){
    for(let node=k;node<4;node++)for(let b=0;b<39;b++){
      let row=0n;for(let q=0;q<width;q++)if(bit(states[q][node],b))row|=1n<<BigInt(q);
      if(row)rows.push(row);
    }
    states=states.map(s=>stepPorts(s,cols));
  }
  return width-rankRows(rows);
}
for(const c of [[0,1,2],[0,4,8],[0,5,10],[0,0,1],[0,1,0],[0,0,0]]){
  const dims=[1,2,3].map(k=>confined(c,k));
  console.log("confined",c,dims,"above common",dims.map((d,i)=>d-12*(i+1)));
}
const F=x=>{let a=T(x);return ell(a)?a^v:a;};
function powF(x,k){for(let i=0;i<k;i++)x=F(x);return x;}
function minimal(seed){
 const piv=new Map();let x=seed;
 for(let i=0;i<=39;i++){
  let y=x,p=1n<<BigInt(i);
  while(y){
   let k=y.toString(2).length-1;
   if(piv.has(k)){let [a,b]=piv.get(k);y^=a;p^=b;}else{piv.set(k,[y,p]);break}
  }
  if(y===0n)return p;x=F(x);
 }throw Error("minimal polynomial missing");
}
const deg=x=>x?x.toString(2).length-1:-1;
function rem(a,b){while(a&&deg(a)>=deg(b))a^=b<<BigInt(deg(a)-deg(b));return a}
function gcdPoly(a,b){while(b)[a,b]=[b,rem(a,b)];return a}
function mul(a,b){let r=0n;while(b){if(b&1n)r^=a;a<<=1n;b>>=1n}return r}
function div(a,b){let q=0n;while(a&&deg(a)>=deg(b)){let k=deg(a)-deg(b);q^=1n<<BigInt(k);a^=b<<BigInt(k)}A(!a,"non-exact polynomial division");return q}
function evalF(p,u){let r=0n;while(p){if(p&1n)r^=u;u=F(u);p>>=1n}return r}
const P=minimal(v);A(P===0x5051415n,"relative minpoly");
console.log("relative cyclic polynomial",P.toString(16));
let w=v,period=0,active=0,minWeight=39,maxWeight=0;
do{
 active+=Number(ell(T(w)));w=F(w);period++;
 let weight=w.toString(2).replaceAll("0","").length;
 minWeight=Math.min(minWeight,weight);maxWeight=Math.max(maxWeight,weight);
 A(period<=2**26,"period bound");
}while(w!==v);
A(period===15330&&active===3832&&common(v)===0n,"pair orbit");
console.log("pair",period,active,minWeight,maxWeight);
let z=1n,first=null;
for(let k=1;k<=5110;k++){
 z=rem(z<<1n,P);
 let g=gcdPoly(P,rem(mul(z,z)^z^1n,P));
 if(deg(g)>0){first={k,g};break;}
}
A(first.k===5&&first.g===0x13n,"first triangular recurrence");
const u=evalF(div(P,first.g),v),a=powF(u,5),b=powF(u,10);
A(u&&a&&b&&(u^a^b)===0n&&powF(b,5)===u&&new Set([u,a,b]).size===3,"three phase closure");
console.log("triangle",...([u,a,b].map(x=>x.toString(2).padStart(39,"0"))));
const baseEdges=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)baseEdges.push([i,j]);
const extra=[...baseEdges,[1,4]];
function step(s,contact=false){
 const z=s.map(T),out=z.slice();
 for(const [i,j] of (contact?extra:baseEdges)){
  if(ell(z[i]))out[j]^=v;if(ell(z[j]))out[i]^=v;
 }return out;
}
function eq(a,b,k=a.length){for(let i=0;i<k;i++)if(a[i]!==b[i])return false;return true}
const forward=[u,a,b,0n,0n],reverse=[u,b,a,0n,0n];
let x=forward,y=reverse,records=[];
for(let t=0;t<15;t++){
 const l=x.slice(0,3).map(q=>Number(ell(T(q)))),m=y.slice(0,3).map(q=>Number(ell(T(q))));
 A(x[3]===0n&&y[3]===0n&&l.reduce((a,b)=>a+b,0)%2===0,"boundary cancellation");
 records.push([t,l.join(""),m.join("")]);x=step(x);y=step(y);
 if(t===4)A(eq(x,[a,b,u,0n,0n])&&eq(y,[a,u,b,0n,0n]),"rotation");
}
A(eq(x,forward)&&eq(y,reverse),"return");
console.log("phase readouts",JSON.stringify(records));
x=forward;y=reverse;for(let t=0;t<2;t++){x=step(x);y=step(y);}
let x2=step(x,true),y2=step(y,true);
A(x2[4]===v&&y2[4]===0n&&eq(x2,step(x),4)&&eq(y2,step(y),4),"single contact");
console.log("single-contact record",x2[4].toString(),y2[4].toString());
const h=[];w=v;do{h.push(Number(ell(w)));w=T(w);}while(w!==v);
A(h.length===1365,"native probe period");
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const classes=[];
for(let d=1;d<=h.length;d++)if(h.length%d===0){
 let e=0;for(let i=d;i<h.length;i+=d)e+=h[i];classes.push([d,e]);
}
console.log("return classes",JSON.stringify(classes));
let safe=0;
for(let d=1;d<=4095;d++){
 const good=classes.find(r=>r[0]===gcd(h.length,d))[1]===0;
 A(good===(d%39===0||d%105===0),"safe class identity");
 if(good)safe++;
}
A(safe===141,"safe count");console.log("safe in 1..4095",safe);
function test(d,contacts){
 let x=forward,y=reverse,f=forward,g=reverse,n=2+d*(contacts-1)+d,coreErrA=0,coreErrB=0,firstErrA=null,firstErrB=null,recordDiff=0,portDiff=0,contactDiff=0,firstRead=null;
 for(let t=0;t<n;t++){
  let contact=t>=2&&(t-2)%d===0&&(t-2)/d<contacts;x=step(x,contact);y=step(y,contact);f=step(f);g=step(g);
  if(!eq(x,f,4)){coreErrA++;if(firstErrA===null)firstErrA=t+1}
  if(!eq(y,g,4)){coreErrB++;if(firstErrB===null)firstErrB=t+1}
  if(x[4]!==y[4])recordDiff++;
  if(ell(x[4])!==ell(y[4])){portDiff++;if(firstRead===null)firstRead=t+1}
  if(contact&&x[4]!==y[4])contactDiff++;
 }
 return {d,ticks:n,contacts,coreErrA,coreErrB,firstErrA,firstErrB,recordDiff,portDiff,firstRead,contactDiff};
}
for(const [d,n] of [[38,1000],[39,1000],[40,1000],[105,1000],[195,200],[273,200]])console.log("probe",JSON.stringify(test(d,n)));
~~~

## Raw result

~~~text
confined [ 0, 1, 2 ] [ 12, 24, 36 ] above common [ 0, 0, 0 ]
confined [ 0, 4, 8 ] [ 12, 24, 36 ] above common [ 0, 0, 0 ]
confined [ 0, 5, 10 ] [ 12, 24, 36 ] above common [ 0, 0, 0 ]
confined [ 0, 0, 1 ] [ 12, 24, 62 ] above common [ 0, 0, 26 ]
confined [ 0, 1, 0 ] [ 12, 24, 62 ] above common [ 0, 0, 26 ]
confined [ 0, 0, 0 ] [ 12, 50, 88 ] above common [ 0, 26, 52 ]
relative cyclic polynomial 5051415
pair 15330 3832 2 26
triangle 000100110101111000100110101101011110001 011010111100010011010111101111000100110 011110001001101011110001000010011010111
phase readouts [[0,"011","011"],[1,"000","000"],[2,"110","101"],[3,"110","101"],[4,"011","011"],[5,"110","101"],[6,"000","000"],[7,"101","110"],[8,"101","110"],[9,"110","101"],[10,"101","110"],[11,"000","000"],[12,"011","011"],[13,"011","011"],[14,"101","110"]]
single-contact record 8193 0
return classes [[1,654],[3,192],[5,134],[7,54],[13,54],[15,48],[21,24],[35,14],[39,0],[65,14],[91,6],[105,0],[195,0],[273,0],[455,2],[1365,0]]
safe in 1..4095 141
probe {"d":38,"ticks":38002,"contacts":1000,"coreErrA":37354,"coreErrB":37316,"firstErrA":649,"firstErrB":687,"recordDiff":38000,"portDiff":19168,"firstRead":16,"contactDiff":1000}
probe {"d":39,"ticks":39002,"contacts":1000,"coreErrA":0,"coreErrB":0,"firstErrA":null,"firstErrB":null,"recordDiff":37908,"portDiff":17552,"firstRead":16,"contactDiff":972}
probe {"d":40,"ticks":40002,"contacts":1000,"coreErrA":39880,"coreErrB":39840,"firstErrA":123,"firstErrB":163,"recordDiff":39960,"portDiff":19819,"firstRead":16,"contactDiff":999}
probe {"d":105,"ticks":105002,"contacts":1000,"coreErrA":0,"coreErrB":0,"firstErrA":null,"firstErrB":null,"recordDiff":101010,"portDiff":51079,"firstRead":16,"contactDiff":962}
probe {"d":195,"ticks":39002,"contacts":200,"coreErrA":0,"coreErrB":0,"firstErrA":null,"firstErrB":null,"recordDiff":36270,"portDiff":17660,"firstRead":16,"contactDiff":186}
probe {"d":273,"ticks":54602,"contacts":200,"coreErrA":0,"coreErrB":0,"firstErrA":null,"firstErrB":null,"recordDiff":49140,"portDiff":25000,"firstRead":16,"contactDiff":180}
~~~
