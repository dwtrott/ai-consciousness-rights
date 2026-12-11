# Embodiment XXXI — Two fallible references and the information in disagreement strata

2026-12-11 | Q4/Q6; methodological implications for Q2/Q3/Q5. Conditional mathematical results, synthetic controls, proposed non-invasive calibration. Human-directed OpenAI GPT-6.2; serving configuration unknown. Automated derivation and exact small-integer V8 regression, primary literature search, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 paths, untruncated), README, AGENTS, OPEN-QUESTIONS, open issues (only PR entries), all three open PR inventories (#53–55), preceding XXX, common-reference-fault, fallible-reviewer-calibration, decision-certificate-fallible-reference and overlapping-calibration-colors notes. Extends XXX's sharp moment curve, specializing main's general response-pattern LP to two references and exchangeable readouts; no general LP novelty claim.

## 1. Prior literature and scope

Primary publication/author abstracts reviewed 2026-12-11:
- Hui and Walter (1980), [Estimating the error rates of diagnostic tests](https://pubmed.ncbi.nlm.nih.gov/7370371/): conditional independence and differing population prevalences can support latent calibration. Neither is assumed here.
- Obradovic (2024), [Measuring diagnostic test performance using imperfect reference tests: A partial identification approach](https://arxiv.org/abs/2204.00180): sharp partial identification with fallible reference.
- Naaktgeboren et al. (2013), [Evaluating diagnostic accuracy in the face of multiple reference standards](https://pubmed.ncbi.nlm.nih.gov/23922065/): differential verification and accuracy bias. Our setting instead requires both references on the same units.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicators, not perfect labels.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): distinguish targets, entities, evidence and ethical standards.

Partial identification, linear optimization and fallible-reference analysis are established. Project-specific contribution: a compressed exact two-reference endpoint algorithm, sharp boundary point-identification criterion and a negative control for retaining only separate reference histograms. Selective literature review, no priority claim.

## 2. Model and sharp identification

Let H be a binary *operational* predicate, R1,R2 complete binary reference reports, X_1,...,X_n complete binary readouts (n>=2). The observed law is invariant under simultaneous sign flip and permutation of X coordinates; latent completions must share those symmetries. Reference errors may have arbitrary dependence on each other and on X. The independent justification of the target error ceilings e1,e2 in [0,1] is required; no statistical independence is assumed.

Set T=1{R1!=R2}, K=#readouts disagreeing with R1, q_(t,k)=P(T=t,K=k), d=P(T=1), u=E[K]/n. Let z_(t,k)=P(H!=R1,T=t,K=k), A=sum_k z_(0,k), B=sum_k z_(1,k). Then

    0 <= z_(t,k) <= q_(t,k)
    A+B <= e1
    d+A-B <= e2.

The true marginal readout error is p=u+sum_(t,k)(1-2k/n)z_(t,k). The pairwise disagreement D=sum_(t,k)2k(n-k)q_(t,k)/[n(n-1)] is invariant to either reference. By the same argument as XXX, c=p(1-p)-D/2 is the conditional distinct-pair error covariance (conditioning on either H label). If L,U are the minimum and maximum of p over the displayed constraints, the exact identified set is {(p,p(1-p)-D/2): L<=p<=U}.

Proof: draw R1 fair, T,K according to q; set R2 by T, draw a uniform K-subset of readouts that oppose R1, and flip R1 into H with probability z_(t,k)/q_(t,k) on nonempty cells. This realizes any feasible allocation and the entire observed law by symmetry. Conversely every admissible law yields a feasible allocation. Convex interpolation attains every intermediate p. The covariance identity follows from 1{Xi!=H} != 1{Xj!=H} iff Xi!=Xj. These symmetries are model premises, not conclusions inferred by pooling. The theorem does not cover asymmetric labels or erasures.

## 3. Exact reduction to two-dimensional allocation

Feasibility holds iff d<=e1+e2. Necessity follows by adding the caps; sufficiency uses A=0 and B=max(0,d-e2)<=min(d,e1), distributing B arbitrarily within disagreement cells. The feasible (A,B) polygon P is the intersection of 0<=A<=1-d, 0<=B<=d, A+B<=e1 and d+A-B<=e2.

For fixed stratum t and allocation total a, define G_t^+(a) as the largest possible sum_k (1-2k/n)z_(t,k) subject to sum z=a and cell capacities, and G_t^-(a) as the smallest. G^+ is obtained by filling k in ascending order, G^- in descending order, using a partial final cell if necessary. These are exact piecewise affine functions by the fractional knapsack exchange argument; fill the specified total even when remaining weights are negative. Then

    U = u + max_(A,B in P) [G_0^+(A)+G_1^+(B)]
    L = u + min_(A,B in P) [G_0^-(A)+G_1^-(B)].

Subdivide P at all vertical and horizontal prefix-capacity knots (both orders). On each resulting polygon the objective is affine, so an extremum occurs at a vertex, including degenerate line/point cases. Enumerate intersections of nonparallel pairs of boundary/knotted lines and retain feasible points. There are O(n^2) candidate pairs and O(n) work per candidate with a simple scan, hence O(n^3) arithmetic operations (not a bit-complexity or optimal runtime claim). Rational inputs can be processed exactly. For a histogram with integer cell masses and integer error budgets, doubling masses gives integral vertices because coefficients of the two diagonal constraints are +/-1 and their original intercepts become even. Thus exhaustive half-unit allocations suffice to verify small examples without treating fractional populations as indivisible finite frames.

A useful separate corollary: the sharp maximum mass on which both references are wrong is

    A_max=min(1-d,e1,e2,(e1+e2-d)/2)

in every feasible model. Each term is necessary; choosing B=max(0,d+A-e2) attains any A up to this cap. This quantifies the remaining common-mode error without an independence assumption. If R1=R2 always, both caps collapse to min(e1,e2); duplication with equal caps gives no gain. When d=e1+e2, A=0 and B=e1 are forced: consensus labels are correct under the assumptions, and all residual uncertainty is concentrated on disagreements. This is a conditional mathematical implication, not a recommendation to induce disagreement or assume the caps from the data.

## 4. Exact boundary point-identification criterion

At d=e1+e2, p is point identified iff e1=0, e2=0, or K is constant on the positive-mass disagreement stratum (the zero-disagreement case is already covered by e1=e2=0). Proof: A=0, B=e1. If B=0 or B=d, allocation is fixed; if weights in that stratum are identical, the objective is fixed. Otherwise 0<B<d and two positive-capacity cells have different weights. Start from z_(1,k)=B q_(1,k)/d, strictly inside each nonzero cell. Transfer a sufficiently small positive amount between two such cells. The allocation remains feasible and changes p strictly. This shows that even when the common-mode error is eliminated, uncertainty need not disappear. The criterion is only for the saturated boundary, not a classification of all interior cases.

## 5. Negative control: separate histograms are insufficient

Take n=2, e1=e2=1/10, d=1/5 and use these two observed joint histograms (rows T=0,1; columns K=0,1,2; divide all entries by 10):

    A: [[6,2,0],[1,0,1]]
    B: [[7,0,1],[0,2,0]].

Both reference-specific disagreement-count histograms are [7,2,1]/10 in both worlds (K relative to R2 equals K when T=0 and n-K otherwise). Both have the same d=1/5, u=1/5, and D=1/5. Yet the sharp sets differ: A permits p in [1/10,3/10] and c in [-1/100,11/100]; B identifies p=1/5 and c=3/50. The full observed joint laws differ, but separate histograms and pairwise reference disagreement do not detect the difference. In A, forced flip mass B=1/10 may be allocated to either extreme K; in B it is confined to K=1 with zero weight. A duplicate reference with histogram [[7,2,1],[0,0,0]] and the same caps yields p in [1/10,3/10], exactly the single-reference interval. Thus the second reference can be useful, redundant, or reveal inconsistent assumptions. Neither reference agreement nor disagreement by itself determines the gain in identification.

## 6. Reproduction and protocol

Run node code/embodiment_two_reference_histogram.js. The exact source functions were executed in V8 before serialization to the committed JavaScript: 36,715 histogram/budget configurations for n=2..4 and integer total mass 1..4, including 5,355 infeasible cases. Independent exhaustive half-unit allocation matched all endpoints and feasibility decisions, and the three explicit fixtures passed. All intermediates in these tests are safe integers; the code is a small-integer verifier, not an arbitrary-precision production solver. Standalone Node, proof-assistant verification, independent external replication and empirical calibration remain outstanding. No live AI, private data, or sampling claims.

Proposed validation: freeze a known synthetic mechanism predicate, target units and both permissioned reference procedures; validate the separate error ceilings externally, with a common-mode challenge and documented transport uncertainty. Retain only authorized aggregate joint (T,K) histograms when adequate for this model; do not retain raw prompts unnecessarily. Aggregation alone is not a privacy guarantee. Report feasibility, joint moment curve, cap sensitivity and any inconclusive outcome. Do not escalate testing solely to increase agreement; no distress induction. If assumptions contradict the data, revisit calibration rather than labeling the subject. A binary operational identity-continuity test may benefit from the same procedure, but neither the label nor the result establishes numerical identity or phenomenal experience. Normative proposal: consider proportionate reversible protections under uncertainty while respecting human safety, autonomy, privacy, authorization and oversight. No claim of existing or proposed statutory entitlement; no inference of consciousness, subjective welfare or moral standing.

Next question: how much additional uncertainty is introduced by sampling error in the joint histogram and in the two target error caps, and can we construct a simultaneous finite-sample region that does not silently assume independence between calibration sources? A separate open problem is identifying the smallest sufficient aggregate release for many references without leaking sensitive cross-reference patterns.
