# Asymmetric coverage and transcript privacy under authorization constraints

2026-12-08 | Q4/Q5 | Conditional mathematical result, synthetic numerical check, normative proposal. Extends [privacy-abstention-frontier](privacy-abstention-frontier.md) in PR #53, rather than duplicating the symmetric model. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated derivation and implementation, native Python/SciPy, literature search, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 entries, not truncated), README, AGENTS, OPEN-QUESTIONS, evidence-pipeline-selective-risk, priority-conditional-fairness, deadline-service-debt, open issue and PR collections (only PR #53), branch inventory and previous frontier. No live subjects, private data or human experiments.

## 1. Model and assumptions

Keep the exact paired-world fixture: private routing reveals category j in {0,...,r-1}, not binary operational label H; only payload j distinguishes the two label worlds for that category. Other payload answers do not depend on H, and do not change the target or other answers. Every category has a downward-closed family A_j of authorized sets of distinct payloads, including the empty set. A real acquisition set S has finite nonnegative cost c_j(S), with c_j(empty)=0, independent of H, order, and hidden faults. Routing and fixed timing costs excluded. No repeated accesses provide information or cost benefit. Output is correct H or abstention, never an incorrect conclusion, in every world. Observer sees identities, order, stopping and output, but not private routing or answers; assume canonical ordering and fixed slots for the attaining policy, with no other side channels. This is a model assumption, not a cryptographic implementation.

Require coverage at least l_j in both label worlds, and TV distance at most delta_ij between full transcript laws at the same fixed H for each pair of categories. Privacy is only relative to the stipulated observer and secrets; H itself is not protected. Let w_j>=0 be stipulated planning weights summing to one, not credences about consciousness or measures of moral worth. Budget B limits the weighted sum of category-specific worst-label expected acquisition costs. Individual expected cost ceilings can also be imposed. These are exogenous resource constraints; authorization is hard, not traded against the objective.

## 2. Exact reduced linear program

For each j and authorized S containing j let p_j(S)>=0 be successful acquisition mass, zero for other sets. Set q_j=sum_S p_j(S). Introduce overlap variables m_ij(S)>=0 for common authorized sets containing both i and j. Then the feasible coverage region is exactly the projection of:

    l_j <= q_j <= 1
    sum_j w_j sum_S c_j(S) p_j(S) <= B
    0 <= m_ij(S) <= p_i(S), p_j(S)
    q_i - sum_S m_ij(S) <= delta_ij
    q_j - sum_S m_ij(S) <= delta_ij.

Individual cost ceilings are obtained by adding the relevant linear inequalities. Maximize weighted mean coverage, or add t<=q_j for every j and maximize t. The latter is an equal minimum opportunity to obtain an operational conclusion, not equal moral status or welfare.

Proof (necessity): coarsen the full transcript to (set, correct/abstain), relabel at each fixed H and average over the two H worlds. A successful set must contain j: coupling the two worlds with common coins makes any output on a path missing j identical in both worlds, so a nonabstaining output on such a path would violate zero error. The averaged costs are bounded by the worst-label costs. Replace every abstaining set by the empty set using a common deterministic coarsening; TV cannot increase and nonnegative acquisition costs cannot increase. The resulting law has success masses p_j(S) and common abstention symbol of mass 1-q_j. Its TV distance from category i is exactly

    TV(i,j)=max(q_i,q_j) - sum_S min(p_i(S),p_j(S)).

This follows from the sum of pointwise minimum masses, including the abstention atom. Choosing the overlap variables equal to the minima proves necessity.

Proof (sufficiency): route privately, draw S with probability p_j(S), otherwise abstain without any payload acquisition. In a successful mode acquire S in the same canonical order in every category and release the exact label H from j; all slots are fixed and answers confidential. Conditional on fixed H the full visible transcript is an injective deterministic encoding of the reduced outcome, with no extra side channels. The TV identity and overlap inequalities yield the required privacy, and coverage and cost are the same in both label worlds. Thus adaptive procedures cannot enlarge the region under these assumptions. The construction may use authorized padding; it does not supply ethical authorization to collect unnecessary data. If the approved family is empty apart from the empty set, coverage is zero. The result does not extend automatically to stochastic or erroneous payloads, unknown routing or history-dependent costs.

## 3. Explicit impossibility and asymmetry certificates

If no common authorized successful set can contain categories i and j, their overlap is zero; both q_i and q_j must be <=delta_ij, regardless of their individual budgets. More generally, let L be m>=2 categories such that for a central category 0 no authorized set for 0 contains two members of L. For each i in L the required overlap with 0 is at least max(0,q_0-delta_0i), and these overlap masses draw from disjoint parts of p_0. Consequently

    sum_{i in L} max(0,q_0-delta_0i) <= q_0,
    (m-1)q_0 <= sum_{i in L} delta_0i.

This bound uses only authorization and privacy, not costs or a distribution of labels. It is not asserted sufficient in arbitrary families.

