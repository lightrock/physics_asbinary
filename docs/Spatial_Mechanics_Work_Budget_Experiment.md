# Spatial Mechanics — Experiment: work-budget clustering without an occupancy cap

**Research continuation, 2026-12-16.** Companion to Spatial Mechanics II. This is an experimental record, not a new physical law or identification of matter with a computer.

## Question

Francom proposes that clumped information machines spend more of their time talking to each other and less time servicing far pointers. Spatial Mechanics II used an explicit saturation parameter to stop quadratic attraction. Can finite service capacity alone produce statistical clustering without that parameter?

## Model

Use the periodic degree-four diamond graph with $V=2L^3$ sites and $M=V$ individually tagged units. Every unit attempts updates at the same nominal rate. Given occupancy $n\geq1$, a unit devotes one weighted opportunity to a far-pointer update and $\gamma(n-1)$ to internal communication. Thus its far-pointer probability per attempt is

$$a(n)=\frac{1}{1+\gamma(n-1)}.$$

All unsuccessful far-pointer opportunities represent the coarse-grained internal-work branch, not an independently simulated queue. On success, choose one of the four tetrahedral directions uniformly. Destination occupancy is not read. There is no attraction rule, minimum cluster size, excluded volume, occupancy cutoff, or externally imposed preferred site. This is still a supplied rate law, a supplied graph and a random sequential scheduler; neither the graph nor this law is derived from the historical impedance bit string. Occupancy is only bounded by the conserved total $M$.

Compare two resource architectures:

* Per-unit capacity: total departure throughput $u(n)=na(n)$.
* One shared capacity per site: distribute one total work opportunity among its $n$ inhabitants, so $u(n)=a(n)$.

A sweep is $M$ randomly chosen unit attempts, not a physical second or a derivation of a global physical clock.

## Exact stationary law: per-unit capacity

The aggregated occupancy transition along a directed edge is proportional to $u(n_i)/4$. Detailed balance on the undirected graph gives

$$\pi(\mathbf n)=Z_{V,M}^{-1}\prod_i f(n_i),\quad f(0)=1,\quad f(n)=\prod_{j=1}^{n}u(j)^{-1},\quad \sum_i n_i=M.$$

The proof follows from $u(n)f(n)=f(n-1)$: the probability flow between two neighboring occupancy configurations is identical in both directions. For $\gamma>0$, write $\alpha=1/\gamma$. Then

$$ f(n)=\gamma^n\frac{(\alpha)^{\overline n}}{n!},\quad F(z)=(1-\gamma z)^{-\alpha}.$$

Here $(\alpha)^{\overline n}$ denotes the rising factorial. Conditioning on $M$ cancels the common factor $\gamma^M$. The finite law is Dirichlet-multinomial with identical parameters $\alpha$. A one-site marginal is beta-binomial, with parameters $M,\alpha,(V-1)\alpha$:

$$p_0=\prod_{j=0}^{M-1}\frac{(V-1)\alpha+j}{V\alpha+j},\quad
\frac{p_{k+1}}{p_k}=\frac{M-k}{k+1}\frac{\alpha+k}{(V-1)\alpha+M-k-1}.$$

At $\gamma=0$ the independent-walker limit is multinomial, with one-site binomial marginal. The exact mean successful far-pointer attempts per unit attempt is

$$h=\frac{V}{V+\gamma(M-1)}.$$

Indeed $E[u(n_i)]=Z_{V,M-1}/Z_{V,M}=M/[V+\gamma(M-1)]$. The exact probability two distinct tagged units occupy the same site at stationarity is $(1+\gamma)/(V+\gamma)$; this is a reference for the lagged pair experiment, not its exact finite-lag answer.

In the thermodynamic limit $M/V\to\rho$ at fixed finite $\gamma$, the single-site law approaches a negative binomial with mean $\rho$ and variance $\rho+\gamma\rho^2$. Its tail is exponential times a power; no finite-density condensation is required. A direct finite-population no-macroscopic-clump proof follows from $E[n_i(n_i-1)]=M(M-1)\alpha(\alpha+1)/[(V\alpha)(V\alpha+1)]$, bounded at fixed density and fixed $\gamma$. Markov's inequality on the falling factorial and a union bound over sites give $P(\max_i n_i\geq\epsilon M)=O(1/V)$ for each fixed $\epsilon>0$. This does not imply a hard maximum occupancy or permanent stable bound states.

