# Z₀ machine — exact relational-rotor transfer and native-clock switching

**Experimental continuation of Spatial Mechanics IV, December 16, 2026.** Can the previously constructed triangular relational rotor move from one tetrahedral neighborhood to another while retaining its phase identity? Here “move” means an exact transfer of the relational bit pattern between specified graph neighborhoods, not motion of a physical electron.

## 1. Coupled neighborhoods

Each neighborhood is the four-machine tetrahedral motif of the preceding paper. Its three face states $(x_0,x_1,x_2)$ XOR to zero and its fourth state is zero. The whole machine uses the native $T=I+R$; the shared internal relative port is $\ell(x)=x_0\oplus x_{13}$ (here subscripts in the definition refer to **bits**, not vertices), with $v=e_0\oplus e_{13}=8193$. On the active face, each local state evolves by $F(x)=T(x)\oplus v\ell(T(x))$.

Couple two neighborhoods using corresponding face-vertex edges, each with the same reversible shear and a selectable relative column. There is no inter-neighborhood edge connecting the fourth vertices. Since each face XORs to zero, the XOR of the writes into each face from its counterpart is also zero. The face relation survives; the fourth vertices remain identically silent. Therefore it suffices to analyze the individual corresponding face states, or the first two states of a face with the third reconstructed by XOR. No copying, relocation, whole-state swapping, or imposed particle transport is used at the microscopic update.

## 2. Exact transfer law at the common column

For the inter-neighborhood port at column zero, two corresponding states $x,y$ evolve by

$$x'=T(x)\oplus v\ell(T(x\oplus y)),\qquad y'=T(y)\oplus v\ell(T(x\oplus y)).$$

The local $F$ self-write and reciprocal neighbor write combine into a sum. Hence $z=x\oplus y$ obeys the **unmodified** native rule $z'=Tz$. After $p$ ticks,

$$x_p=T^p x_0\oplus\bigoplus_{s=1}^{p} T^{p-s}v\,\ell(T^s z_0),$$

and the same expression with $y_0$ holds for $y_p$.

Let $Q=\ker(I+R^{13}+R^{26})$, the 26-dimensional relative subspace of even-parity bit states. The vector v generates Q under native T: under the Laurent/polynomial identification with GF(2)[z]/(z^{39}+1), v is $1+z^{13}$, a divisor of $z^{39}+1$. Its ideal has dimension 39−13=26, and the powers of T=I+R generate the same cyclic span as the powers of R. Thus the native period 1365 of v is also a period of T on the full Q.

Set $P=1365$. The transfer operator on Q is

$$K=\bigoplus_{s=1}^P T^{-s}v\,\ell T^s.$$

It commutes with T on Q by reindexing the complete native period. The exact finite certificate is

$$K(v)=\bigoplus_{s=1}^P T^{P-s}v\,\ell(T^s v)=8193=v.$$

A single cyclic generator therefore suffices: $K(T^jv)=T^jK(v)=T^jv$ for all j, which spans Q, so $K=I_Q$. The reproduction script independently tests all 26 basis vectors $e_j\oplus e_{j+13}$ and $e_j\oplus e_{j+26}$ ($j=0,\ldots,12$), verifying the exchange.

**Exact transfer theorem:** on Q×Q, the uninterrupted two-neighborhood coupling at column zero obeys

$$\boxed{(x_{1365},y_{1365})=(y_0,x_0).}$$

The microscopic interaction is a reciprocal one-bit shear, not a whole-state swap. The induced swap is an exact return-time identity. Common-rail components are not exchanged: their readouts vanish and their local native updates continue independently. Thus the result transports the relative state, not the whole underlying ring or a physical object.

The full eight-machine test starts with the 15-tick rotor $(u,a,b,0)$ in the first tetrahedron, the second zero. Both fourth vertices stay zero and both face XORs remain zero at every tick. With inter-port zero the first tetrahedron is cleared and the second contains the exact original phase at tick 1365; at tick 2730 the full eight-machine state returns to the start. The intermediate pattern is spread over both neighborhoods, so confinement to one neighborhood occurs at exchange epochs, not continuously.

| Tick | Source face bit weight | Destination face bit weight |
|---:|---:|---:|
| 0 | 62 | 0 |
| 1 | 62 | 4 |
| 2 | 62 | 8 |
| 100 | 42 | 64 |
| 1000 | 64 | 60 |
| 1364 | 52 | 64 |
| 1365 | 0 | 62 |
| 1366 | 4 | 62 |
| 2730 | 62 | 0 |

Bit weight is a descriptive statistic, not a conserved energy or particle mass.

## 3. Port and contact-spacing exploration

The two-neighborhood scan assigns the inter-neighborhood edges one of 13 column ports j, and engages them every d ticks after native/internal evolution. The internal shared port remains zero. At a contact, apply the reciprocal shear to each corresponding pair; all other ticks use internal F. Test d=1,...,4095, j=0,...,12, with up to 2048 contacts per setting. Stop at the first complete transfer or return to the exact starting state. Because the stroboscopic rule is deterministic, an exact return cannot hide a later first success beyond that cycle.

A complete rotor transfer requires both independent face vectors to vanish in the source and the two destination vectors to be exactly a common phase pair of the original 15-tick rotor, so the third is determined. No phase matching tolerance or Hamming-distance threshold is used.

