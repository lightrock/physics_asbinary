# Spatial Mechanics — Hierarchical work budgets: turtles at successive scales

**Experimental continuation of Spatial Mechanics III, 2026-12-16.** Francom's question: look from the scale of many of the previous model's extremely concentrated regions instead of its individual tetrahedral units. Does the mathematics reappear at successive scales?

The term “black-hole-like region” in the discussion means a computational occupancy condensate in the shared-budget toy model. It does not mean a physical black hole, event horizon, spacetime singularity or bound astronomical body.

## 1. Exact coarse-graining, without reprogramming the rate law

The previous model is a conservative zero-range process: source throughput $u(n)$, symmetric routing, product weight $f(0)=1$, $f(n)=\prod_{j=1}^n1/u(j)$. Take a region of $b$ fine sites, with total population $N$. Define

$$Z_{b,N}=\sum_{n_1+\cdots+n_b=N}\prod_{i=1}^b f(n_i).$$

Conditioning on the region's population in the exact equilibrium measure gives the canonical distribution within that region. For any constituent site $i$, the expected throughput under that conditional measure is

$$q_b(N)=E[u(n_i)\mid N]=\frac{Z_{b,N-1}}{Z_{b,N}},\quad N\ge1;\quad q_b(0)=0.$$

Proof: multiply each product weight by $u(n_i)$, use $u(n_i)f(n_i)=f(n_i-1)$ for the nonzero term, and decrement that site's occupancy. The numerator becomes precisely the partition sum with total $N-1$. The actual flow across a particular symmetric fine boundary edge is its routing probability times this expectation. The annealed coarse model used below assumes comparable symmetric boundary factors for all coarse links, with an overall normalization. It is not exact dynamic lumping of an arbitrary microscopic graph: the instantaneous exit rate depends on the internal occupancy configuration, and slow local mixing may prevent equilibration between region-to-region exchanges.

Group $c$ such regions at the next scale. The weights compose by convolution:

$$Z_{bc,N}=\sum_{N_1+\cdots+N_c=N}\prod_{j=1}^c Z_{b,N_j}.$$

This holds at every finite scale by grouping the terms of the same partition function. It can also be viewed as the formal power series coefficient $[z^N]F(z)^{bc}$ even when $F$ has zero radius of convergence. No new attraction parameter, saturation size, or physical identification is inserted at each grouping. Grouping is chosen, not automatically discovered by the system.

## 2. Two architectures renormalize differently

**Independent capacity** with per-unit workload parameter $\gamma$:

$$u(n)=n/[1+\gamma(n-1)],\quad Z_{b,N}=\gamma^N(b/\gamma)^{\overline N}/N!,\quad q_b(N)=N/[b+\gamma(N-1)].$$

For $\gamma=0$ take the continuous limit, $q_b(N)=N/b$. Multiplying by $b$ gives the original independent-capacity shape with effective parameter $\gamma/b$. At fixed microscopic density $\rho$, the relative variance of a block population in the large-system equilibrium tends to $(1+\gamma\rho)/(b\rho)$; grouping decreases relative fluctuations. This can be obtained directly from the negative-binomial sum or the finite Dirichlet-multinomial marginal with parameter $b/\gamma$ for each equal block, letting the number of blocks tend to infinity.

**Shared capacity** at $\gamma=1$: $u(n)=1/n$, $f(n)=n!$. Write $A_b(N)=Z_{b,N}/N!$. Then

$$A_b(N)=\sum_{k=0}^N\frac{A_{b-1}(N-k)}{\binom Nk},\quad A_0(0)=1,\quad A_0(N>0)=0,$$

$$q_b(N)=\frac{A_b(N-1)}{N A_b(N)}.$$

For every fixed $b$, $A_b(N)\to b$ as $N\to\infty$. Proof by induction: for $b=1$ the scaled coefficient is one. For $b>1$, the two endpoint contributions are $A_{b-1}(N)$ and $A_{b-1}(0)=1$. The remaining terms have sum bounded by $\sup_m A_{b-1}(m)\sum_{k=1}^{N-1}\binom Nk^{-1}$. This supremum is finite by induction (a convergent sequence is bounded), and the reciprocal-binomial sum is $O(1/N)$: two edge terms $2/N$, and at most $N-3$ inner terms bounded by $2/[N(N-1)]$. Thus the limit is $(b-1)+1=b$. Consequently $q_b(N)\sim 1/N$ for fixed $b$ as $N$ grows.