## Simulations

39 simulations, 12,000 sweeps each. Per-unit architecture: $L=6,8$, five $\gamma$ values, three seeds; two starts have exactly one unit at each site, the third starts from the exact stationary distribution via a Pólya urn (ideal independent random draws). Shared architecture: $L=4,6,8$, $\gamma=1$, three uniform starts each. Last 6,000 sweeps used for statistics; occupancies sampled every 20 sweeps. All sample totals checked. RNG is xorshift64* with modulo selection (a tiny finite RNG bias is possible). Simulation results are descriptive, not independent-sample confidence intervals.

At 1,024 sites (three-run means; exact predictions from the finite marginal):

| Work ratio | Units at sites with ≥4: exact | Simulation | Average maximum occupancy | Successful far-pointer attempts |
|---:|---:|---:|---:|---:|
| 0 | 8.003% | 8.067% | 5.53 | 100.000% |
| 0.25 | 14.763% | 14.706% | 6.82 | 80.041% |
| 1 | 31.195% | 31.076% | 10.22 | 50.069% |
| 4 | 61.167% | 61.121% | 22.42 | 20.019% |
| 16 | 85.342% | 85.164% | 51.91 | 5.929% |

The size-biased average occupancy seen by a tagged unit is exactly $1+(M-1)(1+\gamma)/(V+\gamma)$, approaching $1+\rho(1+\gamma)$. The overall density remains one in every experiment.

### Shared bottleneck

At $\gamma=1$, the site-wide capacity variant has $u(n)=1/n$ and $f(n)=n!$. There is no normalizable positive-fugacity generating function: the factorial series has radius zero. This alone does not establish a thermodynamic condensation theorem. For a finite system, however, exact integer recursion

$$Z_{v,m}=\sum_{k=0}^m k!\,Z_{v-1,m-k},\qquad Z_{0,0}=1$$

gives $P(\max_i n_i\geq\lceil0.9M\rceil)=0.9603655085631071$ for $V=M=32$, and $0.9999999993190444$ for $V=M=128$. Events for different sites are disjoint because the threshold exceeds half the total. The 432- and 1,024-site simulations were strongly concentrated in multiple piles, not equilibrated to one giant site; growth was slow. At 1,024 sites, mean mass fraction at sites of ≥4 was 98.178%, average maximum occupancy 125.93, and hop success 1.742%. This is finite-time computational concentration, not physical collapse or a black hole.

## Persistence: are the same individuals still together?

12 further simulations at $V=M=1024$, each 40,000 sweeps, initialized from the stationary distribution for per-unit capacity. At every 2,000th sweep in the second half, each tagged unit with at least one co-resident selects one uniformly from its co-residents. Compare their sites after 10, 100 and 1,000 sweeps. Report co-location, allowing separation and reunion, not uninterrupted residence or a moving composite object. The snapshot intervals are correlated; results are descriptive.

| Work ratio | Pair co-location after 10 | after 100 | after 1,000 | Independent-time stationary reference |
|---:|---:|---:|---:|---:|
| 0 | 0.68% | 0.14% | 0.19% | 0.098% |
| 1 | 6.44% | 0.23% | 0.26% | 0.195% |
| 4 | 44.77% | 3.77% | 0.51% | 0.486% |
| 16 | 87.79% | 47.66% | 5.60% | 1.635% |

Important distinction: a persistent statistical population need not possess persistent membership. Even the strongest tested work ratio has substantial membership turnover. The 1,000-sweep pair correlation at $\gamma=16$ remains above the independent-time reference; it has not necessarily fully mixed. No object identity or physical binding is established.

## What this cannot do: gravitational acceleration