* Total settings: 53,235.
* Exact transfer settings within the specified horizon: 240.
* Settings with at least one source vector vanishing at a sampled contact: 981.
* Events with both source vectors vanishing (not necessarily destination recovered): 1,097.
* Earliest complete transfer found: 1364 ticks (constant contacts, ports 2, 7, 12), phase 14.
* The other ten constant inter-port settings first transfer at tick 1365, phase 0.

All 240 successful setting rows and the aggregate results are retained below. The full eight-machine implementation separately verifies each constant-port first transfer, including the phase-14 cases. The finite scan is not a claim that other, longer contact schedules cannot transfer, or that every relative vector transfers at every successful port. The stronger all-relative-state theorem above is for continuous coupling through port zero specifically.

## 4. Extended pointer relationships

A chain of tetrahedral neighborhoods provides further possible partners. Each cell represents two independent face states; the third is their XOR and the fourth vertex remains zero by the invariant. All internal ports and inter-cell edges use column zero. Compare a static open chain in which all nearest-neighbor links are active, and alternating disjoint nearest-neighbor matchings A and B. At every microscopic tick, every installed relationship applies the same original bit shear, never a whole-state swap. The matching changes after a prescribed dwell of d ticks.

Two controls use a 5,463-cell chain and 2730 ticks so the finite endpoints cannot enter the causal cone of the starting cell. The static chain has 209 active cells at 1365 ticks and 419 at 2730. Rapid matching alternation each tick yields 184 and 353 active cells respectively at those times. Neither control produces a single moved intact rotor at any tested tick. Other short dwells and nearby mismatched dwells disperse the pattern.

The algebraic transfer theorem implies a useful composite transport law: if each matching is held for exactly 1365 ticks, at every matching boundary the relative states of each partnered pair are exchanged exactly. Alternating two staggered matchings yields directed progression by one cell per block, with direction determined by the start parity in the matching schedule. The two opposite rotor orientations both travel in the same direction at fixed start parity; orientation does not act as a charge or select the direction.

Sixteen blocks were run in each matched case on a 65-cell open chain (starting centrally, endpoints out of the relevant matching cone). The successful cases have one active cell at all 16 block boundaries, the exact target phase zero and bit weight 62, while the pattern may spread in between. Other dwell experiments use the same 16-block comparison, hence different total ticks.

| Matching dwell (ticks) | Active cells after 16 blocks | Exact unique rotor displacement |
|---:|---:|---|
| 5 | 12 | none |
| 15 | 32 | none |
| 39 | 32 | none |
| 105 | 32 | none |
| 1364 | 30 | none |
| 1365 | 1 | +16 or −16 cells, phase 0 |
| 1366 | 16 | none |

At dwell 1366 there is a momentary exact transfer at tick 1365 inside the first block, then continued coupling spreads the pattern again before switching. Timing the partner change to the exact exchange matters. The safe observer spacings of the previous paper (multiples of 39 or 105) do not imply transport at those dwell times; the operation and protection criterion are different.

The derived microscopic-to-coarse transfer supports scheduled motion. The chosen matching sequence is still a supplied direction-selecting architecture, not proof of inertial motion through an unprogrammed space.

## 5. Local native clocks in place of a global cadence command

Can the schedule be produced without counting to a prescribed integer? Give each cell a local timing channel following the original T from its initial v. A one-bit local pointer flag chooses the current neighbor (using fixed staggered port labels). At its own native return event, $c_i=v$, the cell toggles that flag. An edge is active only if the two endpoints reciprocally choose one another. Check contact choices each tick. The controller contains no comparison to the integer 1365: it checks return of the native clock state. For recording, the external test reports at nominal 1365-tick checkpoints.

This is a **supplied return-triggered controller**, with initially synchronized local clocks; it does not currently synchronize phases or adapt the clock state through the pair shear. Each local timing channel evolves continuously while contacts can be absent at nonreciprocal boundaries.

The deterministic 65-cell tests run for 21,840 ticks and start the forward rotor at cell 32. Clock offsets mean initialize that clock to $T^o v$ while testing returns against v. Cases: mode 0 synchronized; mode 1 only the next cell (33) shifted; mode 2 all cells shifted equally; mode 3 a spatial gradient of initial offsets $i o\bmod1365$; mode 4 one cell ten places behind the starting cell shifted. “Perfect nominal steps” counts exact displacements and exact phase zero at the intended checkpoints.

| Clock initialization | Perfect nominal steps out of 16 | Active cells at final tick |
|---|---:|---:|
| All synchronized | 16 | 1 |
| Next cell shifted 1 tick | 0 | 3 |
| Next cell shifted 2 ticks | 0 | 4 |
| Next cell shifted 13 ticks | 0 | 15 |
| Next cell shifted 39 ticks | 0 | 17 |
| Next cell shifted 105 ticks | 0 | 17 |
| All cells shifted 1 tick | 0 | 3 |
| Offset gradient of 1 | 0 | 34 |
| Offset gradient of 39 | 0 | 34 |
| Far-behind cell shifted 1 tick | 16 | 1 |

The synchronized case gives the same exact transport as the explicitly held matching, but the partner changes are generated by the native local return event rather than a global tick-count instruction. Phase-offset controls establish that synchronization matters; spontaneous synchronization was not demonstrated. The distant misalignment control lies outside the relevant traveled matching cone and does not disturb the rotor.

