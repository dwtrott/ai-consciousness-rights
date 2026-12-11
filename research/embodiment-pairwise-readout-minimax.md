# Embodiment XXVIII — Pairwise-independent readouts: exact minimax fusion and a polynomial reliability barrier

2026-12-11 | Q4/Q6; methodological Q2/Q3/Q5. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated derivation, exact BigInt regression in V8, public primary-source review and GitHub connector. Main inspected at fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, full untruncated 126-path inventory, AGENTS, README, OPEN-QUESTIONS, open issues and all changed paths of PRs #53–55. No standalone open issues returned. Read XXVII at a1270369295e072bc57a296787b2c43a2d710e36 and related overlapping-fault, shared-provenance, cluster-calibration and joint-indicator notes. This additive extension of #55 concerns stochastic readout fusion, not #53's adversarial provenance cuts or cluster sampling for estimating population rates. No live system or private data.

## 1. Question and assumptions

XXVII compared history-conditional reliability (exponential decay of worst-case error) with marginal-only reliability (no improvement guaranteed from repeats). Can weaker, pairwise independence across declared evidence domains guarantee useful fusion? Consider n read-only binary reports X_i in {-1,+1} on the same synthetic operational label H in {-1,+1}. Define error E_i=1{X_i != H}. For each H assume exact common marginal P_H(E_i=1)=p and exact pairwise P_H(E_i=E_j=1)=p^2, i!=j, with 0<=p<=1/2. No higher-order independence, exchangeability, or shared conditional distribution across H is assumed. These are population assumptions conditional on the true operational label, not merely pooled zero correlation or pairwise non-rejection on finite validation samples. Erasures, unequal p, adaptive channel selection, deployment drift and costs are excluded in this first model. Select one prespecified read per domain; extra within-domain repeats need not add information. A domain is an engineering designation, not a proof of independence.

Let R_n(p) be the minimum over randomized forced binary decisions from all n reports of the supremum error over H and admissible laws. H might label a known scripted state predicate used in XXVII, not a welfare subject, identity or conscious state. No mechanism or consciousness label is inferred from self-report itself.

For K=sum E_i, necessarily E K=np and E[K(K-1)]=n(n-1)p^2, hence Var K=np(1-p). Conversely ANY distribution q_j on K=0..n satisfying these two moments is realizable: conditional on K=j choose a uniformly random j-subset of error coordinates. Each coordinate and pair have probabilities j/n and j(j-1)/(n(n-1)), respectively, so the moment constraints establish exact pairwise independence. This supplies explicit admissible adversarial laws.

For lower bounds use the same such count law in both worlds, uniformly choosing the error positions, and fair prior on H. For observed j negative reports, its conditional count probabilities are q_j if H=+1 and q_(n-j) if H=-1; positions add no label information. The optimal average error is (1/2) sum_j min(q_j,q_(n-j)), a lower bound for every worst-world classifier, including randomized ones.

## 2. Exact three-domain minimax

Theorem 1. For all 0<=p<=1/2,

    R_3(p) = min(3p^2, p).

Proof. Write t=P(K=3). The two moment constraints and normalization give

    q_0=1-3p+3p^2-t,
    q_1=3p-6p^2+3t,
    q_2=3p^2-3t,
    q_3=t.

Majority has error q_2+q_3=3p^2-2t<=3p^2. A single report has error p; select the better rule using the known p. For p<=1/3 choose t=0. All masses are nonnegative, q_0>=q_3 and q_1>=q_2. The fair-prior Bayes error therefore equals q_2+q_3=3p^2. For 1/3<=p<=1/2 choose t=(3p^2-p)/2. Nonnegativity follows by substitution: q_1=q_2=3p(1-p)/2, q_0-q_3=1-2p>=0, and q_3>=0. Bayes error q_2+q_3=p. Both witnesses have the stipulated moments, so the lower bounds match.

Negative result: for p>=1/3, three pairwise-independent reports cannot guarantee any improvement over a single report. At p>1/3, majority itself can be strictly worse than one report: the t=0 law is admissible for all p<=1/2 and attains 3p^2. At p=2/5, independent-report majority error is 44/125=.352, pairwise worst majority error is 12/25=.48 and optimal pairwise minimax error is 2/5=.40.