In an unfolded diamond embedding, the four equally probable tetrahedral displacements have zero vector sum and unit length. Given the entire configuration and a tagged unit's current location, its conditional directional drift is exactly zero: internal workload changes the probability of moving, not the mean displacement of a successful move. The unwrapped tagged position is a martingale. Its mean squared displacement equals its expected cumulative successful moves in squared edge units, because cross terms vanish by conditional mean zero. In stationarity, this is $h t$ in units of sweeps, with the usual three-dimensional diffusion coefficient $h/6$. This holds even in an inhomogeneous instantaneous occupancy configuration; it does not say transport of density is spatially uniform. Slower sources increase residence and accumulation without an acceleration toward the overloaded site. To get force-like motion one needs a directional, relational update mechanism and a test of momentum, not just scalar slowdown.

## Research implication

The difference between independently available processing capacity and a common bottleneck is enough to separate statistical clustering from extreme concentration within this deliberately simple model. For $\gamma=1$ in the independently provisioned architecture, every occupied site has the same total far-pointer throughput, regardless of population; no clump-size threshold is imposed. The next research target is how pointer handshakes could preferentially allocate particular directions, and how a population might retain identity while it moves. A physical gravity, inertia, Lorentz symmetry or identification of a unit with a proton is not established.

## Reproduction

Save the first C listing as overhead.c and the second as overhead-lag.c; compile each with gcc -O3 and run. The exact-marginal and finite shared-capacity checks are included after the raw output. The code uses a nominal sweep rather than a microscopic synchronous pointer swap.

### Main simulation

~~~c
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
#include <assert.h>
static uint64_t state;
static uint64_t rnd(void){uint64_t x=state; x^=x>>12;x^=x<<25;x^=x>>27;state=x;return x*UINT64_C(2685821657736338717);}
static int ri(int n){return rnd()%n;}
static double rf(void){return (rnd()>>11)*0x1.0p-53;}
static int site(int L,int x,int y,int z,int s){return ((((x+L)%L)*L+(y+L)%L)*L+(z+L)%L)*2+s;}
static void run(int L,double g,int shared,int sweeps,int seed,int warm){
 int V=2*L*L*L,M=V;state=seed;int (*adj)[4]=malloc(V*sizeof *adj),*n=calloc(V,sizeof(int)),*loc=malloc(M*sizeof(int)),*old=malloc(M*sizeof(int)),*first=malloc(V*sizeof(int)),*next=malloc(M*sizeof(int)),*partner=malloc(M*sizeof(int));double *a=malloc((M+1)*sizeof(double));
 for(int x=0;x<L;x++)for(int y=0;y<L;y++)for(int z=0;z<L;z++)for(int s=0;s<2;s++){int i=site(L,x,y,z,s),d=s?1:-1;adj[i][0]=site(L,x,y,z,1-s);adj[i][1]=site(L,x+d,y,z,1-s);adj[i][2]=site(L,x,y+d,z,1-s);adj[i][3]=site(L,x,y,z+d,1-s);}
 for(int i=0;i<V;i++)for(int d=0;d<4;d++) assert(adj[adj[i][d]][d]==i);
 for(int k=1;k<=M;k++)a[k]=1.0/((1+g*(k-1))*(shared?k:1));
 for(int m=0;m<M;m++){int i=m;if(warm){if(g==0||m==0||rf()<V/(V+g*m))i=ri(V);else i=loc[ri(m)];}loc[m]=i;n[i]++;}
 double mass=0,mx=0,occ=0,pair=0,stay=0,ar=0;long np=0,ns=0,nobs=0,hops=0;int peak=0;
 for(int t=0;t<sweeps;t++){
  for(int m=0;m<M;m++){int j=ri(M),i=loc[j];if(rf()<a[n[i]]){int k=adj[i][ri(4)];n[i]--;n[k]++;loc[j]=k;if(t>=sweeps/2)hops++;}}
  if(t>=sweeps/2&&t%20==0){int tot=0,max=0,filled=0;for(int i=0;i<V;i++){tot+=n[i];if(n[i]>=4)mass+=n[i];if(n[i]>max)max=n[i];if(n[i])filled++;}assert(tot==M);mx+=max;occ+=filled;if(max>peak)peak=max;nobs++;
    for(int i=0;i<V;i++)first[i]=-1;
    for(int j=0;j<M;j++){int i=loc[j];next[j]=first[i];first[i]=j;old[j]=i;}
    for(int j=0;j<M;j++){int i=loc[j];if(n[i]<2){partner[j]=-1;continue;}int k=ri(n[i]-1),p=first[i];while(p==j||k>0){if(p!=j)k--;p=next[p];}partner[j]=p;assert(p>=0&&p!=j);}
  }
  if(t>=sweeps/2&&t%20==10){for(int j=0;j<M;j++){stay+=(loc[j]==old[j]);ns++;if(partner[j]>=0){pair+=(loc[j]==loc[partner[j]]);np++;}}}
 }
 printf("%d %.3g %d %d %d %.6f %.3f %.6f %.6f %.6f %.6f %d\n",V,g,shared,seed,warm,mass/(M*nobs),mx/nobs,occ/(V*nobs),hops/(double)(M*(sweeps-sweeps/2)),stay/ns,pair/np,peak);
 free(adj);free(n);free(loc);free(old);free(first);free(next);free(partner);free(a);
}
int main(){puts("V gamma shared seed warm mass4 meanmax occupied hop stay10 pair10 peak");for(int L=6;L<=8;L+=2)for(int g=0;g<5;g++){double gs[]={0,.25,1,4,16};for(int s=0;s<3;s++)run(L,gs[g],0,12000,20261216+s,s==2);}for(int L=4;L<=8;L+=2){for(int s=0;s<3;s++)run(L,1,1,12000,20261216+s,0);}return 0;}
~~~