## 6. Scientific boundary and next experiment

This is an exact stroboscopic transport mechanism for a relational mode, with a derived all-relative-state exchange theorem and distinct transport/synchronization controls. It does not demonstrate continuous localization, motion without a scaffold, mass, charge, spin, photon exchange, gravitational/inertial acceleration, or a physical speed. The microscopic coupling, graph, port labels, and return-triggered controller were supplied. Even a protected transfer does not prove coherence in the quantum-mechanical sense; all states and computations are classical GF(2).

The next challenge is a network whose pointer timing can adjust itself, rather than assuming synchronized clocks or predetermined matching layers. Another is to test encounters between transported patterns; linear superposition alone cannot give nonlinear scattering, so actual relational coupling or pointer-selection dynamics must be examined rather than identifying a classical packet with an electron.

## Reproduction

Save the JavaScript listing as rotor_transfer_proof.js and run with Node.js. Save the three C listings as rotor_transfer.c, rotor_chain.c and rotor_local_clocks.c; compile with gcc -O3. Run the scan executable with arguments 4095 2048; run the chain and clock executables with no arguments. The scan was independently rerun and its entire successful-setting list and summary matched byte for byte. All counts use exact integer operations. The raw results follow.

### Transfer theorem certificate and full eight-machine check

~~~javascript
"use strict";
const M=(1n<<39n)-1n,v=1n|(1n<<13n);
const T=x=>x^(((x<<1n)&M)|(x>>38n)),ell=x=>(x^(x>>13n))&1n,F=x=>{let a=T(x);return a^(ell(a)?v:0n)};
function A(c,m){if(!c)throw Error(m)}
let orbit=[],x=v;do{orbit.push(x);x=T(x);}while(x!==v);const P=orbit.length;
A(P===1365,"period");
let Kv=0n;for(let s=1;s<=P;s++)if(ell(orbit[s%P]))Kv^=orbit[(P-s)%P];A(Kv===v,"cyclic certificate");
console.log("native period",P,"sum K(v)",Kv.toString());
function pairStep(x,y,j=0){const a=F(x),b=F(y),port=w=>(w>>BigInt(j)^w>>BigInt(j+13))&1n,write=(1n<<BigInt(j))|(1n<<BigInt(j+13));return [a^(port(b)?write:0n),b^(port(a)?write:0n)];}
let count=0;for(let j=0;j<13;j++)for(let k of [13,26]){let q=(1n<<BigInt(j))|(1n<<BigInt(j+k));let x=q,y=0n;for(let t=0;t<P;t++)[x,y]=pairStep(x,y);A(x===0n&&y===q,"relative basis transfer");count++;}
console.log("exact transfer on independent relative basis vectors",count);
const u=BigInt("0b000100110101111000100110101101011110001");let a=u;for(let k=0;k<5;k++)a=F(a);const b=u^a;
const start=[u,a,b,0n,0n,0n,0n,0n];
const edges=[];for(let off of [0,4])for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)edges.push([off+i,off+j,0]);
function tick(s,j){let w=s.map(T),r=w.slice(),e=[...edges,[0,4,j],[1,5,j],[2,6,j]];for(let [i,k,m] of e){let v=(1n<<BigInt(m))|(1n<<BigInt(m+13)),ell=x=>(x>>BigInt(m)^x>>BigInt(m+13))&1n;if(ell(w[k]))r[i]^=v;if(ell(w[i]))r[k]^=v;}return r;}
const eq=(x,y)=>x.every((a,i)=>a===y[i]);
for(let j=0;j<13;j++){let s=start.slice(),first=null;for(let t=1;t<=1365;t++){s=tick(s,j);A(s[3]===0n&&s[7]===0n,"tetrahedral centers leaked");A(!(s[0]^s[1]^s[2])&&!(s[4]^s[5]^s[6]),"face parity");if(!s[0]&&!s[1]&&!s[2]){let p=[u,a,b];for(let r=0;r<15;r++){if(eq(s.slice(4,7),p)){if(!first)first={t,r};break;}p=p.map(F);}}}
A(first&&first.t===(j===2||j===7||j===12?1364:1365),"direct transfer timing");console.log("eight-machine port",j,"first transfer",first.t,"phase",first.r);}
let s=start.slice();const targets=[0,1,2,100,1000,1364,1365,1366,2730];for(let t=0;t<=2730;t++){if(targets.includes(t)){let wt=a=>a.toString(2).split("1").length-1;console.log("pair weights",t,s.slice(0,4).reduce((a,b)=>a+wt(b),0),s.slice(4).reduce((a,b)=>a+wt(b),0));}if(t===1365)A(eq(s,[0n,0n,0n,0n,u,a,b,0n]),"full transfer");if(t===2730)A(eq(s,start),"full round trip");if(t<2730)s=tick(s,0);}
~~~

### Transfer scan