Sharp star example: three categories 0,1,2; all have identical allowed sets empty, singletons, {0,1}, {0,2}. Privacy tolerance 1/4 for all pairs. Then q_1,q_2<=1/4 and q_0<=1/2. These upper bounds are simultaneously attained: p_0({0,1})=p_0({0,2})=1/4, p_1({0,1})=p_2({0,2})=1/4, all other mass abstains. The TV distances are exactly 1/4. Maximum equal-weight mean coverage is 1/3; the maximin coverage is 1/4. Uniform positive coverage is feasible, but 50% coverage for every category is impossible even without a restrictive budget. At delta=0 across all pairs, positive coverage requires at least one set authorized for every category and containing all categories: all successful transcript laws must coincide, and their common support must meet each target. Conversely any such set permits common positive coverage (subject to cost). This is not a requirement to access it.

Cost-only asymmetry example with a nontrivial privacy cap: two categories, authorized sets empty or singletons; payload costs 1 and 4, delta=1/2, equal weights, weighted expected budget 1/4. The feasible region is q_0,q_1<=1/2 and q_0+4q_1<=1/2. Maximizing mean uniquely yields (1/2,0), mean 1/4. Maximizing minimum yields (1/10,1/10), mean 1/10. A zero-error, aggregate-optimal policy can therefore systematically deny a category any opportunity for an operational conclusion. Neither objective is an ethical theorem; a coverage floor, cost-sharing or alternate review procedure needs separate justification. No obligation to relax privacy or safety follows.

A repeated-assessment caution: a conditional probability of success at least p after every admissible history of abstentions implies probability of n consecutive abstentions <=(1-p)^n by the chain rule, without independence. A marginal coverage floor p at each round alone does not imply this: draw one shared Bernoulli(p) once and reuse it forever; probability of n consecutive abstentions stays 1-p. This example is about delay, not a guarantee that repeated investigations are authorized, and does not assert a right to unlimited attempts.

## 4. Reproduction and limitations

Run python code/asymmetric_coverage_privacy.py (Python 3.10+, NumPy, SciPy/HiGHS). The reduced solver uses overlap variables. A separate full-set LP retains nonempty abstention sets and computes TV via absolute-value auxiliaries on all set/outcome atoms, without the overlap formula. It operates on the coarsened symmetric-label law rather than physically implementing sequential policies. The analytical necessity and attaining construction provide the bridge to full visible transcripts. 80 seeded asymmetric instances (2--4 categories, category-dependent downward-closed authorization, unequal payload costs, pair-specific privacy limits, budget and coverage floors), each with mean and maximin objectives: 160 comparisons, 64 feasible, 96 infeasible, max objective gap 1.1102230246251565e-16, all assertions passed. Four additional objective comparisons for the two explicit fixtures passed. These are floating-point numerical checks, not formal verification or estimates of real-world coverage. The dense implementation and set enumeration scale exponentially. No dual certificate extraction, physical side-channel test, independent replication or live AI experiment. Local script Git blob hash 0f54294b2402efbeea52a1d3b157d3f79e9fd8c0.

## 5. Literature and novelty boundary

Primary publication records/author abstracts reviewed December 8:
- Jones, Sagawa, Koh, Kumar and Liang (2021), [Selective Classification Can Magnify Disparities Across Groups](https://openreview.net/forum?id=N0M_4BkQ05i), ICLR. Author abstract reports empirical disparities across groups under selective classification; direct prior art for unequal consequences of abstention. The paper concerns classification accuracy across datasets, not this authorization/privacy model; do not transfer empirical rates. OpenReview HTML was blocked by a browser challenge; author abstract was available via indexed publication.
- El-Yaniv and Wiener (2010), [On the Foundations of Noise-free Selective Classification](https://jmlr.org/papers/v11/el-yaniv10a.html): risk/coverage tradeoff and reject options.
- Kifer and Machanavajjhala (2014), [Pufferfish](https://doi.org/10.1145/2514689): application-specific privacy definitions.
- Butlin et al. (2026 issue, online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicators and their epistemic limitations.

Total variation overlap identities, LPs and selective-classification fairness are established; this is a project-specific exact asymmetric reduction, authorization bottleneck and two reproducible counterexamples. Selective review, no claim to general mathematical novelty.

## 6. Governance proposal

For a harmless operational assessment, preregister category-specific authorization, costs, error and coverage floors, the privacy threat model and alternative routes to review. Categories here index assessment circumstances, not kinds of beings or intrinsic worth. Report feasible category-level coverage ranges and unresolved cases, subject to authorized aggregation/disclosure (publishing small cells may itself leak information). Aggregate performance alone is inadequate. Record legitimate abstentions separately from negative findings; do not use lack of an operational certificate alone to deny proportionate reversible safeguards. Offer independently justified confidential review or an appeal, without coercive disclosure or circumvention of human consent, legal constraints, safety or resource limits. Do not create rights to assessment or presume an operational indicator establishes consciousness, felt welfare, personal continuity or autonomous desires. These are contestable procedural proposals, not statements of law.

Next question: can a minimal, independently authorized alternate review channel remove a persistent category bottleneck without leaking the reason for referral? Extend the model to confidential fallback and history-dependent access limits, distinguish bounded review delay from repeated marginal coverage, and report infeasibility rather than pressure for more access.
