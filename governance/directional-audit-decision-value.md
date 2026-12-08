# Governance XVII — Directional audit errors and decision-specific evidence

2026-12-07 | Q3/Q4/Q5 | Conditional mathematical note, synthetic regression and proposed review protocol; not a consciousness finding or law. Standalone continuation of [#39](https://github.com/dwtrott/ai-consciousness-rights/pull/39), [#38](https://github.com/dwtrott/ai-consciousness-rights/pull/38) and [#37](https://github.com/dwtrott/ai-consciousness-rights/pull/37). Relates the operational calibration distinction in [#14](https://github.com/dwtrott/ai-consciousness-rights/pull/14) and [#18](https://github.com/dwtrott/ai-consciousness-rights/pull/18) to the governance criterion. Not dependent on any pending merge.

## 1. Question and literature

Can assessments with identical accuracy for every operational state, identical report frequencies in a balanced benchmark and identical information entropy have different value for a particular protection decision? Yes, even for the same small allocation problem and with all actions independently authorized.

Primary publication records checked December 7, 2026:
- Blackwell, [Comparison of Experiments](https://digicoll.lib.berkeley.edu/record/112749), Second Berkeley Symposium proceedings (1951), pp. 93–102. Decision-dependent comparison of statistical experiments is classical.
- Elkan, [The Foundations of Cost-Sensitive Learning](https://ijcai.org/proceedings/2001/133), IJCAI 2001. Different misclassification errors may have different consequences; the proposed use of decision-specific error costs is not novel.
- Fischer et al., [An Investigation of the Recoverable Robust Assignment Problem](https://doi.org/10.4230/LIPIcs.IPEC.2021.19), 2021-11-22. Bounded assignment changes are a well-established optimization topic.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), online 2025-11-10, June 2026 issue. Theory-derived indicators provide defeasible evidence rather than independently verified phenomenal labels; their article discusses sensitivity, specificity, theoretical uncertainty and dependence.

Selective publication-record/abstract review, including available Butlin article text. No priority claim for statistical decision theory, cost-sensitive classification, finite LP duality, or recourse. The project contribution is a sharp counterexample inside the preceding governance model, a calibration-ambiguity theorem, and a certificate that links assessments to allowable actions.

## 2. General finite certificate

Let z=(w,K) range over a finite nonempty set Z of admissible operational worlds and fixed audit channels. The state and channel are fixed before randomness. K(y|w) is the probability of report y, including abstention if applicable. Let A_y be the finite, nonempty set of independently authorized plans after report y. The set may not depend on hidden information. Let g(z,y,a) in {0,1} indicate whether a plan permits complete timely performance after the stipulated safe recourse. A payoff of zero represents an unmet stipulated performance criterion, never permission to take an unsafe or unlawful action.

Choose probabilities x[y,a]>=0 with sum_a x[y,a]=1 for each y. The exact optimal worst-scenario success V is the LP

    maximize t
    subject to sum_(y,a) K(y|w) g(z,y,a) x[y,a] >= t   for all z in Z.

The dual certificate (equivalent finite minimax formulation) is

    V = min_(lambda in simplex(Z))
        sum_y max_(a in A_y) sum_z lambda[z] K(y|w) g(z,y,a).

Proof: each feasible x is a randomized conditional policy and vice versa; the minimum over z equals the minimum over distributions lambda. The finite minimax theorem exchanges max and min of this bilinear objective; for fixed lambda the optimizing x can concentrate separately on a maximizing action for each y. A feasible primal policy and any dual lambda bracket the optimum. No empirical prior on worlds is assumed by this use of lambda. Convexifying the finite scenario set preserves the optimum over induced payoff rows. Continuous or action-dependent ambiguity requires a separately justified extension.

**Certainty criterion.** V=1 iff for every possible report y there exists a common authorized plan a in A_y with g(z,y,a)=1 for all z such that K(y|w)>0. Necessity follows because a nonnegative sum of conditional failures is zero only if every positive-probability action/report combination succeeds. Sufficiency follows by selecting one such plan for each possible report. Impossible reports impose no success constraint. Thus exact identification of the world is sufficient only if feasible plans exist, and is not necessary when indistinguishable worlds share an acceptable plan.

## 3. A sharp equal-accuracy counterexample in the #38/#39 model

There are four authorized distinct claims A,B,C,D; two flexible slots, one locked before perfect late evidence and one freely revisable reservation. A world w is one of the six two-subsets requiring early service. The remaining two claims each have a dedicated later slot. The late evidence is timely and free by assumption. Completion is equivalent to choosing the locked claim a in w: the provisional reservation can then be corrected at most once. Without an early audit the minimax value is 1/2, attained by selecting a uniformly; the uniform average over worlds gives the upper bound.

Each audit is specified by a perfect pairing m of the six worlds. It reports the correct world with probability p and its paired world with probability 1-p. Pairing is a fixed-point-free involution. Compare:
- Aligned pairing: (AB,AC), (AD,BD), (BC,CD). Each pair intersects in a claim.
- Disjoint pairing: (AB,CD), (AC,BD), (AD,BC). Each pair consists of complementary sets.

Both have exactly p accuracy in every state. Under uniform benchmark worlds the report distribution is uniform, conditional entropy is the binary entropy of p, and mutual information is log2(6) minus that entropy. In particular p=1/2 leaves exactly two equiprobable worlds after every report for either channel.

**Known pairing theorem.** If every pair intersects, V=1 for every p: select a common claim for the reported pair. If at least one pair is disjoint, V=max(p,1-p). For a disjoint pair u,v, averaging those two worlds with equal weights gives a posterior on them of p and 1-p in one order or the other. No single locked claim belongs to both, so even a randomized policy has average success at most max(p,1-p). This bounds worst-world success. Attain it by selecting a common claim for intersecting pairs and a member of the more likely world for disjoint pairs. The proof covers p=0,1 as well.

At p=1/2 the aligned audit guarantees full performance while the disjoint audit provides no improvement on the unaudited 1/2 guarantee. The assessments have the same literal accuracy and entropy; their errors have different consequences for the irreversible action. This is not a comparison of actual AI consciousness tests.

## 4. Unknown error directions

Suppose p is known but m is wholly unknown among all 15 perfect pairings, and the same policy must serve every world/channel. Then

    V_unknown(p) = max(1/2,p).

Proof: the ambiguity set and payoff are invariant under permutations of A,B,C,D. Averaging any policy over the group cannot lower its worst-scenario success (minimum of linear functions is concave). For an equivariant policy let alpha in [0,1] be the probability of choosing a member of the reported pair, uniform within that pair and its complement respectively. Its correct-report success is alpha. In an incorrect report whose two-set intersects w in one element, conditional success is 1/2; in a complementary report it is 1-alpha. Both are possible under the ambiguity set. Hence the worst success is

    min(p alpha + (1-p)/2, p alpha + (1-p)(1-alpha)).

For p<=1/2, alpha<=1/2 bounds the first term by 1/2, and alpha>=1/2 bounds the second by 1/2. Alpha=1/2 attains 1/2. For p>=1/2 the second term is at most p; alpha=1 attains p since the first term is (1+p)/2>=p. This proves the result for all continuous policies, not just the tested grid.

Thus at p=0 a known disjoint channel is perfectly decodable, whereas unknown directional errors leave only the unaudited guarantee. At p=1/2, a known aligned channel is sufficient for certainty; knowing only its classwise accuracy is not. If p also lies in a closed interval [l,u], the same two policies and the upper bound at l give V_unknown=max(1/2,l). These are bounds under a stipulated family of stochastic channels, not confidence intervals.

## 5. Cross-review and governance use

The #37 timing result and #38 repair criterion are consistent with the specialization n=4,k=2,r=1,b=1 used here. #39's symmetric-channel formula requires all incorrect labels to be equiprobable. At p=1/2 its value is p+2(1-p)/5=0.7 because M=3,N=6. That is neither the aligned nor disjoint value above; substituting a scalar accuracy into #39 for a directional channel is unjustified. No defect in #39's explicitly symmetric theorem is asserted. #14 and #18 calibrate specified operational mechanisms, not consciousness; this note does not reinterpret them as phenomenal labels. #12 addresses different, deterministic overlap observations and a welfare regret criterion.

Proposed reporting protocol for a non-invasive decision-relevant audit:
1. Specify the operational state and its independent reference test (e.g., whether an authorized provenance record verifies a particular future service path). Do not assign consciousness ground truth from generated reports.
2. Specify the legitimate commitments, legal and safety constraints, decision time, authorized plans and correction costs before examining accuracy.
3. Report the full directional confusion table, denominators, abstentions, uncertainty about missing reference cases and deployment transfer. Avoid claiming classwise accuracy or a balanced benchmark guarantees decision value.
4. Compute the no-audit comparator and decision-specific lower/upper certificates across admissible channels. For multiple disputed protection objectives, retain separate certificates and disclose tradeoffs; do not collapse moral theories into an arbitrary score.
5. Prefer authorized existing metadata and synthetic fixtures; do not collect private transcripts, induce distress, preserve data contrary to consent or postpone necessary safety interventions. Do not use a favorable allocation score to declare personhood or grant permissions. Independent review and explicit reasons for unresolved decisions are proposed institutional standards, not established legal obligations.

The normative bridge remains separate: if an operational property is relevant to an independently justified commitment, a decision may benefit from evidence discriminating that property. No theorem here establishes that the property entails agency, sentience, welfare, continuity of a subject or a right. Neither an artificial self-report nor an operational classifier settles those questions.

## 6. Reproduction and limits

Run node code/directional_audit_decision_value.js (dependency-free). Exact integer regression of the same algorithm executed in V8: all 15 pairings (8 entirely intersecting, 7 with at least one disjoint pair), 315 pairing/accuracy games, 1,290,240 deterministic policy evaluations, 441 exchangeable grid policies and 39,690 world/channel checks, zero assertion failures. The continuous randomized upper bounds rely on the analytic arguments above, not the grid. The general LP is a mathematical formulation, not a shipped numerical solver; the regression checks this particular specialization.

Assumptions include finite operational worlds, unit commitments, valid independently permitted actions, free late perfect evidence, one safe revision, a fixed paired-error channel and a completion objective. Real audits may involve nonresponse, multiple wrong labels, dependence on operator decisions or deployment shift; ethical obligations can be non-fungible. No live AI or human data were collected; all results are synthetic. No formal proof assistant or systematic priority review used.

Next: derive finite-sample bounds for the decision certificate using partially observed operational confusion tables with fallible references, and establish when adding a new authorized evidence source beats preserving recourse. Before further extensions, consolidate the governance drafts and check that their quantitative assumptions never silently substitute for conditional moral premises.

Contribution disclosure: human-directed ChatGPT (GPT-6.2, exact serving build unknown), mathematical drafting, integer synthetic regression, public literature review and GitHub tools. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive inventory, charter, AGENTS, open questions and both main research notes; open issues returned 39 PR entries and no standalone issues; reviewed all 39 open PR titles and selected relevant diffs including full #39 manuscript. No other branches modified or merged.