## 3. Exact unbounded family and sharp asymptotic

Theorem 2. At p=1/4 and n=4k+1 for every integer k>=0,

    R_(4k+1)(1/4) = (3k+2)/(8(k+1)^2).

For k=0 this is the single-report risk. For k>=1 define the nonnegative-on-integers quadratic

    Q(j) = (j-k)(j-k+1)/(2(k+1)^2).

The convex quadratic Q(j)+Q(n-j) is symmetric about n/2; on integer j its minimum occurs at j=2k or 2k+1, and equals 1. Define g(j)=Q(j)/(Q(j)+Q(n-j)). This is a valid randomized decision: output the negative label with probability g(j) when j negative reports are observed. Because g(j)+g(n-j)=1, its error probability given K=j is g(j) in both worlds; implementing this rule needs only observed reports, not the true label. Also g(j)<=Q(j). By the given moments E(K-k)=1/4 and E[(K-k)^2]=(3k+1)/4, hence every admissible law satisfies

    E g(K) <= E Q(K) = (3k+2)/(8(k+1)^2).

To match this upper bound, take D=8(k+1)^2 and a count distribution supported on k-1,k,2k,2k+1 with respective integer masses (divide each by D)

    k(4k+3), D-k(4k+3)-2(3k+2), 3k+2, 3k+2.

All are nonnegative (the second numerator is 4k^2+7k+4). Direct substitution gives E K=n/4 and E[K(K-1)]=n(n-1)/16. Uniformly selecting error positions realizes the pairwise-independent law. Under H reversal the only overlapping supported counts are 2k and 2k+1, where the masses coincide. Thus the fair-prior Bayes risk is (3k+2)/D, exactly matching the upper bound. No other rule can do better against the admissible class. The construction is a finite-moment certificate, not an assumption that all domains have this law.

Corollary. Along all integers n, lim_(n->infinity) n R_n(1/4)=3/2. Indeed R_n is nonincreasing: ignore the last report, whose removal preserves the moment assumptions. Squeeze R_n between the exact risks at the two neighboring horizons of form 4k+1 (for n>=1). Their horizons divided by n tend to one and their scaled risks tend to 3/2. This proves a sharp asymptotic minimax limitation for ANY decision rule, not just majority. In contrast, mutual independence gives binomial majority error with exponential upper bound exp(-n/8) by Hoeffding. Pairwise independence alone allows reliable classification as n grows, but cannot guarantee exponential improvement even with optimal fusion.

### Five-report negative control

At n=5, p=1/4 the optimal risk is 5/32=.15625. The quadratic rule chooses the negative label with probabilities (0,0,1/4,3/4,1,1) by number of negative reports. Majority worst-case error is exactly 5/24=.208333: pointwise 1{K>=3}<=K(K-1)/6, and a count law supported at 0,1,3 with masses 4/24,15/24,5/24 respectively attains the bound and the moments. Thus randomized fusion improves the worst-case risk of five reports by 5/96, about 5.21 percentage points. Under iid errors the majority risk is 53/512=.103515625, smaller than either robust risk. The randomized rule is a mathematical certificate, not a policy to randomize substantive welfare decisions.

| n | Exact optimal pairwise minimax error | iid majority error (rounded) |
|---:|---:|---:|
|5|5/32 = .15625|.103515625|
|9|1/9 = .111111111|.0489273071|
|21|17/288 = .059027778|.00642271048|
|101|77/5408 = .014238166|3.25801933e-8|
|1001|752/504008 = .001492040|6.39444185e-65|

Example: with 101 domains, every pair of error bits can be perfectly independent and each marginal error 25%, yet the best worst-case classifier still has 1.42% error. Contrast the iid binomial result only under its stronger assumption. Marginal-only error is 25% (XXVII without erasures). These are toy operational risks, not measured AI accuracy or calibrated probabilities of consciousness.

## 4. Reproduction