This is asymptotic scale recurrence, not exact equality of all finite-scale rate curves. The stronger simultaneous limit with $N/b$ fixed is only tested numerically here. The factor $b$ in the next table is a rescaling of the reference throughput; it is not a measured physical time dilation.

### Numerical finite-scale recurrence

Group by a factor of eight repeatedly (a test choice, not a physical constant). The normalized shared-capacity throughputs are:

| Fine sites per region $b$ | $bq_b(b)$ | $bq_b(2b)$ | $bq_b(4b)$ |
|---:|---:|---:|---:|
| 8 | 1.1871310533 | 0.5223239109 | 0.2520092922 |
| 64 | 1.0170315475 | 0.5020018236 | 0.2502446509 |
| 512 | 1.0019725100 | 0.5002448612 | 0.2500305251 |
| 4096 | 1.0002444392 | 0.5000305288 | 0.2500038148 |

The ratios approach the shape $1/x$ with $x=N/b$ in the tested sequence. The scaled partition coefficient $A_b(xb)/b$ tends numerically toward values consistent with $e^{1/x}$ (e.g. 2.7189467702 at $b=N=4096$, 1.6486961595 at $N=2b$, and 1.2839788846 at $N=4b$). This is an observed pattern, not a proven simultaneous limit.

The scaled recurrence was evaluated in double precision, pairing symmetric reciprocal-binomial terms and dropping central terms below a cutoff of $10^{-200}$ in the deep calculation ($10^{-28}$ for dynamic rate tables). The largest previous scaled coefficient in the deep calculation was about $4.21\times10^{53}$; omitted positive terms at any row were bounded in magnitude by $(N+1)\max A_{b-1}\cdot10^{-200}$ ignoring floating-point rounding. Each nonzero exact row is at least 1, so this is a tiny local relative cutoff error; relative cutoff errors accumulate multiplicatively through the positive recurrence. Ordinary floating-point rounding remains. The main recurrence was separately tested against exact integer factorial partition sums for all $N\le128$ and $b=1,2,4,8,16,32$, with maximum observed relative discrepancy below $3\times10^{-15}$. The deep table is a numerical calculation, not 4,096 direct dynamic simulations.

## 3. Many condensed regions as the new participants

A closed shared-budget region with $b=N=32$ has an exact canonical probability $0.9603655085631071$ of holding at least 90% of its population at one fine site. For $b=N=128$ this probability is $0.9999999993190444$. Thus an ensemble of 1,024 separate $b=32$ internally equilibrated regions has an expected roughly 983.4 such locally concentrated regions before allowing exchange. This is a conditional equilibrium statement; inner microstates were not independently simulated in the new runs.

Next assign these regions to a periodic degree-four diamond **coarse** graph, with every region initially containing $b$ units. Permit exchange of one fine unit at a time between neighboring regions, using the exact conditional-throughput expression above (numerically evaluated). The $b$-site region is assumed to equilibrate internally after each change of population. This is an intentionally annealed experiment with specified coarse topology, not a claim that whole condensates move bodily or that a real microscopic arrangement equilibrates that quickly.

At each attempt select a region uniformly, accept departure with probability $q_b(N)/(32 q_b(b))$, and choose a neighbor uniformly upon acceptance. The constant 32 provides a common bound for the rate tables and matches initial departure probability across all cases. One nominal sweep is $V$ coarse attempts. No physical time unit is assigned. Initial population is exactly $Vb$ and is conserved; all sampled states assert total population. Two seeds (20261216, 20261217), 100,000 sweeps per run, snapshots at 0, 100, 1,000, 10,000 and 100,000 sweeps. There are 20 total experiments across five $(V,b)$ settings and two resource architectures. Rates and random choices have numerical/modulo rounding. Two-run means at the final snapshot are descriptive, not equilibrium predictions or uncertainty intervals.

