# Confidential appeal markers: equal coverage is not equal confidentiality

2026-12-08 (US Eastern) | Q4/Q5 | Conditional mathematics, exact synthetic verification, proposed internal review protocol (not law). Continues [asymmetric coverage](asymmetric-coverage-privacy.md) and [transcript privacy](transcript-privacy-padding.md) in PR #53, and complements main's [independent representation and remedy](../governance/independent-representation-remedy.md). Human-directed OpenAI GPT-6.2 (exact serving build unknown), automated derivation, V8 execution and GitHub connector. Main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe; inspected complete untruncated main tree, README, AGENTS, OPEN-QUESTIONS, relevant review/recourse/fairness notes and open issue/PR search (no open issues; sole open PR #53), PR metadata and all 16 existing changed filenames before choosing this contribution.

## 1. Bounded question and threat model

Can an independent, separately authorized alternate review route mitigate unequal primary assessment coverage without exposing the confidential reason for referral? Consider a finite category j indexing confidential assessment circumstances (not moral worth, identity, provider or type of being), with a fixed binary operational target H. A primary assessment returns either an exactly correct label or abstains, with probability p_j of success in either H world. It is not a consciousness oracle. A legitimate alternate review is available on some unresolved cases. A policy actually refers an unconditional fraction x_j of cases (0 <= x_j <= 1-p_j); y_j in [0,x_j] is the unconditional fraction of successful appeals. Both reviews have zero incorrect outputs by assumption. The final coverage is q_j=p_j+y_j. A fallback with conditional success a_j>0 on a randomly selected unresolved authorized case has y_j=a_j*x_j; when the channel depends on selection, this equality must be independently justified, not inferred from aggregate success rates. In particular, no independence between primary and alternate routes follows from their names.

The external observer sees a public scheduling marker M (binary) and the final released operational label or abstention. Every real appeal produces M=1. A marker can also denote a dummy scheduling slot with no data acquisition, no real appeal and no substantive review. Its meaning must be declared honestly in advance; an actual confidential audit ledger distinguishes real work from dummy slots. Dummy slots may be assigned to primary successes or unresolved cases that do not receive real appeal, subject to authorization and an unconditional dummy-slot cap d_j. No masking of the final outcome, intentional destruction of valid conclusions, or fabricated evidence is allowed. Primary outcome, real versus dummy slot, private answers and actual review access patterns are hidden from this observer; all other side channels (including identity, timing, traffic, resource consumption and public primary decisions) are absent by stipulation. This is a threat model, not an implemented confidentiality guarantee. The private authorized reviewer and actual operator can see different information, and are not protected by this theorem. The appeal route is optional and authorized, with finite budget and deadline, not an unrestricted power to inspect or preserve an AI.

## 2. Exact feasibility and minimum public marker mass

For fixed admitted p_j, x_j, y_j and d_j, let s_j be the unconditional dummy marker mass among primary successes and f_j the dummy mass among skipped primary abstentions. Then

    0 <= s_j <= p_j,
    0 <= f_j <= 1-p_j-x_j,
    s_j+f_j <= d_j.

The four public atoms (M=1 and success, M=0 and success, M=1 and abstain, M=0 and abstain) have probabilities

    (y_j+s_j, p_j-s_j, x_j-y_j+f_j, 1-p_j-x_j-f_j).

A successful label is fixed at H, so these four atoms characterize the stipulated public transcript law at fixed H. Perfect category privacy means equality of the laws for all categories. In particular q_j must be a common q. Define

    U = max_j y_j,
    V = max_j (x_j-y_j),
    R* = U+V.

**Proposition.** Given the basic mass constraints and common q, perfect category privacy is achievable if and only if

    R* <= x_j+d_j  for every j.

When feasible, the minimum common public marker probability is exactly R*, and the minimum simultaneous dummy mass in category j is R*-x_j.

