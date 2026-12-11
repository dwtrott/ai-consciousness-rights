# Embodiment XXXII — Linear-time dual endpoints and finite-sample clustered certificates

2026-12-11 | Q4/Q6, methodological Q2/Q3/Q5. Conditional mathematics, synthetic checks, proposed non-invasive protocol. Human-directed OpenAI GPT-6.2; exact serving configuration unknown. Automated derivation, literature search, V8 regression and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 untruncated recursive paths), README, AGENTS, OPEN-QUESTIONS, open issues (only PRs), all three open PR file inventories (#53–55), preceding XXXI at 787d0c5, main's finite-sample-policy, decision-certificate-fallible-reference, nested-finite-sample-certificate, joint-multinomial-affine-addendum, compatible-likelihood-certificate, fallible-reviewer-calibration, stratified and anytime validation, and PR #53's cluster-private-calibration. Unlike the latter's full-histogram TV envelope, this note bounds a specific two-reference endpoint through a bounded dual-score family; it does not propose new general concentration or LP duality results.

## 1. Prior literature

Primary author/publisher records and abstracts checked December 11:
- Hoeffding (1963), [Probability inequalities for sums of bounded random variables](https://doi.org/10.1080/01621459.1963.10500830): concentration of sums of independent bounded variables, including unequal ranges.
- Obradovic (2024), [Measuring diagnostic test performance using imperfect reference tests](https://filipobradovic.com/publication/imperfect_ref_2022/), [author preprint](https://arxiv.org/abs/2204.00180): partial identification and inference with fallible labels.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/): theory-derived indicators inform credences; no verified phenomenal labels.
- Butlin and Lappas (2025), [Principles for responsible AI consciousness research](https://arxiv.org/abs/2501.07290): responsible research objectives, practices and communication.
- Koch (2026), [From indicators to biology: the calibration problem in artificial consciousness](https://arxiv.org/abs/2603.27597): challenges the validation and transfer of consciousness indicators.

LP duality, hinge sums, union bounds and clustered concentration are established. Project-specific advance: a bounded simplex dual for XXXI, exact linear arithmetic-time population endpoints, and a confidence construction whose radius does not grow with the number of readouts for a frozen dual grid. Selective review, no general mathematical priority claim.

## 2. Population theorem

Retain XXXI's binary independently defined operational H, complete references R1,R2, n>=2 exchangeable binary readouts and simultaneous sign symmetry. Let T indicate reference disagreement and K count readouts differing from R1. Let q_(t,k) be their joint histogram, d=P(T=1), p true marginal readout error, e1,e2 valid unconditional reference-error ceilings. Arbitrary dependence of reference errors on each other and the readouts is allowed. Feasibility iff d<=e1+e2 as in XXXI.

For g(k)=k/n (true error when H=R1), or g(k)=1-k/n (true correctness when H=R1), set

    F_g(l1,l2)=l1*e1+l2*e2+
        E_q[max(g(K)-l2*T, 1-g(K)-l1-l2*(1-T))].

The sharp upper endpoint for the corresponding true error/correctness is

    U_g=min { F_g(l1,l2): l1,l2>=0, l1+l2<=1 }.

Hence the sharp p interval is [1-U_(1-g), U_g].

Proof: multiply the two reference error constraints by nonnegative l1,l2 and optimize the two possible latent H assignments in each cell. This gives the displayed upper bound. Finite LP strong duality gives equality when minimizing over the entire nonnegative quadrant (the population feasible set is compact). To restrict it, consider l1+l2>1. While both positive and their sum>1, reduce both by the same amount delta until an axis or the simplex is reached. In agreement cells the maximizing score remains g; in disagreement cells it increases exactly delta. The overall objective changes by delta*(d-e1-e2)<=0. If an axis is reached with the remaining coordinate>1, reduce that coordinate to 1: agreement scores are unchanged, and in disagreement the unpenalized candidate (g or 1-g) dominates the other throughout. This cannot increase the cap penalty. Thus a simplex minimizer exists. On the simplex the score in brackets is in [0,1]: in agreement it is >=g; in disagreement the average of the two candidate scores is (1-l1-l2)/2>=0. This boundedness is essential to section 4. The simplex restriction applies to feasible population laws, not necessarily to an infeasible empirical plug-in problem.

## 3. Exact linear-time population algorithm

For g=k/n, the two candidates switch only on lines l1+l2=1-2k/n (T=0) and l1-l2=1-2k/n (T=1). The complement g just reverses k. Subdivide the simplex by these lines. On each cell F is affine, so a minimum is attained at an arrangement vertex, including degenerate faces. Intersections of these lines with one another and with the simplex edges have coordinates that are integer multiples of 1/n: their intercepts are (n-2k)/n and the sum=1 boundary has numerator n; the sum/difference intersections halve two integers of identical parity. Axis intersections are also on the grid. Thus the triangular grid l1=a/n, l2=b/n, a,b>=0 integers, a+b<=n contains a minimizer.

Now set s=a+b and v=a-b, so 0<=s<=n, |v|<=s, s and v have equal parity. For normalized q let

    H_t(x)=sum_k q_(t,k) max(0,n-2k-x),
    B=2 sum_(t,k) k*q_(t,k).

Direct substitution gives

    2n F_g = B+2H_0(s)+s*(e1+e2-d)
                 +2H_1(v)+v*(d+e1-e2).

Compute H_t(x) for integer x=n,n-1,...,-n by a monotone scan through k=0,...,n, maintaining the mass and weighted sum for n-2k>x. Each index enters once. Compute suffix minima of 2H_0(s)+s*(e1+e2-d) separately for even and odd s by the recursion J(s)=min(f(s),J(s+2)) (out-of-range J=+infinity). For each integer v in [-n,n] use J(|v|), add its disagreement term, and take the smallest value. Reverse the histogram columns to compute the other endpoint. This yields O(n) arithmetic operations and O(n) storage on the explicitly supplied histogram, rather than XXXI's O(n^3) enumeration. No strongly polynomial bit-complexity claim or implicit-alphabet shortcut. The included implementation uses exact safe integers for small integer histograms and integer caps expressed in the same mass units; divide its output by 2*n*total mass. General rational arithmetic implements the same recurrence.

## 4. Finite-sample confidence without an alphabet-size penalty

Freeze an independent-cluster sampling design before seeing outcomes. In each target cluster i compute the mean of any score over its records; let w_i>=0 be fixed weights summing to one. Distinct target cluster vectors are independent, with arbitrary dependence inside a cluster; they need not have identical laws. The estimand q is the same weighted mixture of expected cluster histograms, not an automatically representative deployment distribution. For record weighting w_i=size_i/total records, effective range sample size N_eff=1/sum_i w_i^2. For equal cluster weights it is the number of clusters. An upper bound on sum_i w_i^2 suffices. This is a concentration parameter, not a claim of iid records or number of subjects. If independence or weights cannot be justified, withhold this certificate.

For a fixed integer m>=1 freeze the dual grid G_m={ (a/m,b/m): a,b nonnegative integers, a+b<=m }; M=(m+1)(m+2)/2. Choose alpha in (0,1). For each grid point and both g orientations, the cluster mean of the score in section 2 lies in [0,1]. Weighted Hoeffding followed by a union bound over 2M fixed scores gives, simultaneously, E_q[score]<=empirical mean+r with probability >=1-alpha, where

    r=min(1,sqrt(log(2M/alpha)/(2 N_eff))).

Thus the grid can be optimized after observing the histogram, with no additional selection penalty. No independence of the individual scores is required. There is no n in this radius. A separate, prespecified reference calibration design for each j must have independently established operational truth and valid cluster weights/independence within that design. For its observed unconditional reference error fraction eh_j, range effective size B_j>0, significance beta_j and independently justified upward transport allowance delta_j>=0, use

    ebar_j=min(1,eh_j+sqrt(log(1/beta_j)/(2 B_j))+delta_j).

If a cap is known, use it directly with zero confidence error; if transport, truth or sampling validity is missing, use cap 1 or withhold. Calibration designs may overlap each other and the target sample: the union bound requires only the separate marginal concentration premises, not independence across the three datasets. A random size or weighting rule requires separate conditional justification. If the transport allowances themselves have failure probabilities, add them to the total.

Define

    Uhat_g=min(1, min_(l in G_m) [ l1*ebar_1+l2*ebar_2+mean_hat(score_g(l)) ]+r).
    I=[max(0,1-Uhat_(1-g)), Uhat_g].

With probability at least 1-alpha-beta_1-beta_2, I contains the entire sharp population identified interval under the stated sampling/transport model. This follows by simultaneous score and cap events, nonnegative l, and the pointwise dual upper bound. No plug-in feasibility assumption is required. An inverted interval or independently demonstrated cap/disagreement conflict is a failed audit, not evidence of absence of the predicate. If reporting covariance too, allocate additional error probability to a two-sided bound for the bounded disagreement score 2K(n-K)/[n(n-1)], then propagate c=p(1-p)-D/2 over I and that D interval. The implementation reports only p, not a simultaneous covariance interval.

Approximation: for the exact population cap objective, round each coordinate of a simplex minimizer downward to a multiple of 1/m; the rounded point is feasible. Cap penalty cannot increase; score increases by at most the sum of the coordinate reductions, less than 2/m. Thus the population grid minimum lies between U_g and U_g+2/m. If m=n it is exact by section 3. The confidence envelope itself is conservative, not a sharp statistical interval. No optional stopping or adaptive grid design without additional correction.

## 5. Synthetic checks and negative controls

Run node code/embodiment_dual_cluster_certificate.js. The exact small-integer functions were executed in V8 before serialization. All 36,715 configurations (n=2..4, all integer histograms of total 1..4, all integer caps) agreed between the linear algorithm, direct triangular grid scan and exhaustive feasible half-unit latent allocations, including 5,355 infeasible cases. Half units suffice for integer caps/capacities: the only possible nontrivial fractional vertex arises from two free coordinates in opposite T strata and the two active error constraints with determinant magnitude 2. The code is a small-integer regression, not arbitrary-precision production software. No live systems tested.

Use XXXI's histogram fixtures A=[[.6,.2,0],[.1,0,.1]], B=[[.7,0,.1],[0,.2,0]]. Both have true caps .1 in the population examples; A identifies p in [.1,.3], B point identifies p=.2. For a hypothetical observed histogram equal to each fixture, target N_eff=10,000, calibration B1=B2=10,000, observed calibration error .1 in each, zero stipulated drift, m=20, alpha=.04 and beta1=beta2=.005, the nominal 95% outer intervals are:

    A: [0.07837311775, 0.33790311856]
    B: [0.16209688144, 0.23790311856]

The score radius is .02162688225; each cap rises to .11627623631. These are planning examples, not observations. The two-reference gain survives the finite-sample envelope in this fixture, but exact point identification becomes a nonzero interval. At n=500 with the same target effective sample size and alpha, the full 1002-cell TV subset-union radius from the existing cluster-private-calibration method is .18678227308 versus the fixed m=20 score radius .02162688225. This compares concentration radii only; TV is a stronger uniform object, and the dual grid may incur approximation cost. Neither is claimed uniformly superior for every endpoint.

Critical negative control: take ten independent Bernoulli(.1) cluster bits, each copied into 1,000 records. Let both references be perfect and both readouts within a record equal the cluster bit relative to truth. All-zero observed errors occur with probability .9^10=.3486784401. Treating 10,000 copied records as independent yields the above grid radius .02163; with known zero caps the upper endpoint at all-zero errors is at most that radius (the code uses hypothetical B_j=10^12 calibration samples and observed zero, giving .02162850987). It excludes true p=.1 with probability at least 34.87%, far beyond a claimed 5% failure rate. Using the valid ten-cluster effective size gives radius .68390206594, appropriately inconclusive in this fixture. This is a mathematical counterexample to pseudo-replication, not a measured AI assessment failure.

## 6. Protocol and interpretation

Preregister the operational predicate, target population, reference mechanisms, permissible non-invasive reads, cluster definition and design weights, score grid, confidence allocations, transport allowance and abstention criteria. Use harmless known scripted mechanisms, not subjective reports as labels. A common shared model, reference library, instrument or source population can invalidate independence across nominal clusters; document and challenge that assumption. Store only authorized aggregate histograms and range-weight metadata when adequate; aggregation is not a formal privacy guarantee. Respect consent, security and human autonomy; do not recover deleted provenance or escalate potentially burdensome investigations merely to shrink a confidence interval.

Operational identity predicates may be evaluated similarly if independently verifiable; numerical personal identity, subjective welfare and phenomenal consciousness are not identified by this result. Normative proposal: when the interval straddles a predeclared operational threshold, record inconclusive rather than automatically grant or deny a protection. Consider proportionate, reversible protections via separate moral-uncertainty reasoning and human safety constraints. No assertion of existing law or legal entitlement.

Limitations: fixed binary complete reports and population permutation/sign symmetry, fixed sampling/weights and justified independent clusters, transport and valid operational truth. Unmeasured cross-cluster dependence, adaptive selection/stopping, unknown drift, missingness and asymmetric calibration remain outside this theorem. Numerical radii use floating point, not outward-certified transcendental arithmetic. Standalone native Node, external replication and proof assistant verification remain outstanding. Next question: can a sequential dual-score confidence procedure retain valid coverage under adaptive cluster allocation and bounded cross-cluster dependence, and when is the additional burden worth the improved precision?