| Coarse regions $V$ | Fine sites $b$ | Total conserved units | Independent: % in regions ≥4b | Shared: % in regions ≥4b | Shared mean largest region / b |
|---:|---:|---:|---:|---:|---:|
| 128 | 1 | 128 | 31.64 | 98.83 | 81.50 |
| 128 | 8 | 1024 | 0 | 98.78 | 21.81 |
| 128 | 32 | 4096 | 0 | 96.12 | 11.52 |
| 128 | 128 | 16384 | 0 | 78.66 | 6.57 |
| 1024 | 32 | 32768 | 0 | 94.96 | 14.77 |

For the 1,024-region shared case, the two final largest populations are 13.46875 and 16.0625 times the starting region population; the average fraction of global population in the richest region is only 1.442%. Thus the population has formed many higher-density regions, not a single equilibrated upper-scale pile. The mass fraction at regions of at least four times their start rose from 0% after 1,000 sweeps to 30.992% after 10,000 and 94.960% after 100,000. The independent capacity controls remained much more uniform. The threshold four is a statistic, not a departure rule.

## 4. A direction for the net mass flow, without a directional kick to a unit

For two adjacent regions, the instantaneous expected net number of units transferred from $i$ to $j$ per coarse attempt is

$$\frac{q_b(N_i)-q_b(N_j)}{4V\cdot32q_b(b)}.$$

On the falling portion of the shared-throughput curve, a smaller region exports more than a larger one. Under independent capacity with $b>1$ and $\gamma=1$, throughput grows with mass, tending to restore local equality. This is a signed expected mass current, not the conditional directional drift of a particular moving unit, which stays zero at every departure. Together with the scale-recurring shared-bottleneck law, it supplies a concrete statistical mechanism for continued coarsening. A deterministic mean-field closure around equal mass would yield an unstable diffusion sign for decreasing throughput; that closure is not necessary for the exact edge-current statement and is not the exact nonlinear expectation dynamics.

## 5. What has and has not been demonstrated

The exact partition composition and conditional rate identity survive arbitrary repeated equal-region grouping. Independent capacity weakens *relative* fluctuations; shared capacity preserves an approximately reciprocal mass-throughput law at the tested scales. A higher-scale population of many internally concentrated modules therefore coarsens under an annealed exchange model without reassigning an attraction strength or a cap.

This is not a proof that real galaxies or black holes congregate through computation. Regions are predefined and internally equilibrated by assumption; actual coarse configurations may retain memory, and the local condensation mixing time could be longer than the communication time. A full equilibrium of the connected fine model may favor one ultimate pile rather than a persistent hierarchy of nested objects. The runs exchange individual fine units, not entire moving condensates. Physical acceleration, angular momentum, spatial geometry, clock relations, persistent moving composites and identification with the $Z_0$ machine remain open. The next experiment should replace the assumed rapid internal equilibrium by explicit weakly coupled modules and measure memory, timescale separation and whether the larger regions remain meaningful objects.

## Reproduction

The first Python listing computes scaled coefficients and independently checks the small exact integer table. For the deep table change both occurrences of the cutoff $10^{-28}$ to $10^{-200}$ and use the deep invocation below. Generate coarse rate tables, compile and execute the C source. The archived scripts refer to /tmp for scratch data. No external input beyond NumPy and a C compiler is needed. All 100 snapshot rows are included as raw evidence.


### Coefficients and exact comparison