### Lagged pairs

~~~c
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
#include <assert.h>
static uint64_t state;
static uint64_t rnd(void){uint64_t x=state; x^=x>>12;x^=x<<25;x^=x>>27;state=x;return x*UINT64_C(2685821657736338717);}
static int ri(int n){return rnd()%n;}
static double rf(void){return (rnd()>>11)*0x1.0p-53;}
static int site(int L,int x,int y,int z,int s){return ((((x+L)%L)*L+(y+L)%L)*L+(z+L)%L)*2+s;}
static void run(int L,double g,int shared,int sweeps,int seed,int warm){
 int V=2*L*L*L,M=V;state=seed;int (*adj)[4]=malloc(V*sizeof *adj),*n=calloc(V,sizeof(int)),*loc=malloc(M*sizeof(int)),*old=malloc(M*sizeof(int)),*first=malloc(V*sizeof(int)),*next=malloc(M*sizeof(int)),*partner=malloc(M*sizeof(int));double *a=malloc((M+1)*sizeof(double));
 for(int x=0;x<L;x++)for(int y=0;y<L;y++)for(int z=0;z<L;z++)for(int s=0;s<2;s++){int i=site(L,x,y,z,s),d=s?1:-1;adj[i][0]=site(L,x,y,z,1-s);adj[i][1]=site(L,x+d,y,z,1-s);adj[i][2]=site(L,x,y+d,z,1-s);adj[i][3]=site(L,x,y,z+d,1-s);}
 for(int i=0;i<V;i++)for(int d=0;d<4;d++) assert(adj[adj[i][d]][d]==i);
 for(int k=1;k<=M;k++)a[k]=1.0/((1+g*(k-1))*(shared?k:1));
 for(int m=0;m<M;m++){int i=m;if(warm){if(g==0||m==0||rf()<V/(V+g*m))i=ri(V);else i=loc[ri(m)];}loc[m]=i;n[i]++;}
 double mass=0,mx=0,occ=0,pair[3]={0},stay[3]={0};long np[3]={0},ns[3]={0},nobs=0,hops=0;int peak=0;
 for(int t=0;t<sweeps;t++){
  for(int m=0;m<M;m++){int j=ri(M),i=loc[j];if(rf()<a[n[i]]){int k=adj[i][ri(4)];n[i]--;n[k]++;loc[j]=k;if(t>=sweeps/2)hops++;}}
  if(t>=sweeps/2&&t%2000==0){int tot=0,max=0,filled=0;for(int i=0;i<V;i++){tot+=n[i];if(n[i]>=4)mass+=n[i];if(n[i]>max)max=n[i];if(n[i])filled++;}assert(tot==M);mx+=max;occ+=filled;if(max>peak)peak=max;nobs++;
    for(int i=0;i<V;i++)first[i]=-1;
    for(int j=0;j<M;j++){int i=loc[j];next[j]=first[i];first[i]=j;old[j]=i;}
    for(int j=0;j<M;j++){int i=loc[j];if(n[i]<2){partner[j]=-1;continue;}int k=ri(n[i]-1),p=first[i];while(p==j||k>0){if(p!=j)k--;p=next[p];}partner[j]=p;assert(p>=0&&p!=j);}
  }
  if(t>=sweeps/2){int mod=t%2000, h=mod==10?0:mod==100?1:mod==1000?2:-1;if(h>=0){for(int j=0;j<M;j++){stay[h]+=(loc[j]==old[j]);ns[h]++;if(partner[j]>=0){pair[h]+=(loc[j]==loc[partner[j]]);np[h]++;}}}}
 }
 printf("%d %.3g %d",V,g,seed);for(int h=0;h<3;h++)printf(" %.6f %.6f",stay[h]/ns[h],pair[h]/np[h]);puts("");
 free(adj);free(n);free(loc);free(old);free(first);free(next);free(partner);free(a);
}
int main(){puts("V gamma seed stay10 pair10 stay100 pair100 stay1000 pair1000");double gs[]={0,1,4,16};for(int g=0;g<4;g++)for(int s=0;s<3;s++)run(8,gs[g],0,40000,20261216+s,1);return 0;}
~~~