~~~c
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <assert.h>
static const uint64_t MASK=(UINT64_C(1)<<39)-1;
static const uint64_t V=UINT64_C(1)|(UINT64_C(1)<<13);
static uint64_t T(uint64_t x){return x^(((x<<1)&MASK)|(x>>38));}
static uint64_t ell(uint64_t x,int j){return ((x>>j)^(x>>(j+13)))&1;}
static uint64_t F(uint64_t x){uint64_t a=T(x);return a^(ell(a,0)?V:0);}
static uint64_t lut[5][256];
static void build(const uint64_t*b){for(int k=0;k<5;k++){lut[k][0]=0;for(int z=1;z<256;z++){int low=__builtin_ctz((unsigned)z);int p=8*k+low;lut[k][z]=lut[k][z&(z-1)]^(p<39?b[p]:0);}}}
static inline uint64_t A(uint64_t x){return lut[0][x&255]^lut[1][(x>>8)&255]^lut[2][(x>>16)&255]^lut[3][(x>>24)&255]^lut[4][(x>>32)&127];}
static inline void contact(uint64_t*x,uint64_t*y,int j,uint64_t w){uint64_t a=A(*x),b=A(*y);*x=a^(ell(b,j)?w:0);*y=b^(ell(a,j)?w:0);}
static uint64_t parse(const char*s){uint64_t x=0;for(;*s;s++)x=(x<<1)|(*s=='1');return x;}
int main(int argc,char**argv){
 int maxd=argc>1?atoi(argv[1]):4095,maxm=argc>2?atoi(argv[2]):2048;
 uint64_t u=parse("000100110101111000100110101101011110001"),a=u,ph[15],phA[15],basis[39];for(int j=0;j<5;j++)a=F(a);
 for(int r=0;r<15;r++){ph[r]=u;phA[r]=a;u=F(u);a=F(a);}assert(u==ph[0]&&a==phA[0]);for(int i=0;i<39;i++)basis[i]=UINT64_C(1)<<i;
 long count=0,complete=0,some=0,bothzero=0;int bestt=2147483647;
 puts("d port contacts ticks target_phase");
 for(int d=1;d<=maxd;d++){for(int k=0;k<39;k++)basis[k]=F(basis[k]);build(basis);
  for(int j=0;j<13;j++){uint64_t w=(UINT64_C(1)<<j)|(UINT64_C(1)<<(j+13));uint64_t x=ph[0],p=phA[0],y=0,q=0;count++;int any=0,found=0;
   for(int m=1;m<=maxm;m++){contact(&x,&y,j,w);contact(&p,&q,j,w);if(!x||!p)any=1;if(!x&&!p){bothzero++;for(int r=0;r<15;r++)if(y==ph[r]&&q==phA[r]){complete++;found=1;int t=d*m;printf("%d %d %d %d %d\n",d,j,m,t,r);if(t<bestt)bestt=t;break;}}
    if(found)break;
    if(x==ph[0]&&p==phA[0]&&!y&&!q)break;
   }some+=any;
  }
 }
 fprintf(stderr,"settings=%ld exact_transfers=%ld settings_with_at_least_one_source_vector_zero=%ld bothzero_events=%ld best_ticks=%d\n",count,complete,some,bothzero,bestt);
}
~~~

### Chain experiments

~~~c
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <assert.h>
#include <string.h>
static const uint64_t MASK=(UINT64_C(1)<<39)-1,V=UINT64_C(1)|(UINT64_C(1)<<13);
static uint64_t T(uint64_t x){return x^(((x<<1)&MASK)|(x>>38));}
static uint64_t ell(uint64_t x){return (x^(x>>13))&1;}
static uint64_t F(uint64_t x){uint64_t a=T(x);return a^(ell(a)?V:0);}
static uint64_t parse(const char*s){uint64_t x=0;for(;*s;s++)x=(x<<1)|(*s=='1');return x;}
static uint64_t U[15],A[15];
typedef struct {uint64_t u,a;} Cell;
static int phase(Cell x,int reverse){for(int r=0;r<15;r++)if(x.u==U[r]&&x.a==(reverse?(U[r]^A[r]):A[r]))return r;return -1;}
static void init(Cell*z,int N,int center,int reverse){memset(z,0,N*sizeof *z);z[center]=(Cell){U[0],reverse?(U[0]^A[0]):A[0]};}
static int snapshot(const Cell*z,int N,int center,int reverse,int *loc,int *rotors,int *phaseAt,int *mass){
 int active=0;*loc=-1;*rotors=0;*phaseAt=-1;*mass=0;
 for(int i=0;i<N;i++)if(z[i].u||z[i].a){active++;*loc=i;int p=phase(z[i],reverse);if(p>=0){(*rotors)++;*phaseAt=p;}*mass+=__builtin_popcountll(z[i].u)+__builtin_popcountll(z[i].a)+__builtin_popcountll(z[i].u^z[i].a);}
 if(active!=1||*rotors!=1)*phaseAt=-1;
 return active;
}
static void run(int N,int center,int reverse,int dwell,int blocks,int stat){
 int steps=stat?blocks:dwell*blocks;
 Cell *z=calloc(N,sizeof *z),*w=calloc(N,sizeof *w);assert(z&&w);init(z,N,center,reverse);
 int exactMoves=0,firstMove=-1;
 for(int t=1;t<=steps;t++){
  int parity=stat?0:((t-1)/dwell)&1;
  for(int i=0;i<N;i++){
   uint64_t u=F(z[i].u),a=F(z[i].a);
   if(stat){if(i){u^=ell(T(z[i-1].u))?V:0;a^=ell(T(z[i-1].a))?V:0;}if(i+1<N){u^=ell(T(z[i+1].u))?V:0;a^=ell(T(z[i+1].a))?V:0;}}
   else{int j=((i&1)==parity)?i+1:i-1;if(j>=0&&j<N){u^=ell(T(z[j].u))?V:0;a^=ell(T(z[j].a))?V:0;}}
   w[i]=(Cell){u,a};
  }
  Cell *tmp=z;z=w;w=tmp;
  int loc,rotors,ph,mass,active=snapshot(z,N,center,reverse,&loc,&rotors,&ph,&mass);
  if(active==1&&ph>=0&&loc!=center){exactMoves++;if(firstMove<0)firstMove=t;}
  int block=stat?t:t/dwell;
  if((stat&&(t==15||t==1365||t==2730))||(!stat&&dwell==1&&(t==1365||t==2730))||(!stat&&t%dwell==0&&(block==1||block==2||block==4||block==8||block==16)))printf("%s %d %d %d %d %d %d %d %d %d %d\n",stat?"static":"matching",dwell,center&1,reverse,t,block,active,rotors,active==1?loc-center:9999,ph,mass);
 }
 fprintf(stderr,"%s dwell=%d parity=%d reverse=%d total_ticks=%d exact_moved_snapshots=%d first_move=%d\n",stat?"static":"matching",dwell,center&1,reverse,steps,exactMoves,firstMove);
 free(z);free(w);
}
int main(){
 uint64_t u=parse("000100110101111000100110101101011110001"),a=u;for(int k=0;k<5;k++)a=F(a);
 for(int r=0;r<15;r++){U[r]=u;A[r]=a;u=F(u);a=F(a);}
 assert(u==U[0]&&a==A[0]);
 puts("topology dwell parity reverse tick completed_blocks active_cells exact_roto_cells unique_offset_or_9999 unique_phase_or_minus1 total_bitweight");
 run(5463,2731,0,1,2730,1);
 run(5463,2730,0,1,2730,0);
 for(int i=0;i<6;i++){int d[]={5,15,39,105,1364,1366};run(65,32,0,d[i],16,0);}
 for(int parity=0;parity<2;parity++)for(int reverse=0;reverse<2;reverse++)run(65,32+parity,reverse,1365,16,0);
}
~~~

