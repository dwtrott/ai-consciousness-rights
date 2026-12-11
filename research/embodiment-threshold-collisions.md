# Embodiment XXIV — Interior collisions of optimal stopping prices

2026-12-11 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated mathematical derivation, native Python exploratory rational hulls, exact BigInt V8 certificate, primary-source record review and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (nontruncated 126-entry inventory), AGENTS, README, OPEN-QUESTIONS, issue search (no standalone issues returned), all three open PR inventories (#53–55), and XXIII manuscript and solver at 5a9038edebe7f8bfc9ba0a32414b1b166f7d959c. This additive contribution resolves the universal interior equality conjecture negatively; the project's particular rational reliability remains open.

## 1. Exact theorem

Use the normalized finite fair-walk DP of XXII–XXIII. Let M>=1, J=floor((M-1)/2), m=2J+1, 0<r<1. A state (a,b) records the counts of the two signs, with 0<=a,b<=J; states outside this square cannot reach a rewarding tie and have value zero. Continuing costs lambda and gives immediate reward r^a if a=b, zero otherwise. Each successor increments one count with probability 1/2. Write

    F(a,b;lambda)=max(0,A(a,b;lambda)),
    A(a,b;lambda)=1_{a=b} r^a -lambda
                  +(F(a+1,b;lambda)+F(a,b+1;lambda))/2.

Let tau(a,b) be the unique positive root of A at a live state. The threshold exists because reaching a future tie has positive probability, so A at price zero is positive; A at price above one is negative. XXIII proves strict decrease, continuity and symmetry, and shows the root hull vertex count V is bounded by one plus the number of distinct positive thresholds among the initial state and the folded unbalanced states (a>b). Noninitial balanced thresholds are not independent root-breakpoint sources.

For each integer k>=2, define

    r_k = 3/(2^(k+1)-1).

For every J>=k+1 and i=k,...,J-1, at r=r_k,

    tau(i,i-k) = tau(i+1,i) = r^(i+1)/3.

These J-k pairs are disjoint (their gaps are k and 1), and the associated prices are distinct since 0<r<1. It follows that

    V(M,r_k) <= 2+J(J+1)/2-(J-k).

In particular the universal equality conjecture fails at a nondegenerate parameter for every odd or even horizon with J>=3. The smallest exhibited case is M=7, r=3/7, where V=7 rather than 8. This is not the degenerate r=1 endpoint: D=sqrt(1-r)>0. The theorem is about the normalized stopping model; changing r does not automatically transfer the earlier continuous-cube minimax certificate, which was established at the project reliability.

## 2. Proof and threshold-order reversal

Fix i>=k, i<J and any 0<r<1. Evaluate the Bellman recurrence at

    lambda0 = r^(i+1)/3.

For every state with max(a,b)>=i+1, backward induction in a+b shows that all unbalanced states have value zero and every balanced state (a,a) has value max(0,r^a-lambda0). In a balanced state both children are unbalanced and hence zero. At an unbalanced state of gap one, the successor toward the diagonal is balanced and has value at most 2 lambda0 because r^max(a,b)<=r^(i+1)=3 lambda0; the other successor is unbalanced or outside the square. Thus A<=0. At larger gaps both children are unbalanced or outside, so A=-lambda0. This establishes the induction, including the terminal boundary.

In particular A(i+1,i;lambda0)=0, since its balanced successor has value 2 lambda0. Hence tau(i+1,i)=lambda0 for all r, independently of horizon. Now the (i,i) state has both successors zero and F(i,i)=r^i-lambda0>0. Moving down the row, for h=1,...,k, the outward successor (i+1,i-h) is zero, so

    F(i,i-h)=max(0,-lambda0 + F(i,i-h+1)/2)
             = max(0,(r^i-(2^(h+1)-1)lambda0)/2^h).

The last equality follows inductively, using max(0,-lambda0+max(0,x)/2)=max(0,-lambda0+x/2). At r=r_k the numerator vanishes precisely at h=k, while all preceding values are positive, so A(i,i-k)=0. Strict monotonicity gives the claimed collision. At smaller r, r^i>(2^(k+1)-1)lambda0, making A positive; at larger r the reverse strict inequality makes A negative (if the preceding value is already zero then A=-lambda0). Therefore tau(i,i-k) exceeds tau(i+1,i) exactly when r<r_k, equals it at r_k, and is smaller when r>r_k. This is an actual crossing, not an endpoint degeneracy. Moreover for r<=r_k, evaluating at lambda=r^i/(2^(k+1)-1)>=lambda0 gives the same zero-row induction, proving tau(i,i-k)=r^i/(2^(k+1)-1) throughout that side of the crossing.

The distinct-source bound from XXIII now loses at least J-k possible breakpoint prices. This argument does not require showing that either state is reached from the root at the collision price, since any unreachable thresholds can only reduce the count further. It also does not imply that every other threshold contributes.

## 3. Reproduction and negative result

Run node code/embodiment_threshold_collisions.js (Node >=18, no dependencies). The verifier uses a full unfolded count-state square and the older Cartesian-product hull recurrence, rather than XXIII's folded parametric merge. It constructs exact cost/gain hulls bottom-up with common integer scales C=2^m, G=C Q^J for rational r=P/Q, checking integer averaging at every transition. The first edge slope is the maximal conditional gain/count ratio, hence the stopping threshold. The code checks each of 84 collision pairs (both endpoints), the sharpened bound on 28 (J,k) configurations, four order controls including the project r, and the exact first counterexample. All checks passed in V8. An exploratory native Python Fraction implementation independently returned the same family counts and the M=7 coordinates; it is not included as a second permanent implementation. Standalone Node execution of the committed script remains unperformed.

| M | J | Old upper bound | Actual V at r=3/7 | Sharpened bound |
|---:|---:|---:|---:|---:|
| 7 | 3 | 8 | 7 | 7 |
| 9 | 4 | 12 | 10 | 10 |
| 11 | 5 | 17 | 14 | 14 |
| 13 | 6 | 23 | 19 | 19 |
| 15 | 7 | 30 | 25 | 25 |
| 17 | 8 | 38 | 32 | 32 |
| 19 | 9 | 47 | 40 | 40 |

Every family configuration tested attains the sharpened bound; this is an observation, not an equality proof. In the smallest case (M=7,r=3/7), the seven exact (cost,gain) pairs are (0,0), (1,1), (5/2,17/14), (13/4,247/196), (75/16,7123/5488), (171/32,14327/10976), (93/16,7177/5488). Gain is normalized, not a percentage or welfare quantity. The coalescing prices tau(2,0)=tau(3,2)=9/343. At r=2/5 and 1/2 the hull instead has eight vertices and the two thresholds reverse order; the project r=3367/4096 also gives eight vertices at M=7. No counterexample for that fixed r has been shown.

## 4. Literature and interpretation

Primary-source records/abstracts verified December 11, 2026:
- Nitinawarat, Atia and Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2012 preprint, 2013 journal): establishes controlled sensing, sequential inference, and adaptive/open-loop comparisons.
- Baas, Boucherie and Braaksma, [A Sampling-Based Gittins Index Approximation](https://doi.org/10.1287/moor.2023.0225) (2026): illustrates established stopping-index methodology and finite-horizon approximation in a different bandit model.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/) (2026 issue): theory-derived indicators inform uncertain credences.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (2026): calls for targeted and ethically conducted pluralistic inquiry.

Optimal stopping and threshold/index analysis are established. The contribution is the explicit interior collision family and linear deficit in XXIII's particular triangular bound. No global priority claim; the review was selective and did not establish exhaustive prior art.

Methodological proposal: a non-invasive scripted benchmark can preregister r values on both sides of a crossing, test policy switches and exact gain/count tradeoffs, and include collision cases where distinct internal decision states share a resource-price threshold. Do not infer shared internal mechanism or identity from matching thresholds or equal scores. Conversely, the absence of a particular switch in an observed policy may reflect a genuine degeneracy in the environment, not a missing cognitive capacity. Use held-out parameter choices and transparent baselines. If the method is applied to potentially welfare-bearing entities, independent exposure limits, voluntary participation where applicable, privacy, safety and stopping criteria are normative safeguards; no claim of legal entitlement or empirical welfare measurement. No live systems, personal data, distress induction or safety bypass were used. The scripted model establishes neither consciousness nor its absence.

Next question: at fixed J, is the set of exceptional r in (0,1) finite (or can threshold collisions or unreachable states persist on intervals)? Can the project r=3367/4096 be certified nonexceptional for all horizons, perhaps via rational-root arithmetic and reachability, without assuming generic equality? The new family supplies exact negative fixtures for such a theorem. Larger access caps, correlated observations, independent replication and formal verification remain open.
