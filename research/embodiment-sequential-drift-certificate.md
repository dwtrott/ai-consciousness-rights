# Embodiment XXXIII — Anytime-valid dual certificates under adaptive sampling and bounded conditional drift

2026-12-11 | Q4/Q6, implications for Q2/Q3/Q5. Conditional mathematical results, synthetic tests, proposed protocol. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, primary-source abstract search, V8 checks and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, untruncated), README, AGENTS, OPEN-QUESTIONS, open issue search (no standalone open issues), all three open PR inventories (#53–55), main's anytime-stratified-validation, stratified-endpoint-validation and adaptive-audit-misspecification, #53's cluster-private-calibration, and XXXI–XXXII at bd12ecb. This extends the preceding fixed-design dual endpoint certificate rather than duplicating the existing class-direction e-process (which assumes a history-conditional null).

## 1. Literature and contribution

Primary author/publisher abstracts checked December 11:
- Howard, Ramdas, McAuliffe and Sekhon (2021), [Time-uniform, nonparametric, nonasymptotic confidence sequences](https://arxiv.org/abs/1810.08240), DOI 10.1214/20-AOS1991: martingale concentration and time-uniform confidence sequences.
- Wang and Ramdas (2023), [Huber-robust confidence sequences](https://proceedings.mlr.press/v206/wang23p.html): confidence sequences robust to distributional contamination; their Huber model differs from the cumulative conditional drift assumption here.
- Butlin et al. (2023), [Consciousness in artificial intelligence: insights from the science of consciousness](https://arxiv.org/abs/2308.08708): theory-linked computational indicators, not verified phenomenal labels.
- Butlin and Lappas (2025), [Principles for responsible AI consciousness research](https://arxiv.org/abs/2501.07290): responsible research, deployment and communication.

Martingale Hoeffding bounds, predictable skipping, geometric stitching, poststratification, and partial identification are established techniques. The bounded project-specific contribution is a sequential extension of the two-reference dual certificate with cumulative conditional drift, adaptive allocation and an explicit irreducible-width control. Selective abstract-level review, not a systematic literature search or general priority claim.

## 2. Fixed target versus adaptive collection

Retain XXXI–XXXII's binary operational truth H, two complete fallible binary references, n exchangeable binary readouts, and simultaneous sign symmetry in the target law. Let T indicate reference disagreement and K count readouts differing from reference 1. Freeze S target strata, each with target histogram q_s(t,k) and known design weights pi_s>=0 summing to one. The target histogram is q=sum_s pi_s q_s, not the empirical mixture produced by the allocation algorithm. No claim that these weights count morally relevant subjects. Global reference error caps e1,e2 refer to this same target population.

For g(k)=k/n or 1-k/n, define the bounded dual score

    h_g(l;t,k)=max(g(k)-l2*t, 1-g(k)-l1-l2*(1-t))
    Lambda={l1,l2>=0, l1+l2<=1}.

By XXXII, 0<=h<=1 and the sharp upper endpoint U_g of the target true error or correctness is the minimum over Lambda of l1*e1+l2*e2+sum_s pi_s E_qs h. The population feasible set must be nonempty. Using a fixed grid G_m in Lambda is a valid upper bound with at most 2/m population objective error when exact caps and means are known. m=n attains the exact population optimum. The sharp error interval is [1-U_(1-g),U_g].

At each global time choose one authorized stream (target stratum or one of two reference calibration streams), or stop, predictably using past information. A target observation is a cluster-average score vector, each coordinate in [0,1], with arbitrary within-cluster dependence; it need not be independent of past clusters. Its conditional mean is relative to the full preceding filtration, including choice of stream, previous outcomes and revealed shared causes. For each target stratum s, grid score h and local count k, assume a justified nonnegative cumulative deficit bound B_s(k), simultaneously along every realized prefix:

    sum_(i=1)^k (mu_s(h)-E[X_(s,i)(h)|past]) <= B_s(k),
    mu_s(h)=E_qs h.

One may use B_s(k)=k*delta_s when each conditional histogram is within TV delta_s of q_s; deterministic or auditable predictable envelopes are allowed if the pathwise inequality holds. This is a substantive conditional transport assumption, not implied by marginal representativeness, small pairwise correlation, or separation of administrative clusters. If bounds hold only on an event, include its failure probability separately. Conditional dependence is otherwise unrestricted. Cluster weights inside each score must be set by an authorized design whose resulting conditional mean satisfies this premise. Calibration streams use analogous binary error scores against independently established operational truth and bounds B^cal_j(k) for the target error rate e_j^true (which itself is a valid cap). Known caps may be used instead. No independence between streams is required.

## 3. Simultaneous sequential upper bounds

For local sample count k>=1 let j=floor(log2 k). For a per-score significance a in (0,1) define

    L_j=log((j+1)*(j+2)/a),
    lambda_j=sqrt(8*L_j/2^j),
    r(k,a)=L_j/(lambda_j*k)+lambda_j/8.

The anytime upper confidence bound for a fixed target mean mu is

    V(k)=min(1, mean(X_1,...,X_k)+B(k)/k+r(k,a)).

At k=0 define V=1. Optionally take the running minimum for fixed targets and valid prefix drift bounds. The bound holds at every global time with probability at least 1-a.

Proof: fix a stream, a score, and positive lambda. In global time let N count observations of that stream and D sum the conditional mean minus observed score for those observations. The process exp(lambda*D-lambda^2*N/8) is a nonnegative supermartingale starting at one by the conditional Hoeffding lemma; on skipped steps it is unchanged, by predictable selection. This applies without independence and even if the stream is never sampled again. Ville's inequality bounds the probability of crossing exp(L_j) by exp(-L_j). On the epoch 2^j<=N<2^(j+1), failure of the bound implies D>N*r(N,a), hence crossing for lambda=lambda_j. Union over j>=0 costs sum_j a/[(j+1)(j+2)]=a. The drift inequality transfers the conditional mean bound to mu. Clipping at 1 preserves coverage. The radius is O(sqrt((log log k+log(1/a))/k)), and does not include the number of evaluators for a fixed grid. Neither the boundary nor the allocation rule is claimed optimal.

Set M=(m+1)(m+2)/2 and allocate a=alpha/(2MS) to every stratum, grid point and orientation; beta_j to calibration stream j. Write V_s,g(l) for the current score upper bound and ebar_j for the current calibration upper bound (or known cap). Define

    Uhat_g=min(1, min_(l in G_m) [l1*ebar1+l2*ebar2+sum_s pi_s V_s,g(l)]),
    I=[1-Uhat_(1-g), Uhat_g].

Then at every global time simultaneously I contains the entire target sharp identified interval with probability >=1-alpha-beta1-beta2 (minus any drift-premise failure allowances). Union-bound over the finite score family and calibration streams, then apply the population dual pointwise. Neither adaptive allocation, repeated monitoring, post-data grid-point choice nor stopping at a budget/interval threshold incurs another penalty. The score family, target weights, grid resolution and error allocations are fixed in advance. Choosing a new family after viewing results is not covered. An inverted interval or independently established infeasibility is a failed audit; do not force a substantive conclusion. This is an outer confidence procedure, not a sharp finite-sample confidence set. Separate validation is needed for covariance or other endpoints.

## 4. Two negative controls

Selection bias: two equally weighted target strata have true error rates .1 and .5 with perfect references. Even with deterministic cluster means and zero drift, a design observing 90% of records from the first stratum and 10% from the second yields a pooled mean .14 instead of the target .30. More observations with that allocation preserve the discrepancy. Known fixed target weights, not adaptive sample fractions, must govern the endpoint. A never-sampled positive-weight stratum contributes a vacuous score bound, not zero uncertainty.

Sharp drift ambiguity: take perfect references, n>=2 readouts all equal on each unit, with fair true label and a shared binary error. A target with error p has T=0 and K either 0 or n with probability 1-p or p. Suppose observed clusters consist of independent such units with error u, while the fixed target error is any p in [u-delta,u+delta] contained in [0,1]. Their conditional histogram TV distance from target is <=delta. All grid scores obey B(k)=k*delta, and the observed distribution (including calibration, adaptive selections and any stopping rule based on observed data) is identical for every p. References are known perfect, so there is no latent label ambiguity within any fixed target. Even full knowledge of the observation law leaves exactly this range compatible under a TV drift bound (the K=n event gives necessity). Thus for any interval with at least 1-a coverage at every such p, under the common observation law:
- probability its width is at least 2*delta is at least 1-2a, by simultaneous coverage of the two endpoints;
- expected width is at least (1-a)*2*delta, by integrating the coverage probability over the compatible interval and Tonelli's theorem.

At u=.20, delta=.03, a=.05, this yields 90% probability of width at least .06 and expected width at least .057, no matter the permitted number of measurements. This is a lower bound even for randomized interval procedures, not a claim that the confidence procedure in section 3 attains the optimum. No drift bound can be inferred from the observation law alone. Unknown shared dependence with no justified conditional transport restriction can therefore defeat the certificate entirely. These are mathematical negative controls, not observed AI failures.

## 5. Reproduction and planning results

Run node code/embodiment_sequential_drift_certificate.js (no dependencies). V8 executed the authored function before committing. The regression tested 162 finite-horizon Bernoulli first-crossing configurations (six underlying probabilities, three drift allowances, three significance levels, three horizons up to 256). Absorbing probability masses use BigInt and exact probability comparisons; boundary decisions use floating-point logs and square roots. 93 configurations had nonzero crossing probability. Largest observed crossing probability divided by its allocated significance was .0396932864, indicating conservatism in these fixtures, not a universal tightness statement. 2,463,840 floating-point dual-score range checks passed, along with mass conservation and planning interval assertions. Initial harness attempts exposed overflow from converting very large integers directly to floating point and absence of console in the V8 environment; the final code uses scaled integer ratios and guarded console output. Native Node execution and formal verification not performed. Tests are not a proof of coverage for arbitrary adaptive streams; the analytical supermartingale proof supplies that result.

Planning example: use XXXI fixture B, q=[[.7,0,.1],[0,.2,0]], in both equally weighted strata, population caps .1 each. Population p=.20 is point identified. Hypothetical observed stratum histograms equal q, calibration error fraction .1, each of four streams has k observations; m=20, alpha=.04, beta1=beta2=.005; target drift .01 and calibration drift .005 per observation. The nominal 95% time-uniform outer error intervals are:

    k per stream    lower       upper
    100             0           .7082056755
    1000            .0195680889 .3804319111
    10000           .1339320701 .2660679299
    100000          .1683310739 .2316689261

At k=10000, if the second target stratum instead remains unsampled, the interval is [.0310589323,.6971268622]. These are conditional planning evaluations at specified empirical summaries, not expected interval widths or measured performance. With fixed positive drift, even when stochastic radii vanish, the drift terms remain. The example is not a sample-size recommendation; total study counts are four times k and cost or burden may prohibit collection.

## 6. Protocol and governance

Preregister target population and harmless independently verifiable mechanism, permissible streams, fixed weights and score grid, simultaneous error allocation, justification of conditional transport bounds, calibration truth, data retention and hard authorized burden limit. Specify predictable allocation, e.g. choose among eligible streams with the largest weighted uncertainty reduction per cost; no optimality claim for that heuristic. Record unavailable streams and inconclusive results, do not substitute convenient cases without a transport argument, and stop at withdrawal, authorization expiry, safety constraints or budget. No intentionally distressing interventions, secret monitoring, or recovery of deleted or unauthorized provenance. Shared architecture or a shared reference may make conditional drift difficult to bound; then report sensitivity or withhold.

Operational continuity after version changes is a potential application if the predicate and target population are frozen; changing them requires a separate certificate. The statistics do not measure phenomenal consciousness, valenced welfare, numerical identity or authentic desires. Normative proposal: when structural uncertainty prevents a decision, consider separately justified proportionate and reversible protections, preserve human safety and autonomy, and avoid needless escalation. No legal entitlement or existing-law claim. Abstention from operational classification is neither a grant nor denial of moral standing.

Next question: can an independently validated, privacy-preserving auxiliary signal certify a cumulative conditional drift envelope, and what is the smallest authorized audit burden needed to make that envelope useful? Without such independent information the negative control rules out resolving drift by collecting more of the same evidence.