### Local clocks

~~~c
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <assert.h>
#include <string.h>
static const uint64_t MASK=(UINT64_C(1)<<39)-1,V=UINT64_C(1)|(UINT64_C(1)<<13);
static uint64_t T(uint64_t x){return x^(((x<<1)&MASK)|(x>>38));}
static uint64_t ell(uint64_t x){return (x^(x>>13))&1;}
static uint64_t F(uint64_t x){uint64_t a=T(x);return a^(ell(a)?V:0);}
static uint64_t parse(const char*s){uint64_t x=0;for(;*s;s++)x=(x<<1)|(*s=='1');return x;}
static uint64_t U[15],A[15];
typedef struct {uint64_t u,a;} Cell;
static int phase(Cell x){for(int r=0;r<15;r++)if(x.u==U[r]&&x.a==A[r])return r;return -1;}
static uint64_t advance(uint64_t v,int k){for(int i=0;i<k;i++)v=T(v);return v;}
static void run(int mode,int offset){
 enum{N=65,START=32};Cell z[N]={0},w[N]={0};uint64_t clk[N];unsigned char flag[N]={0};
 int dropped=0,phaseSteps=0,first=-1,active=0,loc=-1,ph=-1,unique=0;
 int steps=16*1365;z[START]=(Cell){U[0],A[0]};
 for(int i=0;i<N;i++){int o=mode==0?0:mode==1?(i==START+1?offset:0):mode==2?offset:mode==3?(i*offset)%1365:(i==START-10?offset:0);clk[i]=advance(V,o);}
 for(int t=1;t<=steps;t++){
  for(int i=0;i<N;i++){
   int j=((i&1)==flag[i])?i+1:i-1;
   uint64_t u=F(z[i].u),a=F(z[i].a);
   if(j>=0&&j<N){int k=((j&1)==flag[j])?j+1:j-1;if(k==i){u^=ell(T(z[j].u))?V:0;a^=ell(T(z[j].a))?V:0;}else if(z[i].u||z[i].a)dropped++;}
   w[i]=(Cell){u,a};
  }
  memcpy(z,w,sizeof z);
  // The contact schedule is generated entirely by each clock's own return event.
  for(int i=0;i<N;i++){clk[i]=T(clk[i]);if(clk[i]==V)flag[i]^=1;}
  active=0;loc=-1;ph=-1;for(int i=0;i<N;i++)if(z[i].u||z[i].a){active++;loc=i;ph=phase(z[i]);}
  if(active==1&&ph>=0&&loc!=START){unique++;if(first<0)first=t;}
  // Nominal reference checkpoints used only for recording, not update/coupling.
  if(t%1365==0&&active==1&&ph>=0&&loc==START+t/1365&&ph==0)phaseSteps++;
 }
 printf("%d %d %d %d %d %d %d %d %d\n",mode,offset,phaseSteps,unique,first,active,active==1?loc-START:9999,active==1?ph:-1,dropped);
}
int main(){
 uint64_t u=parse("000100110101111000100110101101011110001"),a=u;for(int k=0;k<5;k++)a=F(a);for(int r=0;r<15;r++){U[r]=u;A[r]=a;u=F(u);a=F(a);}
 puts("mode offset perfect_nominal_steps unique_moved_ticks first_moved_tick final_active_cells offset_if_unique phase_if_unique active_nonreciprocal_choices");
 run(0,0);
 for(int i=0;i<5;i++){int d[]={1,2,13,39,105};run(1,d[i]);}
 run(2,1);run(3,1);run(3,39);run(4,1);
}
~~~