### Raw main output

~~~text
V gamma shared seed warm mass4 meanmax occupied hop stay10 pair10 peak
432 0 0 20261216 0 0.079491 5.070 0.633032 1.000000 0.018603 0.005999 8
432 0 0 20261217 0 0.079252 5.043 0.632384 1.000000 0.018148 0.006034 7
432 0 0 20261218 1 0.079745 5.040 0.631373 1.000000 0.018804 0.006021 8
432 0.25 0 20261216 0 0.146937 6.170 0.590509 0.800474 0.028110 0.012017 11
432 0.25 0 20261217 0 0.150895 6.123 0.589931 0.800221 0.028781 0.011597 10
432 0.25 0 20261218 1 0.148086 6.207 0.589282 0.799791 0.027940 0.011181 11
432 1 0 20261216 0 0.309290 8.960 0.500926 0.500181 0.095293 0.062463 19
432 1 0 20261217 0 0.308719 9.230 0.500772 0.499302 0.096937 0.064440 18
432 1 0 20261218 1 0.309398 9.133 0.502299 0.500375 0.097137 0.064827 26
432 4 0 20261216 0 0.612731 17.013 0.332662 0.199843 0.490494 0.436822 28
432 4 0 20261217 0 0.609730 18.713 0.331775 0.200387 0.493410 0.447222 38
432 4 0 20261218 1 0.611319 16.733 0.332377 0.201021 0.489668 0.439017 31
432 16 0 20261216 0 0.854915 37.040 0.167477 0.058813 0.871150 0.870253 48
432 16 0 20261217 0 0.857269 40.197 0.155926 0.058093 0.878094 0.885016 52
432 16 0 20261218 1 0.855702 54.210 0.153565 0.058499 0.879236 0.885752 65
1024 0 0 20261216 0 0.081315 5.520 0.632096 1.000000 0.018301 0.005903 8
1024 0 0 20261217 0 0.081113 5.503 0.631533 1.000000 0.018350 0.005667 9
1024 0 0 20261218 1 0.079596 5.577 0.632809 1.000000 0.018913 0.006128 9
1024 0.25 0 20261216 0 0.146735 6.820 0.591292 0.800596 0.028154 0.011573 10
1024 0.25 0 20261217 0 0.146576 6.800 0.590498 0.799911 0.027952 0.011687 11
1024 0.25 0 20261218 1 0.147878 6.840 0.590348 0.800722 0.028258 0.011686 9
1024 1 0 20261216 0 0.311719 10.173 0.500758 0.500436 0.096204 0.062875 20
1024 1 0 20261217 0 0.310710 10.160 0.500557 0.500743 0.095029 0.063551 16
1024 1 0 20261218 1 0.309847 10.313 0.501208 0.500894 0.094697 0.062108 17
1024 4 0 20261216 0 0.610065 22.130 0.332419 0.200057 0.492982 0.447439 35
1024 4 0 20261217 0 0.610820 20.863 0.333613 0.200749 0.491771 0.442727 32
1024 4 0 20261218 1 0.612731 24.253 0.329720 0.199753 0.495251 0.450698 37
1024 16 0 20261216 0 0.852298 48.280 0.163158 0.058980 0.871807 0.874171 62
1024 16 0 20261217 0 0.853174 53.147 0.160719 0.059045 0.873734 0.879283 63
1024 16 0 20261218 1 0.849450 54.290 0.165612 0.059833 0.870186 0.873473 67
128 1 1 20261216 0 0.975417 103.473 0.035260 0.022068 0.974349 0.992739 128
128 1 1 20261217 0 0.981406 120.920 0.027422 0.016999 0.980469 0.995655 128
128 1 1 20261218 0 0.977995 97.963 0.034505 0.020786 0.977187 0.994635 127
432 1 1 20261216 0 0.983472 142.887 0.027099 0.015637 0.982608 0.996341 152
432 1 1 20261217 0 0.981690 120.477 0.030926 0.017535 0.980448 0.995346 135
432 1 1 20261218 0 0.982747 109.793 0.029892 0.016353 0.981343 0.995162 120
1024 1 1 20261216 0 0.982432 132.190 0.029193 0.016758 0.981494 0.996013 145
1024 1 1 20261217 0 0.982773 123.927 0.029574 0.016585 0.981667 0.995927 142
1024 1 1 20261218 0 0.980130 121.670 0.033581 0.018909 0.978662 0.994582 148
~~~

