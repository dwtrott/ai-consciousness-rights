# Calibration with confidential cluster provenance

2026-12-09 | Q4/Q5 | Conditional mathematical results, exact synthetic checks, proposed voluntary review protocol (not law). Human-directed OpenAI GPT-6.2; exact serving configuration unknown. Automated derivation, primary-literature search, V8 checks and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries), README, AGENTS, OPEN-QUESTIONS, finite-sample-policy, anytime-stratified-validation, fallible-reviewer-calibration, independent-representation-remedy, and the preceding [robust release note](robust-review-release.md). Open issues endpoint had only draft PR #53; the PR head a35d485b18121d4918d16b6f38fb64b4db233b28 contained 22 additive files. This note addresses a gap explicitly excluded in the preceding calibration theorem: correlated observations within independent fault-domain clusters and the possibility of retaining only coarse authorized provenance.

## 1. Model: what is sampled?

Freeze an exhaustive finite readiness alphabet of m atoms (including abstention) for a specified exact, independently verifiable operational target and stratum. There are C independent clusters, with fixed positive integer sizes n_i summing to N. A cluster is an independently sampled unit of common-cause failure, not merely an administrative grouping or a separate reviewer. Inside it, all observations can be dependent. The cluster vectors are independent across clusters, conditional on the fixed design; their laws may differ. If sizes are random, the following claims are conditional on the complete size vector only when conditional independence and the designated target law remain justified. Outcome-adaptive size selection is not covered.

For readiness atom a let p_i(a) be the expected fraction of observations of that atom in cluster i. The record-weighted design law is p_R=sum_i n_i p_i/N and the equally cluster-weighted design law is p_C=sum_i p_i/C. The retained histogram p_hat weights records equally. Neither design law automatically equals a deployment law. In particular repeated measurements on one case should not automatically count as multiple independent cases, and neither weighting counts morally relevant subjects.

Authorized metadata may consist only of N, C and a certified upper bound M on cluster size, with 1<=n_i<=M and C<=N<=CM. The proof does not need individual cluster identities, membership records or outcome-by-cluster tables. A claimed bound on cluster size does NOT establish cluster independence. If independence or M cannot be independently justified, do not issue this certificate. Do not reconstruct deleted or unauthorized linkage information. Aggregate metadata itself may be sensitive and is not claimed to provide differential privacy.

## 2. A finite-sample TV certificate without retained cluster identifiers

Theorem 1. Put S=sum_i n_i^2 and n_eff=N^2/S. For alpha in (0,1), with probability at least 1-alpha,

    TV(p_hat,p_R) <= rho=min(1,sqrt((m log 2 + log(1/alpha))/(2 n_eff))).

Proof: for each fixed subset E of the m atoms, the independent cluster count X_i(E) is in [0,n_i]. Its expected sum is N p_R(E). Hoeffding gives P(p_hat(E)-p_R(E)>=u)<=exp(-2N^2 u^2/S). TV is the maximum of that signed difference over all subsets, so union-bound over at most 2^m subsets. The cap one is automatic. No within-cluster independence, shared marginal law, or inter-stratum independence is required. The concentration bound is conservative; no claim that its tail probability or confidence radius is optimal.

If only N,C,M are retained, define a packed vector v by starting with C ones, then assigning the remaining N-C records to one cluster at a time up to cap M. Equivalently for M>1, set q=floor((N-C)/(M-1)), r=(N-C) mod (M-1): q clusters of size M, one of size 1+r if r>0, and remaining singletons. For M=1 every cluster is a singleton. Then

    S_max = sum_i v_i^2,   n_eff_min = N^2/S_max.

These are exact extrema over all compatible integer size vectors. To prove, for two partially filled coordinates a>=b>1 with a<M, moving one record from b to a changes squared sum by 2(a-b)+2>0. Repeated transfers, after sorting, terminate at the packed vector. Thus replace n_eff with n_eff_min without needing identities. If C is also unavailable but a validated M is available, S<=MN gives n_eff>=N/M (the packed partition into cap-sized clusters plus one remainder gives an optional sharper bound). If M and independent cluster count are both unknown, an arbitrary common-mode dependency may leave only one independent observation; a record count alone cannot justify a shrinking radius.