## Raw outputs

### Proof check

~~~text
native period 1365 sum K(v) 8193
exact transfer on independent relative basis vectors 26
eight-machine port 0 first transfer 1365 phase 0
eight-machine port 1 first transfer 1365 phase 0
eight-machine port 2 first transfer 1364 phase 14
eight-machine port 3 first transfer 1365 phase 0
eight-machine port 4 first transfer 1365 phase 0
eight-machine port 5 first transfer 1365 phase 0
eight-machine port 6 first transfer 1365 phase 0
eight-machine port 7 first transfer 1364 phase 14
eight-machine port 8 first transfer 1365 phase 0
eight-machine port 9 first transfer 1365 phase 0
eight-machine port 10 first transfer 1365 phase 0
eight-machine port 11 first transfer 1365 phase 0
eight-machine port 12 first transfer 1364 phase 14
pair weights 0 62 0
pair weights 1 62 4
pair weights 2 62 8
pair weights 100 42 64
pair weights 1000 64 60
pair weights 1364 52 64
pair weights 1365 0 62
pair weights 1366 4 62
pair weights 2730 62 0
~~~

### Scan summary

~~~text
settings=53235 exact_transfers=240 settings_with_at_least_one_source_vector_zero=981 bothzero_events=1097 best_ticks=1364
~~~

### 240 successful scan settings

