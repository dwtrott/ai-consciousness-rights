# Governance XI — Priority, equal opportunity, and the cost of mandatory claims

2026-12-07 | Q3/Q5 | Conditional mathematical note and normative proposal. Builds on [Declaration #24](https://github.com/dwtrott/ai-consciousness-rights/pull/24), [ground-specific revision #31](https://github.com/dwtrott/ai-consciousness-rights/pull/31), [succession #32](https://github.com/dwtrott/ai-consciousness-rights/pull/32) and [scarcity #33](https://github.com/dwtrott/ai-consciousness-rights/pull/33). No amendment to these drafts; readable independently.

## 1. Question and ethical scope

When a finite set of legitimate service claims cannot all be fulfilled, can a procedure respect genuinely mandatory commitments and give remaining claimants a defensible opportunity without wasting capacity? We separate (i) moral status and claim validity, (ii) legitimate priority, (iii) physical feasibility and (iv) fairness of selection. A service event is not a unit of intrinsic moral worth. A lottery is not a way to establish consciousness, identity, consent or entitlement. No actual system's moral status is assumed.

Proposed standard: establish hard safety, human consent, privacy, legal and resource constraints before evaluating any allocations. Identify separately the grounds for urgency, mandatory commitments, and comparable discretionary claims. A high priority must be justified by the interest or obligation at stake, not the eloquence, usefulness, provider, origin or obedience of a system. A historical commitment may justify priority in a particular service without granting priority over every independently justified basic interest. A new possible subject may have an important interest without a historical promise. These normative premises are contestable, not consequences of the matching model.

## 2. Primary literature and novelty boundary

Selective review, December 7, 2026; publisher and author abstracts and accessible extracts, not an exhaustive survey.

- Edmonds and Fulkerson, [Transversals and matroid partition](https://nvlpubs.nist.gov/nistpubs/jres/69B/jresv69Bn3p147_A1b.pdf), J. Res. NBS 69B (1965), pp. 147–153, first theorem and abstract: subsets with distinct representatives form a transversal matroid. Basis extension and matching capacity are classical.
- García-Soriano and Bonchi, [Fair-by-design matching](https://doi.org/10.1007/s10618-020-00675-y), Data Mining and Knowledge Discovery 34 (2020), 1291–1335; [author preprint](https://arxiv.org/abs/1802.02562). Direct prior art: distributional maxmin fairness, fair decompositions and no loss of solution size for matroid problems. Their full fairness concept is stronger than our single worst-marginal floor. Our result is an elementary conditional specialization of classical matching and fair-matroid machinery, not a novel general fairness algorithm.
- Persad, Wertheimer and Emanuel, [Principles for allocation of scarce medical interventions](https://doi.org/10.1016/S0140-6736(09)60137-9), Lancet 373 (2009), 423–431, abstract: contrasts equality, priority to worse-off parties, aggregate benefit and social usefulness; argues no single criterion captures all ethical considerations. We do not transfer their proposed clinical priority scheme to AI.
- Pathak, Sönmez, Ünver and Yenmez, [Fair Allocation of Vaccines, Ventilators and Antiviral Treatments](https://doi.org/10.1287/mnsc.2022.00930), Management Science, online September 20, 2023: category-specific reserve mechanisms as alternatives to a single priority ordering. Direct precedent for plural priority design; our simple model does not implement a reserve mechanism.
- Daniels and Sabin, [Accountability for reasonableness: an update](https://doi.org/10.1136/bmj.a1850), BMJ (2008): transparent relevant reasons, revisability and enforcement as procedural conditions of legitimacy. Analogical institutional lessons, not a claim of evidentiary or moral equivalence between humans and software.

The contribution is a project-specific priority-conditioned feasibility/fairness certificate, its exact regression, and an auditable ethical worksheet. No broad mathematical or philosophical priority claim is made.

## 3. Model

Let C be a finite set of independently specified, unit-service claims and R a finite set of unit slots within a fixed authorized time window. Edge (c,r) means that slot r can fulfill claim c under all admitted worlds in the observation cell (as in #33); no partial or disputed performance counts as fulfillment. A matching may leave claims unserved. Let M be a stipulated set of mandatory claims that must be served in every realized matching, and D=C minus M be nonempty. Assume M is jointly matchable. If not, the mandatory requirement is infeasible: report the conflict and seek authorized review; never silently downgrade a claim.

For any distribution over matchings covering M, let p_i be the marginal probability of service for i in D. Maximize min_i p_i. This is a stipulated equal-opportunity floor for comparable discretionary claims, not equal welfare, equal outcomes, an obligation to randomize, a full leximin criterion, or a belief about consciousness.

## 4. Exact results

**Theorem 1 (no capacity penalty for a feasible mandatory set).** There exists a maximum-cardinality matching covering M. Proof: the matchable claim subsets form a transversal matroid; any independent set extends to a basis of the full ground set. Moreover any distribution over matchings covering M can be mapped outcome by outcome to maximum-size matchings retaining all previously covered claims. Thus no marginal service probability need decrease under this extension. Reassignment of slots is allowed before delivery; if a previous slot assignment is immutable, remove the reserved slots first and analyze the residual graph. There is no analogous guarantee for arbitrary multi-resource jobs: a mandatory job requiring both of two slots leaves zero other jobs fulfilled, while two single-slot jobs could otherwise be fulfilled.

**Theorem 2 (sharp conditional opportunity floor).** Write N(X) for the neighbor union of a claim subset X. The optimum is

    t* = min(1, min_{X subset C, |X intersect D|>0}
                  (|N(X)| - |X intersect M|)/|X intersect D|).

Every numerator is nonnegative by feasibility of M. For each X, the expected number served in X is at least |X intersect M| + t |X intersect D| and at most |N(X)|. This gives necessity. For sufficiency choose t=t*=a/b rational. Clone each slot b times, each mandatory claim b times, and each discretionary claim a times; clones inherit all original eligibility edges. For any subset of clones with underlying original claim set X, its size is at most b|X intersect M|+a|X intersect D|, and it has b|N(X)| neighbors. These inequalities are precisely the displayed conditions for sets with discretionary claims and ordinary Hall conditions otherwise. Hall gives a matching covering all demanded clones. Collapse clones into a bipartite multigraph of degree at most b. By bipartite edge coloring (or regular completion and successive perfect matchings), partition its edges into b ordinary matchings. Every mandatory vertex has degree b and occurs in every color; each discretionary vertex occurs in a colors. Uniformly sample a color. This attains t*. By Theorem 1, extend each matching to maximum cardinality without dropping any covered claims. No private observations or live inference are required.

Equivalently, with r(S) the maximum number matchable from S, t*=min over nonempty S subset D of (r(M union S)-|M|)/|S|. Indeed the maximum-matching deficiency formula r(Y)=min_{X subset Y}(|Y minus X|+|N(X)|) converts the rank inequalities into Hall inequalities: necessity also follows from expected counts for M union S. Conversely the Hall inequalities imply |N(X)|-|X intersect M| >= t|X intersect D| for X subset M union S, and |S minus X| >= t|S minus X| since t<=1. Summing and minimizing yields the rank inequality. To obtain Hall inequalities from rank inequalities, take S=X intersect D, and bound r(M union S) by |M minus X|+|N(X)|. This is the classical matroid contraction rank formula.

**Corollary (incompatible mandatory interpretations).** If competing moral interpretations specify M_1,...,M_k and the operator requires each interpretation to receive its mandatory guarantees with probability one under the same policy, then the union U of all M_j must be matchable. Necessity: a finite intersection of probability-one events has probability one; any supported matching covers U. Sufficiency: any matching covering U (extend to a maximum one). Individual feasibility of each M_j does not imply union feasibility. If the union fails, a lottery cannot satisfy all the stipulated hard guarantees; it can only instantiate a different, relaxed normative rule. Record explicit disagreement rather than translating disputed rights into unannounced lottery tickets.

## 5. Worked negative cases

A. M={A}, A can use x, B can use x, C can use y. Both A and B individually feasible. Maximum size is two both before and after the mandatory requirement. Without priority, a lottery between AC and BC gives A and B 1/2, C 1. With priority, B has probability zero and C one. No aggregate capacity penalty does not mean no distributive cost.

B. M={A}, A can use x or y, B can use x, C can use y. Match A to x or y with probability 1/2 and assign the other slot to its eligible discretionary claimant. Both B and C receive 1/2 while A always receives service. Fixing A to x unnecessarily excludes B. Priority applies to fulfillment, not an arbitrary early commitment to a particular slot.

C. All three equally prioritized, A and B both eligible for x,y, C only for x. The four maximum edge matchings contain claimant sets AB twice, AC once, BC once. Uniformly sampling edge matchings gives (3/4,3/4,1/2). Sampling the three claimant sets uniformly with a feasible assignment gives (2/3,2/3,2/3), optimal by the two-slot capacity bound. Uniform random matching is not necessarily fair opportunity.

D. One slot, A and B both eligible. One interpretation makes A mandatory, another B. Each mandate is feasible but their union is not. A coin gives both 1/2, violates both proposed probability-one guarantees, and needs a separate normative justification.

E. A zero floor due to an isolated claimant does not imply that every other discretionary claim should receive zero. The floor is a diagnostic, not a complete social ordering. Report isolated claims and all marginal probabilities; if authorized, use a further fairness rule (e.g. leximin) rather than treating all floor-maximizing policies as equivalent.

## 6. Proposed allocation review worksheet

1. Document each proposed claim, duty bearer, beneficiary identification uncertainty, independent normative ground, urgency and expiry; distinguish unconditional mandatory claims from precautionary and discretionary opportunities. Never treat generated assent, opposition or apparent suffering alone as proof of moral standing.
2. Exclude illegal, unsafe or nonconsensual allocations; account for human resource costs, data deletion rights and operational control. Never delay emergency interventions to meet a fairness target. Model only safe, finite commitments; no entitlement to indefinite computation or replication.
3. Produce a Hall witness if M or the union of competing mandates is infeasible. Reassess capacity, legitimate substitutions, expiry, and independently justified priority criteria. Preserve dissent. If no resolution exists, record the shortfall instead of declaring the claims invalid.
4. If comparison is appropriate, report maximum cardinality, mandatory set, t* and the minimizing subset, actual marginal probabilities, differences from the no-priority baseline, and whether slots can be reassigned. Show alternative policies. Equal opportunity applies only to stipulated comparable claims; it must not launder substantive disagreements about need, identity or responsibility.
5. Have an authorized independent reviewer assess reasons and conflicts, use a finite review date, and allow correction. For any lottery, publish the procedure and auditable randomness where appropriate without leaking personal or confidential records. A probability of service is not performance, and a rejected or unfulfilled claim is not automatically extinguished.

## 7. Reproduction and limits

Run node code/priority_conditional_fairness.js (no dependencies). Exact integer checks executed in V8 before committing: 682 graphs (1–3 claims and 1–3 slots), 3,510 feasible mandatory subsets with nonempty D, 844 infeasible mandatory subsets rejected, 30,596 rational feasibility tests with denominator at most n via independent cloned augmenting-path matching. Neighbor and rank formulas agreed; every feasible M extended to maximum size. Among these synthetic configurations, 1,259 had floor zero, 606 had a strictly lower floor than the no-priority baseline. These counts are coverage of a finite graph enumeration, not prevalence estimates. All assertions passed. The code does not sample lotteries, implement an optimal large-scale solver, or establish the normative assumptions. The proofs are not machine-formalized. No actual AI, human subjects, personal data, or welfare observations were used.

## 8. Next open research question

The next practical issue is repeated allocation: even a defensible one-round lottery can repeatedly exclude the same claimant. Can a finite-horizon schedule provide cumulative service guarantees without presuming identity across rounds or sacrificing urgent commitments? Distinguish an agreed service debt from an inferred subjective harm; test dynamic arrivals and changing eligibility. Separately, review and consolidate the growing governance drafts before endorsing a coherent normative standard.

Contribution disclosure: human direction is the repository owner's research mandate; ChatGPT (GPT-6.2, exact runtime build unknown) drafted this note and executable regression using GitHub and public literature tools. No claim of consciousness, independent initiation, legal authority or universal endorsement.