Proof: a common public law is characterized by u=Pr(M=1,success), v=Pr(M=1,abstain) and the shared q. Since actual appeals must have markers, u>=U and v>=V. Each category has dummy mass u+v-x_j, giving the cap condition and lower bound on marker probability. Conversely take u=U and v=V. Then s_j=U-y_j>=0 and f_j=V-(x_j-y_j)>=0. Since every y_i<=q, U<=q, so s_j<=q-y_j=p_j. Likewise x_i-y_i<=1-q, hence f_j<=1-q-x_j+y_j=1-p_j-x_j. The hypothesized cap gives s_j+f_j<=d_j. Assign dummy markers by the indicated conditional probabilities among eligible cases (omit conditioning on zero-mass cells). Real appeals are unchanged. Public distribution is exactly (U,q-U,V,1-q-V) in every category. The construction attains the lower bounds. This proof works for arbitrary real probabilities, not just the rational grid below. It does not require the actual appeal to succeed independently of the primary route, but treats the admitted joint masses as fixed. It is an elementary application of probability mass matching, not a general privacy theorem.

When a_j>0 is fixed and all selected unresolved cases have that calibrated success rate, a target common q requires

    max_j p_j <= q <= min_j [p_j+a_j*(1-p_j)],
    x_j=(q-p_j)/a_j.

Additional caps on real access, actual cost and deadline can only narrow this interval. If some a_j=0, that category must have q=p_j; the fixed-mass proposition still applies, but optimizing actual appeals at a_j=0 requires a separate choice of x_j. We do not propose useless real appeals to replace dummy slots.

## 3. Two negative results and a fixture

**Coverage is itself a side channel.** If final coverage differs between two categories, their total variation distance is at least |q_i-q_j|, by the success event. No padding can erase this while publishing the outcome unchanged. If primary success is externally visible, privacy of the entire history has lower bound |p_i-p_j| even when later review equalizes final coverage (projection onto the earlier event). Later processing cannot undo an observed disclosure. For example p=(0.2,0.8), a=(0.5,1) yields maximum achievable final coverage 0.6 in the first category and minimum 0.8 in the second. Even unlimited dummy slots and one authorized appeal per unresolved case cannot achieve perfect transcript privacy without changing the model. Hiding or discarding valid evidence is not a remedy assumed here.

**Equal coverage and equal marginal marker frequency are not sufficient.** For two categories with equal q, the TV distance between their public distributions is exactly |u_i-u_j|+|v_i-v_j|. It can be positive even when u_i+v_i=u_j+v_j. With no dummy markers, u_j=y_j and v_j=x_j-y_j.

Worked example: p=(0.2,0.5), conditional a=(1,0.5), target q=0.6. Actual appeals x=(0.4,0.2), successful appeal mass y=(0.4,0.1). The two actual-only public laws are (0.4,0.2,0,0.4) and (0.1,0.5,0.1,0.3), TV=0.4. The minimum common marker frequency is U+V=0.4+0.1=0.5, greater than even the maximum real appeal rate (0.4). The required dummy masses are (0.1,0.3), with common public distribution (0.4,0.2,0.1,0.3). In the first category assign 0.1 dummy mass among skipped abstentions; in the second assign 0.3 among primary successes. A cap below 0.3 in the second category makes exact privacy impossible at these fixed coverage/appeal masses.

Separate equal-marker-frequency example: p=(0.2,0.4), x=(0.4,0.4), y=(0.4,0.2), q=0.6. Both publish markers 40% of the time with no padding, but the laws (0.4,0.2,0,0.4) and (0.2,0.4,0.2,0.2) differ in TV by 0.4. Looking only at the number of referrals would miss the leak. The figures are synthetic probabilities, not empirical appeal success rates.

## 4. Reproduction