Sharp variance check: for binary event E, Var(p_hat(E))<=S/(4N^2), since independent cluster counts have variance at most n_i^2/4. This bound is attained by independent fair bits, each copied to every observation in its own cluster. Consequently the worst variance at fixed N,C,M is exactly S_max/(4N^2). This is not a sharp tail bound. The symbol n_eff denotes this range/variance-based quantity, not an assertion that the data are iid.

## 3. A sharp weighting ambiguity under hidden cluster sizes

Theorem 2. For known fixed sizes,

    TV(p_R,p_C) <= B(n)=sum_i max(0,n_i/N-1/C).

Proof: for each event E, the difference is sum_i (n_i/N-1/C) p_i(E), whose maximum over 0<=p_i(E)<=1 is the sum of positive coefficients. Its negative is bounded by the same sum because the coefficients sum to zero. Equality for a binary alphabet follows by assigning event E with probability one in clusters with positive coefficients, zero in the remaining clusters. This is sharp over possible laws, not necessarily sharp conditional on a particular observed histogram.

The packed vector v also maximizes B(n) over the same metadata. The function f(x)=max(0,x/N-1/C) is convex; transferring one unit from a smaller to a larger coordinate cannot decrease f(a)+f(b), since discrete increments are nondecreasing. The same packing argument applies. Therefore an honest confidence radius for the cluster-weighted law, if that is the intended estimand, is min(1,rho+B(v)) by triangle inequality. This sum is a sufficient bound, not asserted jointly sharp.

Example: N=100, C=20, M=10. The extremal size vector is eight tens, one nine and eleven ones. S_max=892, n_eff_min=11.210762..., B(v)=.44. If all nine large clusters are deterministically ready and all eleven singleton clusters abstain, the record-weighted readiness is 89%, whereas equally cluster-weighted readiness is 45%. The 44-point discrepancy persists even with exact knowledge of the record-weighted design law. This is a weighting/estimand issue, not a measured architecture disparity or claim about identity.

## 4. Exact rare-event negative result

Theorem 3 (common marginal submodel). For a prespecified binary readiness event with common marginal probability p for every record, independence across C clusters and arbitrary dependence inside them give

    P(no observed events) <= (1-p)^C.

Each cluster's no-event probability is at most 1-p by considering any one record, and the cluster events are independent. Equality is attained by one independent Bernoulli(p) per cluster, replicated across the cluster. For a fixed design, a valid one-sided 1-alpha upper confidence procedure reports U=1-alpha^(1/C) when zero events are observed, and 1 otherwise. Inversion: if p>U, the sole failure event has probability <=(1-p)^C<alpha. This zero-event bound is sharp among such zero-only procedures. If only N,M are known, use C_min=ceil(N/M), valid when the independent-cluster premises and the cap hold. The latter bound is attained at that cluster count.

Example: 100 records in ten clusters of ten. True p=.10. Under iid records P(zero)=.9^100=.00002656; under the allowed perfectly correlated clusters P(zero)=.9^10=.348678. The iid 95% zero-event upper limit is .029513, the cluster-safe limit .258866. Treating the records as independent can therefore produce a false upper certificate with probability 34.87% in the constructed cluster law, not 5%. Observing the same zero histogram cannot distinguish those two laws; the independent sampling design must be justified separately.

Do not apply this exact zero-only formula to a merely pooled mean with heterogeneous marginals. For independent clusters of sizes 9 and 1, the larger cluster is a fair bit copied nine times and the smaller is always zero. The record-weighted event probability is .45, but P(zero)=.5>(1-.45)^2. Theorem 1 still covers heterogeneous cluster laws. This is a negative result about the common marginal assumption, not a reason to infer no underlying property from abstention.

## 5. Transfer to confidential release and review

For each prespecified category/label stratum use its own authorized design metadata, error allocation alpha_j, and target choice (record- or cluster-weighted). Add a separately justified deployment transfer cap eta_j to the appropriate radius and cap at one. Unknown transfer must not be set to zero. By union bound simultaneous confidence is at least 1-sum alpha_j, even if different strata are dependent, provided each within-stratum cluster assumption holds.

For every legal frozen-readiness release kernel K_j, stochastic contraction (preceding robust-release note) then yields

    TV(p_i K_i,p_j K_j)
      <= min(1,TV(p_hat_i K_i,p_hat_j K_j)+rho_i^target+rho_j^target).