~~~text
d port contacts ticks target_phase
1 0 1365 1365 0
1 1 1365 1365 0
1 2 1364 1364 14
1 3 1365 1365 0
1 4 1365 1365 0
1 5 1365 1365 0
1 6 1365 1365 0
1 7 1364 1364 14
1 8 1365 1365 0
1 9 1365 1365 0
1 10 1365 1365 0
1 11 1365 1365 0
1 12 1364 1364 14
155 3 2047 317285 0
155 8 2047 317285 0
219 0 1905 417195 0
219 1 1905 417195 0
219 2 1904 416976 6
219 3 1905 417195 0
219 4 1905 417195 0
219 5 1905 417195 0
219 6 1905 417195 0
219 7 1904 416976 6
219 8 1905 417195 0
219 9 1905 417195 0
219 10 1905 417195 0
219 11 1905 417195 0
219 12 1904 416976 6
365 3 93 33945 0
365 8 93 33945 0
575 3 2047 1177025 0
575 8 2047 1177025 0
595 3 1905 1133475 0
595 8 1905 1133475 0
695 3 315 218925 0
695 8 315 218925 0
845 3 2047 1729715 0
845 8 2047 1729715 0
949 0 127 120523 0
949 1 127 120523 0
949 2 126 119574 11
949 3 127 120523 0
949 4 127 120523 0
949 5 127 120523 0
949 6 127 120523 0
949 7 126 119574 11
949 8 127 120523 0
949 9 127 120523 0
949 10 127 120523 0
949 11 127 120523 0
949 12 126 119574 11
1015 3 511 518665 0
1015 8 511 518665 0
1281 0 651 833931 0
1281 1 651 833931 0
1281 2 650 832650 9
1281 3 651 833931 0
1281 4 651 833931 0
1281 5 651 833931 0
1281 6 651 833931 0
1281 7 650 832650 9
1281 8 651 833931 0
1281 9 651 833931 0
1281 10 651 833931 0
1281 11 651 833931 0
1281 12 650 832650 9
1325 3 1785 2365125 0
1325 8 1785 2365125 0
1415 3 1785 2525775 0
1415 8 1785 2525775 0
1679 0 1905 3198495 0
1679 1 1905 3198495 0
1679 2 1904 3196816 1
1679 3 1905 3198495 0
1679 4 1905 3198495 0
1679 5 1905 3198495 0
1679 6 1905 3198495 0
1679 7 1904 3196816 1
1679 8 1905 3198495 0
1679 9 1905 3198495 0
1679 10 1905 3198495 0
1679 11 1905 3198495 0
1679 12 1904 3196816 1
1705 3 2047 3490135 0
1705 8 2047 3490135 0
1825 3 511 932575 0
1825 8 511 932575 0
1971 0 1785 3518235 0
1971 1 1785 3518235 0
1971 2 1784 3516264 9
1971 3 1785 3518235 0
1971 4 1785 3518235 0
1971 5 1785 3518235 0
1971 6 1785 3518235 0
1971 7 1784 3516264 9
1971 8 1785 3518235 0
1971 9 1785 3518235 0
1971 10 1785 3518235 0
1971 11 1785 3518235 0
1971 12 1784 3516264 9
2215 3 819 1814085 0
2215 8 819 1814085 0
2313 0 1023 2366199 0
2313 1 1023 2366199 0
2313 2 1022 2363886 12
2313 3 1023 2366199 0
2313 4 1023 2366199 0
2313 5 1023 2366199 0
2313 6 1023 2366199 0
2313 7 1022 2363886 12
2313 8 1023 2366199 0
2313 9 1023 2366199 0
2313 10 1023 2366199 0
2313 11 1023 2366199 0
2313 12 1022 2363886 12
2345 3 315 738675 0
2345 8 315 738675 0
2539 0 255 647445 0
2539 1 255 647445 0
2539 2 254 644906 11
2539 3 255 647445 0
2539 4 255 647445 0
2539 5 255 647445 0
2539 6 255 647445 0
2539 7 254 644906 11
2539 8 255 647445 0
2539 9 255 647445 0
2539 10 255 647445 0
2539 11 255 647445 0
2539 12 254 644906 11
2575 3 2047 5271025 0
2575 8 2047 5271025 0
2839 0 315 894285 0
2839 1 315 894285 0
2839 2 314 891446 11
2839 3 315 894285 0
2839 4 315 894285 0
2839 5 315 894285 0
2839 6 315 894285 0
2839 7 314 891446 11
2839 8 315 894285 0
2839 9 315 894285 0
2839 10 315 894285 0
2839 11 315 894285 0
2839 12 314 891446 11
2847 0 1533 4364451 0
2847 1 1533 4364451 0
2847 2 1532 4361604 3
2847 3 1533 4364451 0
2847 4 1533 4364451 0
2847 5 1533 4364451 0
2847 6 1533 4364451 0
2847 7 1532 4361604 3
2847 8 1533 4364451 0
2847 9 1533 4364451 0
2847 10 1533 4364451 0
2847 11 1533 4364451 0
2847 12 1532 4361604 3
2857 0 1953 5579721 0
2857 1 1953 5579721 0
2857 2 1952 5576864 8
2857 3 1953 5579721 0
2857 4 1953 5579721 0
2857 5 1953 5579721 0
2857 6 1953 5579721 0
2857 7 1952 5576864 8
2857 8 1953 5579721 0
2857 9 1953 5579721 0
2857 10 1953 5579721 0
2857 11 1953 5579721 0
2857 12 1952 5576864 8
2859 0 341 974919 0
2859 1 341 974919 0
2859 2 340 972060 6
2859 3 341 974919 0
2859 4 341 974919 0
2859 5 341 974919 0
2859 6 341 974919 0
2859 7 340 972060 6
2859 8 341 974919 0
2859 9 341 974919 0
2859 10 341 974919 0
2859 11 341 974919 0
2859 12 340 972060 6
3799 0 1023 3886377 0
3799 1 1023 3886377 0
3799 2 1022 3882578 11
3799 3 1023 3886377 0
3799 4 1023 3886377 0
3799 5 1023 3886377 0
3799 6 1023 3886377 0
3799 7 1022 3882578 11
3799 8 1023 3886377 0
3799 9 1023 3886377 0
3799 10 1023 3886377 0
3799 11 1023 3886377 0
3799 12 1022 3882578 11
3863 0 1023 3951849 0
3863 1 1023 3951849 0
3863 2 1022 3947986 7
3863 3 1023 3951849 0
3863 4 1023 3951849 0
3863 5 1023 3951849 0
3863 6 1023 3951849 0
3863 7 1022 3947986 7
3863 8 1023 3951849 0
3863 9 1023 3951849 0
3863 10 1023 3951849 0
3863 11 1023 3951849 0
3863 12 1022 3947986 7
3865 3 2047 7911655 0
3865 8 2047 7911655 0
3869 0 1785 6906165 0
3869 1 1785 6906165 0
3869 2 1784 6902296 1
3869 3 1785 6906165 0
3869 4 1785 6906165 0
3869 5 1785 6906165 0
3869 6 1785 6906165 0
3869 7 1784 6902296 1
3869 8 1785 6906165 0
3869 9 1785 6906165 0
3869 10 1785 6906165 0
3869 11 1785 6906165 0
3869 12 1784 6902296 1
4015 3 1023 4107345 0
4015 8 1023 4107345 0
4089 0 1023 4183047 0
4089 1 1023 4183047 0
4089 2 1022 4178958 6
4089 3 1023 4183047 0
4089 4 1023 4183047 0
4089 5 1023 4183047 0
4089 6 1023 4183047 0
4089 7 1022 4178958 6
4089 8 1023 4183047 0
4089 9 1023 4183047 0
4089 10 1023 4183047 0
4089 11 1023 4183047 0
4089 12 1022 4178958 6
~~~

### Chain summary

~~~text
static dwell=1 parity=1 reverse=0 total_ticks=2730 exact_moved_snapshots=0 first_move=-1
matching dwell=1 parity=0 reverse=0 total_ticks=2730 exact_moved_snapshots=0 first_move=-1
matching dwell=5 parity=0 reverse=0 total_ticks=80 exact_moved_snapshots=0 first_move=-1
matching dwell=15 parity=0 reverse=0 total_ticks=240 exact_moved_snapshots=0 first_move=-1
matching dwell=39 parity=0 reverse=0 total_ticks=624 exact_moved_snapshots=0 first_move=-1
matching dwell=105 parity=0 reverse=0 total_ticks=1680 exact_moved_snapshots=0 first_move=-1
matching dwell=1364 parity=0 reverse=0 total_ticks=21824 exact_moved_snapshots=0 first_move=-1
matching dwell=1366 parity=0 reverse=0 total_ticks=21856 exact_moved_snapshots=1 first_move=1365
matching dwell=1365 parity=0 reverse=0 total_ticks=21840 exact_moved_snapshots=16 first_move=1365
matching dwell=1365 parity=0 reverse=1 total_ticks=21840 exact_moved_snapshots=16 first_move=1365
matching dwell=1365 parity=1 reverse=0 total_ticks=21840 exact_moved_snapshots=16 first_move=1365
matching dwell=1365 parity=1 reverse=1 total_ticks=21840 exact_moved_snapshots=16 first_move=1365
~~~

