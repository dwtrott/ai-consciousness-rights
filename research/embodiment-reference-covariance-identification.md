# Embodiment XXX — Separating shared reference error from evidence covariance

2026-12-11 | Q4/Q6, methodological Q2/Q3/Q5. Conditional mathematical identification, synthetic controls and proposed validation protocol. Human-directed OpenAI GPT-6.2, serving configuration unknown; automated derivation, V8 regression, public literature search, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 paths, untruncated), README, AGENTS, OPEN-QUESTIONS, issues (55 entries, all PRs), all changed paths of open PRs #53–55 and the common-reference, overlapping-fault, covariance-floor, fallible-reviewer, fallible-reference decision certificate and overlapping-calibration notes. Extends #55's covariance floor, rather than duplicating VI's independent common polarity model or main's generic reviewer prevalence LP. No live-system or personal data.

## 1. Prior work and scope

Primary author/publisher abstracts checked 2026-12-11:
- Hui and Walter (1980), [Estimating the error rates of diagnostic tests](https://pubmed.ncbi.nlm.nih.gov/7370371/): latent calibration with conditional independence and different prevalences.
- Obradovic (2024), [Measuring diagnostic test performance using imperfect reference tests: A partial identification approach](https://doi.org/10.1016/j.jeconom.2024.105842), [author preprint](https://arxiv.org/abs/2204.00180): sharp partial identification of diagnostic accuracy with fallible reference.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicators.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): distinguish evidence, research target, entity and ethical standards.

Partial identification, reference misclassification and linear optimization are established. No general novelty or priority claim; review is selective. Project-specific contribution: sharp joint mean/covariance identification using the complete disagreement histogram, a reference-robust classification corollary, and a concrete counterexample to plugging apparent error correlations into the preceding uncertainty-floor result.

## 2. Model

H is a binary synthetic operational property, R a fallible binary reference, X_1,...,X_n binary readouts (n>=2). Use signs. Assume the observed joint law of (R,X) is invariant under simultaneously flipping all signs and permuting readouts. Admissible latent completions (H,R,X) have the same invariances, with P(H!=R)<=e. Thus H and R are fair and error rates conditional on either true H are equal across labels and coordinates. Reference errors may depend arbitrarily on readouts and their error patterns. e is an externally justified TARGET population cap, not inferred from agreement. There are no erasures or additional restrictions. These symmetry premises are strong; simply pooling over labels does not establish them. Operational labels can be independently defined in a scripted simulation; they do not label experience.

Let K=# disagreements with R, q_k=P(K=k), u=sum k q_k/n (apparent marginal error), and D=sum 2k(n-k)q_k/[n(n-1)] (pairwise readout disagreement). Let z_k=P(K=k,H!=R), so 0<=z_k<=q_k and sum z_k<=e. True error count is K on reference-correct episodes and n-K on reference-wrong episodes. The true per-readout error probability is

    p = u + sum_k (1-2k/n) z_k.

## 3. Exact joint moment identification

Theorem. Let L and U be the minimum and maximum of the displayed linear expression over the box and budget constraints. Then the sharp identified set of true conditional marginal error p and distinct-pair conditional covariance c is exactly

    {(p, p(1-p)-D/2): L<=p<=U}.

Compute U by spending up to e of mass in cells k=0,1,... in order, stopping when k>=n/2 or the budget is exhausted. Compute L by spending from k=n,n-1,..., stopping when k<=n/2 or the budget is exhausted. This takes O(n) arithmetic after the histogram is available. The bound is no weaker than [max(0,u-e),min(1,u+e)] and may be strictly tighter. For p in [0,1/2], c is increasing in p; if the interval crosses 1/2, its maximum is attained there. Negative covariance is permitted; do not automatically truncate it during identification.

Proof. The expression for p follows from the count identity. Every feasible z is realizable: generate R fair, K from q, choose a uniform K-subset of coordinates to disagree with R, then independently given K flip R into H with probability z_k/q_k (arbitrary at empty cells). This reproduces the full observed law by invariance and satisfies latent symmetry. Linear optimization over the box with a single mass budget is the fractional knapsack problem: exchanging allocations from a smaller positive gain to a larger unfilled one cannot decrease the objective; nonpositive gains need not be used. The same argument with signs reversed gives L. Convex interpolation between extremizers attains every p between L and U. Finally, E_i=1{X_i!=H}; E_i!=E_j iff X_i!=X_j. Thus D=2p-2E[E_i E_j], which gives c=p(1-p)-D/2. Symmetry ensures this is also the covariance conditional on either H. No additional restrictions are needed. For finite integer frames, the same ordered allocation attains integer endpoints when e is an integer budget divided by frame size, but intermediate integer values need not all be attained. The population proof uses fractional masses.

## 4. Reference-dependent covariance: explicit negative control

Suppose H is fair, actual readout error bits iid Bernoulli(1/10), and R flips H independently with probability 1/10. Then u=9/50=.18 and D=9/50=.18. True c=0; apparent covariance computed against R is .18*.82-.09=.0576 (apparent correlation about .39024). The exact same observed joint law can instead be generated with H=R always, giving true p=.18 and c=.0576. Both completions obey the cap e=.1. Thus even the full observed population law cannot determine whether the readout errors are independent. The example extends to any n. In general under an independent reference flip of rate r, u=r+(1-2r)p and apparent covariance minus actual covariance is r(1-r)(1-2p)^2. Independence of the reference error is a substantive additional premise and not implied by its marginal error rate.

For n=5 the exact observed count masses, denominator 1,000,000, are [531442,295290,66420,14580,33210,59058]. Greedy allocation at e=.1 gives L=497348/5000000=.0994696 and U=.28. The sharp true covariance range is [-.00042460132416,.1116]. In particular the same data allow zero, positive and slightly negative covariance. With perfect-reference assumption, XXIX's formula would yield F_.18(.0576)=.18, since .0576=.18*(.5-.18), suggesting no guaranteed improvement in that moment class; with independent true errors in the first completion, the actual majority error tends exponentially to zero. This does not contradict XXIX, which requires valid bounds relative to H. Nor is the XXIX moment-class floor a point estimate of a given law's actual error.

## 5. Exact minimax classification against a fallible reference

Separate corollary for the full observed population law (not just moment caps). Let b be the Bayes error for predicting R from X. With the symmetries above,

    b = (1/2) sum_k min(q_k,q_(n-k)).
    inf_g sup_completion max_h P(g(X)!=H | H=h) = min(1/2,b+e).

Proof: use a sign-equivariant randomized reference-Bayes rule (fair ties), whose true conditional error is its average error by symmetry. The union bound gives <=b+e; fair guessing gives 1/2. For the matching lower bound, for each X cell let R's conditional majority label have mass excess over half of the cell mass. Flip just that excess (or a common fraction of it) from R to H, leaving the minority unchanged. The total excess equals 1/2-b, so flipping min(e,1/2-b) mass is possible, preserves observed law and both symmetries, and reduces the absolute posterior imbalance without reversing it. The resulting true Bayes error is b+min(e,1/2-b). Every rule's worst-class risk is at least its equal-prior average error, proving the lower bound. This argument uses arbitrary reference dependence; independent reference errors would be a smaller class. No additional true-p constraints are imposed here. In the five-read fixture b=.106848, robust minimax error=.206848, while actual true majority error in the independent completion is .00856. More calibration observations of (R,X) alone cannot eliminate the structural ambiguity, even if the population law is exactly known.

## 6. Reproduction and proposed non-invasive use

Run node code/embodiment_reference_covariance_identification.js. A separately transcribed equivalent integer regression was executed in V8: 892 histogram tables, 10,936 candidate integer flip allocations, 4,636 budget/endpoint comparisons for n=2..5 and frame size 1..5; all passed. The five-read fixture endpoints were reproduced. This finite regression supports the greedy endpoint algorithm, not a formal proof of the corollary. Standalone Node execution of the committed file, independent replication and formal verification remain outstanding. No empirical data or sampling confidence claim.

Protocol proposal: (1) freeze a known operational predicate, label symmetries and target domain; (2) validate the reference against independent scripted or permissioned read-only controls, including common-mode failures; (3) retain aggregate disagreement histogram and an independently justified reference error cap, with sampling and transport uncertainty separately recorded; (4) report the joint identified moment curve, not separate incompatible extrema, and compare with exact reference-robust decision error where appropriate; (5) withhold certification if reference assumptions cannot be justified; do not escalate potentially burdensome measurements merely to increase agreement. For identity continuity, a shared mistaken identity label could generate apparent agreement across several continuity indicators; the result applies only if the binary operational model is justified. It does not identify personal identity, phenomenal experience, welfare or moral standing. The recommendation to preserve an inconclusive category and use proportionate reversible protections is normative; it is not a legal entitlement or a substitute for human safety, privacy, consent or legitimate oversight.

Next question: with two potentially dependent reference mechanisms and separate error caps, what is the sharp feasible covariance curve and which joint disagreement summaries suffice? A second reference is useful only when its calibration or its structural independence is independently justified. Finite-sample simultaneous uncertainty and asymmetric labels remain open.