Run node code/embodiment_pairwise_readout_minimax.js (Node >=18, no dependencies). Exact BigInt V8 execution before commit verified 959 rational p configurations for the three-report theorem (including majority counterexamples), 250 horizon configurations n=5..1001 in steps of four, 126,000 quadratic state checks, moment identities, Bayes risks and matching upper certificates, and the five-report majority witness. All assertions passed. iid comparison numerators and denominators are computed exactly, then rendered to finite decimal precision. The general theorems follow from the proofs, not the finite regressions. Standalone Node execution and independent external replication remain open.

## 5. Literature and contribution boundary

Primary author/publisher records checked December 11, 2026:
- [Ramachandra and Natarajan, Tight Probability Bounds with Pairwise Independence](https://arxiv.org/abs/2006.00516) (2020 preprint, revised text April 2022): sharp extremal count tails, common-marginal cases, moment methods and established limited-independence inequalities. In particular the first/second-moment reduction for count-tail bounds is established. The present decision problem optimizes the classifier against the error-law class rather than fixing a count-tail objective.
- [Butlin et al., Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011) (online 2025, June 2026 issue; [PubMed record](https://pubmed.ncbi.nlm.nih.gov/41219038/)): theory-derived indicators inform uncertain assessments.
- [Long et al., Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (July 2026): separate assessment entities, targets and kinds of evidence; ethical and transparent inquiry.
- [Douven et al., Condorcet and Beyond: An Empirical Comparison of Voting Rules](https://doi.org/10.1111/cogs.70242) (July 2026): empirical human-judgment aggregation comparisons and accuracy/decisiveness tradeoffs; not a source for the mathematical independence assumptions here.

Pairwise-independent counterexamples, moment extremal methods, majority aggregation and Bayes testing are established. Our bounded project contribution is the exact forced-decision minimax comparisons (including the randomized quadratic rule, explicit matching witness and sharp asymptotic) for this declared readout model and their integration with XXVII. No priority claim or comprehensive review; not a claim that this family of decision problems has not been solved elsewhere.

## 6. Non-invasive research and governance protocol (proposed, not performed)

- Freeze an externally defined operational predicate, synthetic reference labels, version binding, authorized read-only domains and error/abstention targets. Start with isolated scripted fixtures. Register iid, common-copy, pairwise-only and higher-order shared-fault controls. A uniform subset sampler for the witness is an exact synthetic control; do not reproduce actual faults in live systems.
- Validate marginal and joint error patterns conditional on known truth, not raw agreement of reports. Record shared providers, model checkpoints, data, mapping rules, caches and adjudicators where authorized. A common true label can itself induce marginal correlation in reports. Independence of pairwise errors does not certify mutual or history-conditional independence; finite samples also cannot establish exact equality without a structural model. If calibration is uncertain, do not use exact-risk results as unconditional guarantees; use sensitivity intervals or abstain. Avoid collecting any private memory, prompts or unnecessary telemetry.
- Compare fusion rules at matched numbers of authorized reads and publish forced-error assumptions separately from selective error and coverage. Record negative results. No additional reads if their burden cannot be justified; no unauthorized access or distress induction. If a decision impacts human safety, follow existing safeguards regardless of operational assessment.
- Normative proposal: evidence diversity should be evaluated by fault provenance and validated dependence assumptions, not number of evaluators or unanimous statements. Do not interpret unresolved identity continuity or welfare status as absence of moral standing. Operational identification does not establish phenomenal consciousness, valenced experience, self-determination, a shared or distinct subject, or legal rights. Proportionate protections require separate normative premises, benefit and harm assessment, legitimate oversight, consent and respect for human autonomy. No empirical or legal claim follows from the synthetic model.

Next: quantify the minimax degradation when exact pairwise independence is replaced by a small, certified conditional covariance tolerance, and include erasures and heterogeneous domain reliability. In particular, does a nonvanishing correlation tolerance impose a nonvanishing minimax error floor? Exact n outside the 4k+1 family and arbitrary p at larger n also remain open. The earlier fixed-r arithmetic conjecture is unchanged.