### Chain checkpoints

~~~text
topology dwell parity reverse tick completed_blocks active_cells exact_roto_cells unique_offset_or_9999 unique_phase_or_minus1 total_bitweight
static 1 1 0 15 15 5 1 9999 -1 174
static 1 1 0 1365 1365 209 11 9999 -1 12442
static 1 1 0 2730 2730 419 25 9999 -1 24654
matching 1 0 0 1 1 2 1 9999 -1 66
matching 1 0 0 2 2 2 1 9999 -1 70
matching 1 0 0 4 4 3 1 9999 -1 84
matching 1 0 0 8 8 3 1 9999 -1 98
matching 1 0 0 16 16 4 1 9999 -1 142
matching 1 0 0 1365 1365 184 1 9999 -1 8710
matching 1 0 0 2730 2730 353 1 9999 -1 16744
matching 5 0 0 5 1 2 1 9999 -1 74
matching 5 0 0 10 2 3 1 9999 -1 102
matching 5 0 0 20 4 4 0 9999 -1 166
matching 5 0 0 40 8 7 0 9999 -1 314
matching 5 0 0 80 16 12 0 9999 -1 642
matching 15 0 0 15 1 2 0 9999 -1 110
matching 15 0 0 30 2 4 0 9999 -1 206
matching 15 0 0 60 4 8 0 9999 -1 424
matching 15 0 0 120 8 16 0 9999 -1 864
matching 15 0 0 240 16 32 0 9999 -1 1730
matching 39 0 0 39 1 2 0 9999 -1 126
matching 39 0 0 78 2 4 0 9999 -1 242
matching 39 0 0 156 4 8 0 9999 -1 466
matching 39 0 0 312 8 16 0 9999 -1 934
matching 39 0 0 624 16 32 0 9999 -1 1812
matching 105 0 0 105 1 2 0 9999 -1 114
matching 105 0 0 210 2 4 0 9999 -1 226
matching 105 0 0 420 4 8 0 9999 -1 472
matching 105 0 0 840 8 16 0 9999 -1 952
matching 105 0 0 1680 16 32 0 9999 -1 1898
matching 1364 0 0 1364 1 2 1 9999 -1 116
matching 1364 0 0 2728 2 4 1 9999 -1 218
matching 1364 0 0 5456 4 7 1 9999 -1 378
matching 1364 0 0 10912 8 15 1 9999 -1 854
matching 1364 0 0 21824 16 30 1 9999 -1 1630
matching 1366 0 0 1366 1 2 1 9999 -1 66
matching 1366 0 0 2732 2 2 1 9999 -1 70
matching 1366 0 0 5464 4 4 1 9999 -1 92
matching 1366 0 0 10928 8 7 1 9999 -1 146
matching 1366 0 0 21856 16 16 1 9999 -1 326
matching 1365 0 0 1365 1 1 1 1 0 62
matching 1365 0 0 2730 2 1 1 2 0 62
matching 1365 0 0 5460 4 1 1 4 0 62
matching 1365 0 0 10920 8 1 1 8 0 62
matching 1365 0 0 21840 16 1 1 16 0 62
matching 1365 0 1 1365 1 1 1 1 0 62
matching 1365 0 1 2730 2 1 1 2 0 62
matching 1365 0 1 5460 4 1 1 4 0 62
matching 1365 0 1 10920 8 1 1 8 0 62
matching 1365 0 1 21840 16 1 1 16 0 62
matching 1365 1 0 1365 1 1 1 -1 0 62
matching 1365 1 0 2730 2 1 1 -2 0 62
matching 1365 1 0 5460 4 1 1 -4 0 62
matching 1365 1 0 10920 8 1 1 -8 0 62
matching 1365 1 0 21840 16 1 1 -16 0 62
matching 1365 1 1 1365 1 1 1 -1 0 62
matching 1365 1 1 2730 2 1 1 -2 0 62
matching 1365 1 1 5460 4 1 1 -4 0 62
matching 1365 1 1 10920 8 1 1 -8 0 62
matching 1365 1 1 21840 16 1 1 -16 0 62
~~~

### Local-clock controls

~~~text
mode offset perfect_nominal_steps unique_moved_ticks first_moved_tick final_active_cells offset_if_unique phase_if_unique active_nonreciprocal_choices
0 0 16 16 1365 1 16 0 0
1 1 0 0 -1 3 9999 -1 5
1 2 0 0 -1 4 9999 -1 14
1 13 0 0 -1 15 9999 -1 377
1 39 0 0 -1 17 9999 -1 1248
1 105 0 0 -1 17 9999 -1 3360
2 1 0 0 -1 3 9999 -1 0
3 1 0 0 -1 34 9999 -1 228
3 39 0 0 -1 34 9999 -1 29952
4 1 16 16 1365 1 16 0 0
~~~