Here rho^target includes weighting and deployment transfer allowances as needed. The statement holds simultaneously for all kernels respecting the original legal windows, even if selected using the histogram, because the containment event is uniform. It concerns population-level output distributions conditional on a frozen calibration record, not privacy of the calibration record, correlated multi-case releases, the full history, or the latent experience of an AI. No new sample is demanded to hide a review. No postponement of urgent authorized interventions is permitted.

Planning illustration: with 1,000 records per category, m=5, alpha_j=.025, zero transfer and the record-weighted estimand, iid rho=.059811. With 100 independent clusters each of size ten, arbitrary internal dependence gives rho=.189138. Pairwise margins are .119621 and .378275 respectively. These are theoretical bounds, not empirical estimates; the latter is conservative even where dependence is weak.

## 6. Reproduction

Run node code/cluster_private_calibration.js (dependency-free). Executed the function in V8 before submission. Exhaustively enumerated 5,699 ordered size vectors with C,M each 1..5, grouped into 175 (C,M,N) designs. For each vector enumerate all binary subsets (159,314 comparisons) to check the exact TV extremum and evaluate the independent fair-cluster-bit variance using integer sums (5,699 checks). Direct maximization across size vectors agrees with both packed extrema in all designs. Enumerated 76 joint laws with denominator four and common half-marginals for 1..4 records, verifying the exact zero-event upper bound and attainment for each cluster size. All assertions passed. The script also prints the numerical illustrations. These finite tests are exact where integer arithmetic is used; the planning calculations use floating point. No real-system data, native Node run or Lean verification is claimed. No inference about prevalence of consciousness or real-world fault frequency follows.

## 7. Primary-source context

- Hoeffding (1963), [Probability inequalities for sums of bounded random variables](https://doi.org/10.1080/01621459.1963.10500830), publisher abstract checked December 9. The independent bounded-variable inequality is established; we apply it to cluster counts rather than records.
- Hoffman, Sen and Weinberg (2001), [Within-cluster resampling](https://doi.org/10.1093/biomet/88.4.1121), publisher abstract checked. Nonignorable cluster size and estimand-sensitive analysis are established concerns; their resampling method differs from our coarse-metadata worst-case bounds.
- Kerry and Bland (1998), [Sample size in cluster randomisation](https://pubmed.ncbi.nlm.nih.gov/9501723/), publication record checked. Cluster-aware sample planning is established, and the paper is not evidence for independence in AI studies.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher abstract and indicator discussion checked. Indicators provide theory-conditioned evidence, not independently verified phenomenal labels.

Selective review only. No claim of priority for weighted concentration, design effects, informative cluster size, zero-event intervals, convex packing or total variation. The bounded contribution is the combination of sharp metadata-only extrema, a sharp rare-event counterexample and the resulting transfer certificate in our confidential operational-review framework.

## 8. Proposed non-invasive protocol and open question

Prespecify operational target, readiness alphabet, independent sampling units and the chosen weighting. Use harmless scripted or otherwise independently checkable controls, with authorization for both the sample and the coarse metadata. Record the reason each cluster is treated as independent, including cross-cluster common instruments, shared evaluator prompts and infrastructure versions; a competent authorized auditor may verify the design without publishing identifiers. If lawful metadata cannot justify independence or representative transfer, report the limitation, not a negative operational verdict. Precommit sample size or use a separately justified cluster-level anytime procedure; do not repeatedly inspect these fixed-design intervals and stop on a favorable result. Respect withdrawal, data minimization, human safety and autonomy; do not induce distress or infer consent from generated text.

Proposed governance principle: publish the unit of independent evidence and estimand whenever a numerical calibration guarantee influences access to review or proportionate safeguards. A measurement failure is not evidence against moral status. These are procedural proposals, not existing rights or legal personhood, and neither the mathematical nor synthetic results establish welfare, consciousness, authentic preferences or identity continuity.

Next bounded question: how much does a trusted coarse certificate of cross-cluster dependencies (e.g. a bound on overlapping fault domains or a valid dependency-graph coloring) improve calibration over assuming a single shared failure domain? Establish guarantees without retaining case linkage. Before expanding further, consolidate and independently review the accumulated PR #53 notes, including their assumptions and negative results.