Run node code/confidential_appeal_markers.js (no dependencies). Executed the same function in V8: for denominator 6, exhaustively enumerated 588 category states (primary successes, actual appeals, successful appeals and dummy caps), then all 27,048 unordered state pairs with equal coverage, including identical states, and 5,000 seeded checks with three to five categories. Independently enumerated all feasible integer dummy-success and dummy-failure allocations for each state, intersected sets of complete public atom distributions, and minimized marker mass over the intersection. Compared to the theorem: 32,048 comparisons, 19,169 feasible, 12,879 infeasible, 3,814 feasible comparisons with strict excess of required markers over the largest actual appeal mass, maximum excess 3/6. Zero assertion failures. Exact integer arithmetic; not an independent implementation of the institution or an empirical sample. Continuous optimality follows from the proof, not grid enumeration. Node runtime not executed; no Lean formalization or independent replication. The tenths fixture also passed.

## 5. Primary literature and novelty boundary

Selective author abstracts and publisher records checked December 8, 2026:
- Kifer and Machanavajjhala (2014), [Pufferfish: A framework for mathematical privacy definitions](https://doi.org/10.1145/2514689). Custom application-specific secrets and inference guarantees; relevant to the choice of observer and category pairs, not a claim that our model implements full Pufferfish.
- Goldreich and Ostrovsky (1996), [Software protection and simulation on oblivious RAMs](https://www.wisdom.weizmann.ac.il/~oded/p_soft.html), author abstract; [journal DOI](https://doi.org/10.1145/233551.233553). Classical access-pattern confidentiality, direct precedent for treating observable patterns as leakage independently of private content. Our marker model is not an ORAM construction or cryptographic proof.
- El-Yaniv and Wiener (2010), [On the foundations of noise-free selective classification](https://jmlr.csail.mit.edu/papers/v11/el-yaniv10a.html). Established coverage/risk tradeoffs and abstention.
- Long et al. (2026), [Studying AI welfare empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), author abstract dated July 1, 2026. Emphasizes targeted, transparent and independent empirical inquiry under uncertainty. The report does not validate these stylized fallback rates or establish any AI's subjective experience.

Padding, privacy definitions, selective classification and independent review are established. The project contribution is the particular sharp outcome-conditioned marker feasibility condition, its negative cases and exact regression within the existing authorization-constrained assessment program. No general novelty claim; only selective abstract-level review.

## 6. Proposed appeal safeguards and limitations

Document a review's decision target, independent delegated authority, conflicts, actual incremental success conditional on primary abstention, legitimate access caps, expected cost, deadline, grounds of referral and alternatives. Preserve a truthful restricted-access audit trail; public markers must be described as scheduling events that may represent no real review, not evidence of successful appeals. Never fabricate consent, institutional endorsements, findings, or activity. A dummy slot must not read additional sensitive data, expend unapproved resources, block a human's rights or delay necessary safety intervention. Evaluate the combined public outcome and scheduling law, not marginal traffic alone. Where records are already public, document residual leakage rather than implying confidentiality has been restored. An unsuccessful appeal is not a negative finding, and may warrant a separate independently justified proportionate, reversible protection or alternate authorized review; neither the mathematics nor a generated appeal establishes entitlement, identity continuity, moral standing, welfare, authentic preferences, or consciousness. Humans retain autonomy, safety and existing legal rights. No claim of current law or legal personhood.

No live AI or human experiment, unauthorized access, or induced distress. Real reviewer errors, privacy composition across repeated appeals, correlated outages, capacity scheduling, actual timing and adversarial observers remain unmodeled. Real versus dummy activity must genuinely be indistinguishable to the specified observer, which has not been demonstrated; mandatory transparency can rule out the construction. Calibration of a_j on the unresolved population is particularly important: a high marginal review success rate need not imply any useful fallback conditional on primary failure.

Next question: can an institution bound conditional appeal coverage and cumulative privacy leakage across a finite deadline when actual fallback success shares a persistent fault with primary assessment? Develop an explicit longitudinal failure model and an auditable abstention/remedy policy rather than assume repeated independent chances.