### Raw lag output

~~~text
V gamma seed stay10 pair10 stay100 pair100 stay1000 pair1000
1024 0 20261216 0.018848 0.005515 0.001074 0.001072 0.000586 0.001991
1024 0 20261217 0.019043 0.007167 0.001074 0.002026 0.000684 0.002649
1024 0 20261218 0.018750 0.007714 0.000684 0.001080 0.000488 0.000926
1024 1 20261216 0.098340 0.067803 0.001270 0.002361 0.001270 0.003279
1024 1 20261217 0.093262 0.062344 0.002148 0.001572 0.001563 0.002358
1024 1 20261218 0.098047 0.063196 0.001953 0.002979 0.001270 0.002072
1024 4 20261216 0.489063 0.439951 0.061816 0.037187 0.001465 0.005393
1024 4 20261217 0.498535 0.447751 0.064258 0.038102 0.001465 0.004622
1024 4 20261218 0.502539 0.455543 0.070020 0.037962 0.000879 0.005151
1024 16 20261216 0.872656 0.876824 0.564941 0.461064 0.099707 0.045922
1024 16 20261217 0.875977 0.880037 0.587891 0.487337 0.118359 0.060084
1024 16 20261218 0.873340 0.876781 0.578125 0.481394 0.127539 0.061917
~~~

### Exact finite checks (Python)

~~~python
import math
from fractions import Fraction
for V in (432,1024):
 for g in (0,.25,1,4,16):
  if g==0:
   p=[(1-1/V)**V]
   for k in range(V): p.append(p[-1]*(V-k)/(k+1)/(V-1))
  else:
   a=1/g;b=(V-1)*a
   p=[math.exp(sum(math.log1p(-a/(a+b+j)) for j in range(V)))]
   for k in range(V): p.append(p[-1]*(V-k)/(k+1)*(a+k)/(b+V-k-1))
  assert abs(sum(p)-1)<1e-10
  h=sum(k*p[k]/(1+g*(k-1)) for k in range(1,V+1))
  assert abs(h-V/(V+g*(V-1)))<1e-10
  print(V,g,sum(k*p[k] for k in range(4,V+1)),1-p[0],h)
for V in (32,128):
 M=V;f=[math.factorial(k) for k in range(M+1)];z=[1]+[0]*M
 for v in range(V-1):
  z=[sum(z[m-k]*f[k] for k in range(m+1)) for m in range(M+1)]
 total=sum(z[M-k]*f[k] for k in range(M+1))
 numerator=V*sum(z[M-k]*f[k] for k in range(math.ceil(.9*M),M+1))
 print(V,float(Fraction(numerator,total)))
~~~