~~~python
from math import factorial
import numpy as np
from time import perf_counter
def weights(bmax,nmax,targets):
    # A_b(n)=Z_b(n)/n!, scaled to avoid large factorials.
    # Precompute reciprocal binomial coefficients by recurrence for symmetric halves.
    # For the large-n table omit tiny terms only with a conservative absolute truncation bound.
    n=np.arange(nmax+1,dtype=np.float64)
    active=[]
    inv=np.ones(nmax+1)
    # Retain every term whose reciprocal binomial coefficient is at least 1e-28;
    # all later central terms are smaller. Include the midpoint only once.
    for k in range(nmax//2+1):
        start=2*k
        if k:inv[start:]*=k/(n[start:]-k+1)
        # Recompute recurrence correctly for n>=2*k; inv[2*k:] at previous k already computed.
        v=inv[start:]
        # We retain the contiguous low-n range where v>= threshold.
        pos=np.flatnonzero(v>=1e-28)
        if not len(pos):break
        end=start+pos[-1]+1
        active.append((k,end,inv[start:end].copy()))
    z=np.zeros(nmax+1);z[0]=1
    out={}
    maxz=1.
    for b in range(1,bmax+1):
        a=np.zeros(nmax+1)
        for k,end,val in active:
            # term k + term n-k except center
            a[2*k:end]+=val*(z[k:end-k]+z[k])
            a[2*k]-=val[0]*z[k]
        # A_b(n) >= 1 for all n if b>=1, so this absolute local truncation bound is also relative.
        # Maximum previous weight * omitted term count * cutoff.
        maxz=max(maxz,float(np.max(z)))
        z=a
        if b in targets:out[b]=z.copy()
    # Global error accumulation bound is conservatively bounded using operator row sums <= 3
    # per level (see small-n exact comparison; bound grows loose for large b).
    return out,maxz
if __name__=='__main__':
    bset=[1,2,4,8,16,32,64,128]
    start=perf_counter()
    z,mz=weights(max(bset),1024,bset)
    print('seconds',perf_counter()-start,'max scaled weight',mz)
    for b,a in z.items():
        print('b',b,'n,bnormalized-throughput,scaledweight')
        for x in [.5,1,2,4,8]:
            n=max(1,int(b*x))
            u=a[n-1]/a[n]/n
            print(n,round(b*u,9),round(a[n]/b,9),end='; ')
        print()
    # exact integer compare for b<=32,n<=128
    N=128; f=[factorial(k) for k in range(N+1)]; a=[1]+[0]*N
    for b in range(1,33):
        a=[sum(f[k]*a[n-k] for k in range(n+1)) for n in range(N+1)]
        if b in z:
            err=max(abs(float(a[n]/f[n])/z[b][n]-1) for n in range(N+1))
            print('exact comparison',b,err)
            assert err<1e-12
~~~

### Deep calculation

~~~python
from multiscale_deep import weights
B=[8,64,512,4096]
z,m=weights(max(B),4*max(B),set(B))
for b,a in z.items():
 print(b,[(n,b*a[n-1]/a[n]/n,a[n]/b) for n in [b,2*b,4*b]])
~~~

### Rate tables

~~~python
from multiscale import weights
import numpy as np
cases=[(128,1),(128,8),(128,32),(128,128),(1024,32)]
# q_b=Z_b(n-1)/Z_b(n); normalize each case to equal initial accepted rate 1/8.
maxN=max(V*b for V,b in cases)
z,peak=weights(max(b for _,b in cases),maxN,{b for _,b in cases})
print('peak scaled coefficient in recurrence',peak)
for V,b in cases:
 n=np.arange(1,V*b+1,dtype=np.float64)
 for shared in (0,1):
  a=z[b]
  q=a[:V*b]/a[1:V*b+1]/n if shared else n/(b+n-1)
  q=q/(q[b-1]*32)
  assert np.max(q)<=1 and np.min(q)>0
  print(V,b,shared,'max acceptance',max(q),'initial',q[b-1], 'work at 4b',32*q[4*b-1])
  np.concatenate(([0.],q)).astype('<f8').tofile(f'/tmp/cow-rate-{V}-{b}-{shared}.bin')
~~~

### Simulation

~~~c
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <assert.h>
static uint64_t state;
static uint64_t rng(void){uint64_t x=state;x^=x>>12;x^=x<<25;x^=x>>27;state=x;return x*UINT64_C(2685821657736338717);}
static unsigned ri(unsigned n){return rng()%n;}
static double rf(void){return (rng()>>11)*0x1.0p-53;}
static int site(int L,int x,int y,int z,int s){return ((((x+L)%L)*L+(y+L)%L)*L+(z+L)%L)*2+s;}
static void snapshot(int V,int b,int shared,int seed,int t,int *n,long long hops){
 long long total=0,heavy=0;int max=0,above=0,filled=0;double sq=0;
 for(int i=0;i<V;i++){total+=n[i];if(n[i]>=4*b)heavy+=n[i];if(n[i]>=2*b)above++;if(n[i])filled++;if(n[i]>max)max=n[i];sq+=(double)n[i]*n[i];}
 assert(total==(long long)V*b);
 printf("%d %d %d %d %d %.9f %.6f %.9f %d %d %.6f %lld\n",V,b,shared,seed,t,(double)heavy/total,(double)max/b,(double)max/total,above,filled,sq/V/b/b-1,hops);
}
int main(int argc,char **argv){
 assert(argc==5);int L=atoi(argv[1]),b=atoi(argv[2]),shared=atoi(argv[3]),seed=atoi(argv[4]),V=2*L*L*L,M=V*b;
 state=seed;int (*adj)[4]=malloc(V*sizeof *adj),*n=malloc(V*sizeof *n);double *rate=malloc((M+1)*sizeof *rate);
 char path[80];snprintf(path,sizeof path,"/tmp/cow-rate-%d-%d-%d.bin",V,b,shared);FILE *f=fopen(path,"rb");assert(f);assert(fread(rate,sizeof(double),M+1,f)==M+1);fclose(f);
 for(int x=0;x<L;x++)for(int y=0;y<L;y++)for(int z=0;z<L;z++)for(int s=0;s<2;s++){int i=site(L,x,y,z,s),d=s?1:-1;adj[i][0]=site(L,x,y,z,1-s);adj[i][1]=site(L,x+d,y,z,1-s);adj[i][2]=site(L,x,y+d,z,1-s);adj[i][3]=site(L,x,y,z+d,1-s);n[i]=b;}
 for(int i=0;i<V;i++)for(int d=0;d<4;d++)assert(adj[adj[i][d]][d]==i);
 for(int k=0;k<=M;k++) assert(rate[k]>=0&&rate[k]<=1);
 long long hops=0;snapshot(V,b,shared,seed,0,n,hops);
 for(int t=1;t<=100000;t++){for(int i=0;i<V;i++){int j=ri(V);if(rf()<rate[n[j]]){int k=adj[j][ri(4)];n[j]--;n[k]++;hops++;}}if(t==100||t==1000||t==10000||t==100000)snapshot(V,b,shared,seed,t,n,hops);}
 free(adj);free(n);free(rate);
}
~~~

### Commands

~~~bash
# Save the first listing as /tmp/multiscale.py, second as /tmp/cow_rates.py,
# and C as /tmp/cow_hierarchy.c.
cd /tmp
python multiscale.py
sed 's/1e-28/1e-200/g' multiscale.py > multiscale_deep.py
# Then execute the deep invocation.
python cow_rates.py
gcc -O3 cow_hierarchy.c -o cow_hierarchy
echo "V b shared seed sweep mass_ge4b max_over_b max_fraction blocks_ge2b occupied cv_squared hops"
for combo in '4 1' '4 8' '4 32' '4 128' '8 32'; do
 set -- $combo; L=$1; b=$2
 for shared in 0 1; do
  for seed in 20261216 20261217; do
   ./cow_hierarchy "$L" "$b" "$shared" "$seed"
  done
 done
done
~~~

### Raw snapshots

~~~text
V b shared seed sweep mass_ge4b max_over_b max_fraction blocks_ge2b occupied cv_squared hops
128 1 0 20261216 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 1 0 20261216 100 0.210937500 5.000000 0.039062500 34 70 1.468750 264
128 1 0 20261216 1000 0.218750000 8.000000 0.062500000 30 71 1.781250 2065
128 1 0 20261216 10000 0.343750000 7.000000 0.054687500 30 66 1.921875 20489
128 1 0 20261216 100000 0.265625000 6.000000 0.046875000 32 70 1.515625 200900
128 1 0 20261217 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 1 0 20261217 100 0.179687500 6.000000 0.046875000 33 72 1.421875 264
128 1 0 20261217 1000 0.390625000 8.000000 0.062500000 31 61 2.218750 2124
128 1 0 20261217 10000 0.390625000 8.000000 0.062500000 34 57 2.281250 20429
128 1 0 20261217 100000 0.367187500 8.000000 0.062500000 30 61 2.250000 199959
128 1 1 20261216 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 1 1 20261216 100 0.218750000 4.000000 0.031250000 40 64 1.484375 164
128 1 1 20261216 1000 0.632812500 11.000000 0.085937500 27 41 4.109375 960
128 1 1 20261216 10000 0.859375000 26.000000 0.203125000 10 21 15.046875 4734
128 1 1 20261216 100000 0.992187500 78.000000 0.609375000 2 3 65.296875 19610
128 1 1 20261217 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 1 1 20261217 100 0.218750000 5.000000 0.039062500 39 61 1.703125 203
128 1 1 20261217 1000 0.703125000 11.000000 0.085937500 25 36 4.703125 990
128 1 1 20261217 10000 0.882812500 39.000000 0.304687500 8 21 19.250000 4882
128 1 1 20261217 100000 0.984375000 85.000000 0.664062500 2 4 68.593750 18221
128 8 0 20261216 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 8 0 20261216 100 0.000000000 1.875000 0.014648438 0 128 0.076660 392
128 8 0 20261216 1000 0.000000000 2.375000 0.018554688 7 128 0.206787 3877
128 8 0 20261216 10000 0.000000000 2.500000 0.019531250 5 128 0.252197 37980
128 8 0 20261216 100000 0.000000000 2.500000 0.019531250 4 128 0.228271 375506
128 8 0 20261217 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 8 0 20261217 100 0.000000000 1.750000 0.013671875 0 128 0.069092 427
128 8 0 20261217 1000 0.000000000 2.125000 0.016601562 3 127 0.219238 3912
128 8 0 20261217 10000 0.000000000 2.250000 0.017578125 3 128 0.186523 38019
128 8 0 20261217 100000 0.000000000 2.750000 0.021484375 6 128 0.222900 375145
128 8 1 20261216 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 8 1 20261216 100 0.000000000 2.000000 0.015625000 2 126 0.158936 395
128 8 1 20261216 1000 0.000000000 3.875000 0.030273438 35 94 1.526611 2997
128 8 1 20261216 10000 0.903320312 8.875000 0.069335938 21 37 5.285156 12128
128 8 1 20261216 100000 0.989257812 21.250000 0.166015625 9 20 14.498047 48391
128 8 1 20261217 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 8 1 20261217 100 0.000000000 1.875000 0.014648438 0 127 0.133057 427
128 8 1 20261217 1000 0.000000000 3.875000 0.030273438 36 86 1.419434 2920
128 8 1 20261217 10000 0.744140625 8.250000 0.064453125 24 44 4.420654 12762
128 8 1 20261217 100000 0.986328125 22.375000 0.174804688 7 21 17.354248 50499
128 32 0 20261216 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 32 0 20261216 100 0.000000000 1.218750 0.009521484 0 128 0.005371 401
128 32 0 20261216 1000 0.000000000 1.687500 0.013183594 0 128 0.035187 4016
128 32 0 20261216 10000 0.000000000 1.718750 0.013427734 0 128 0.064011 39857
128 32 0 20261216 100000 0.000000000 1.968750 0.015380859 0 128 0.066269 393816
128 32 0 20261217 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 32 0 20261217 100 0.000000000 1.187500 0.009277344 0 128 0.005478 425
128 32 0 20261217 1000 0.000000000 1.437500 0.011230469 0 128 0.034943 4069
128 32 0 20261217 10000 0.000000000 2.031250 0.015869141 1 128 0.057037 40008
128 32 0 20261217 100000 0.000000000 1.656250 0.012939453 0 128 0.058914 394323
128 32 1 20261216 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 32 1 20261216 100 0.000000000 1.187500 0.009277344 0 128 0.006454 399
128 32 1 20261216 1000 0.000000000 2.312500 0.018066406 2 124 0.344330 4292
128 32 1 20261216 10000 0.203857422 4.781250 0.037353516 35 68 2.211349 24061
128 32 1 20261216 100000 0.935791016 11.343750 0.088623047 16 31 7.649628 100271
128 32 1 20261217 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 32 1 20261217 100 0.000000000 1.187500 0.009277344 0 128 0.007004 427
128 32 1 20261217 1000 0.000000000 2.187500 0.017089844 4 124 0.336487 4386
128 32 1 20261217 10000 0.203369141 4.812500 0.037597656 35 72 2.360901 24282
128 32 1 20261217 100000 0.986572266 11.687500 0.091308594 15 36 7.779266 98656
128 128 0 20261216 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 128 0 20261216 100 0.000000000 1.054688 0.008239746 0 128 0.000344 399
128 128 0 20261216 1000 0.000000000 1.140625 0.008911133 0 128 0.003263 4041
128 128 0 20261216 10000 0.000000000 1.351562 0.010559082 0 128 0.014111 40304
128 128 0 20261216 100000 0.000000000 1.523438 0.011901855 0 128 0.017293 398554
128 128 0 20261217 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 128 0 20261217 100 0.000000000 1.046875 0.008178711 0 128 0.000362 423
128 128 0 20261217 1000 0.000000000 1.109375 0.008666992 0 128 0.003030 4071
128 128 0 20261217 10000 0.000000000 1.312500 0.010253906 0 128 0.012769 40489
128 128 0 20261217 100000 0.000000000 1.437500 0.011230469 0 128 0.013660 398976
128 128 1 20261216 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 128 1 20261216 100 0.000000000 1.046875 0.008178711 0 128 0.000335 395
128 128 1 20261216 1000 0.000000000 1.210938 0.009460449 0 128 0.005360 4020
128 128 1 20261216 10000 0.000000000 2.828125 0.022094727 26 101 0.900807 38525
128 128 1 20261216 100000 0.808898926 6.804688 0.053161621 25 59 3.771230 181488
128 128 1 20261217 0 0.000000000 1.000000 0.007812500 0 128 0.000000 0
128 128 1 20261217 100 0.000000000 1.046875 0.008178711 0 128 0.000381 427
128 128 1 20261217 1000 0.000000000 1.171875 0.009155273 0 128 0.004818 4073
128 128 1 20261217 10000 0.000000000 2.570312 0.020080566 28 96 0.861451 39256
128 128 1 20261217 100000 0.764282227 6.328125 0.049438477 28 49 3.616549 176428
1024 32 0 20261216 0 0.000000000 1.000000 0.000976562 0 1024 0.000000 0
1024 32 0 20261216 100 0.000000000 1.312500 0.001281738 0 1024 0.006142 3257
1024 32 0 20261216 1000 0.000000000 1.656250 0.001617432 0 1024 0.035566 32173
1024 32 0 20261216 10000 0.000000000 1.750000 0.001708984 0 1024 0.067188 315539
1024 32 0 20261216 100000 0.000000000 2.218750 0.002166748 2 1024 0.064138 3152637
1024 32 0 20261217 0 0.000000000 1.000000 0.000976562 0 1024 0.000000 0
1024 32 0 20261217 100 0.000000000 1.281250 0.001251221 0 1024 0.005274 3239
1024 32 0 20261217 1000 0.000000000 1.531250 0.001495361 0 1024 0.037752 32316
1024 32 0 20261217 10000 0.000000000 1.875000 0.001831055 0 1024 0.059597 315711
1024 32 0 20261217 100000 0.000000000 1.812500 0.001770020 0 1024 0.058815 3152143
1024 32 1 20261216 0 0.000000000 1.000000 0.000976562 0 1024 0.000000 0
1024 32 1 20261216 100 0.000000000 1.312500 0.001281738 0 1024 0.007715 3275
1024 32 1 20261216 1000 0.000000000 2.750000 0.002685547 34 953 0.366764 34186
1024 32 1 20261216 10000 0.306854248 5.406250 0.005279541 275 570 2.412634 188551
1024 32 1 20261216 100000 0.955200195 13.468750 0.013153076 127 268 7.717379 784804
1024 32 1 20261217 0 0.000000000 1.000000 0.000976562 0 1024 0.000000 0
1024 32 1 20261217 100 0.000000000 1.250000 0.001220703 0 1024 0.006229 3217
1024 32 1 20261217 1000 0.000000000 2.468750 0.002410889 37 956 0.362118 34544
1024 32 1 20261217 10000 0.312988281 5.781250 0.005645752 272 557 2.380312 187922
1024 32 1 20261217 100000 0.944000244 16.062500 0.015686035 130 269 7.887354 798437
~~~
