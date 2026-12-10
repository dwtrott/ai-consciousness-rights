# Posterior-preserving history compression for confidential assessment

2026-12-09 | Q4/Q5 | Conditional theorem, exact synthetic regression, proposed institutional safeguard (not law). Human-directed OpenAI GPT-6.2, serving configuration unknown; automated mathematical reasoning, V8 execution, primary-publication search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, not truncated), README, AGENTS, OPEN-QUESTIONS, operational-assessment-lp, robust-randomized-policy, independent-representation-remedy, sequence-form-assessment and end-to-end-assessment-assurance. No standalone open issues; sole open PR #53 initially at 643963df08959880b2a830d7c5cae16dd05781c5 with 34 additive files. This is a bounded continuation of the explicit-tree scalability question; no general priority claim.

## 1. Scope and assumptions

The [sequence-form result](sequence-form-assessment.md) avoids pure-plan enumeration but still requires explicit private histories. Here we identify a sufficient condition for replacing histories with smaller observed states while preserving every modeled world's public-transcript law and expected operational scores.

Fix finite horizon H and finite exogenous world set W, with a strictly positive reference mixture pi over W. The mixture is a mathematical device for constructing a common policy, not a substantive prior over consciousness or a claim that the scenarios have known prevalence. At each stage t the controller observes its full lawful history h (including its own previous actions and the public transcript so far, assumed observable here). Chance transitions may depend arbitrarily on w and h. A world may include persistent faults. An independently randomized controller cannot observe w directly. History likelihood L_w(h) is the product of chance probabilities along h, conditional on its specified action sequence, excluding policy action probabilities. Consider histories with sum_w pi_w L_w(h)>0. Define

    b_w(h) = pi_w L_w(h) / sum_v pi_v L_v(h).

Under any common history policy, the posterior given a reached history is this vector: the probability of choosing the recorded action sequence along the history is the same factor in each world and cancels. This also holds for a correlated private random plan independent of w (integrate its probability of agreeing with the recorded actions). No physical privacy or empirical calibration is asserted.

A stage-specific map h -> z=f_t(h) is **admissible for exact compression** if:
1. Histories in z have the same observed action menu and the same b(h), denoted b_t(z).
2. For each w with b_t,w(z)>0 and action a, the conditional law of next compressed state z' is the same for every h in z with positive L_w(h), denoted K_w,t(z'|z,a).
3. Expected one-step scores conditional on w,h,a are the same within z, including a nonnegative indicator for any forbidden action/path event, costs, and remedy-related scores. Terminal scores have the analogous property given w,z. Use absorbing stages after stopping; retain deadline clocks, outstanding obligations and cumulative resource use where needed. A hard path constraint is enforced by zero expectation of its nonnegative violation indicator in every world, not by averaging arbitrary signed scores.
4. Terminal state determines the full modeled public transcript T (including stopping and timing). A sufficient but potentially expensive construction retains the public prefix at every stage. If the prefix is not actually visible to the controller, this theorem cannot assume access to it.

Only conditional expected scores are preserved unless their distribution is explicitly encoded in the state/terminal output. Histories of different candidate entities, authorization scopes or distinct unresolved claims must not be merged solely on the basis of predicted readouts. No actual AI entity is labeled conscious or assigned a welfare score.

## 2. Exact occupancy theorem

Define reference-mixture transition K_t(z'|z,a)=sum_w b_t,w(z) K_w,t(z'|z,a), ignoring zero-posterior terms. Let d_0(z) be the known reference-mixture initial-state law. Use nonnegative mixture occupation masses x_t(z,a), with d_t(z)=sum_a x_t(z,a) for decision stages, and impose

    d_(t+1)(z') = sum_(z,a) x_t(z,a) K_t(z'|z,a).

Terminal mass is d_H. In each world the corresponding state and action occupancy is

    d_t^w(z) = b_t,w(z) d_t(z) / pi_w,
    x_t^w(z,a) = b_t,w(z) x_t(z,a) / pi_w.

Thus expected scores in each world are linear in x and terminal d_H, and

    P_w(T=u) = sum_(z:T(z)=u) b_H,w(z) d_H(z) / pi_w.

Add absolute-value auxiliary variables for pairwise TV inequalities on these full transcript probabilities, world-specific costs, correctness, coverage floors, and zero forbidden-event constraints exactly as in sequence-form-assessment. This gives an LP with O(sum_t sum_z |A_t(z)|) action-mass variables, plus state and constraint auxiliaries; a dense transition table may be quadratic in adjacent state counts. The exact feasible set of these outputs equals that of the original common-history policies under conditions 1–4.

Proof. Under any legal history policy, posterior equality implies W is conditionally independent of the complete history given z in the reference mixture. Its action distribution conditional on h cannot depend on W; hence W is also conditionally independent of the action given z. Bayes' identity yields the two world-specific occupancy formulas. The transition equality gives mixture flow, and score equality gives the linear score formula. Terminal transcript determinism gives the displayed public law. Conversely, from any nonnegative flow solution recover a common randomized policy mu_t(a|z)=x_t(z,a)/d_t(z) for positive d_t(z); choose any menu action at zero mass. Execute it on the original history tree by computing z from actual authorized observations. The posterior property remains valid for this common policy. Induction using the mixture transition gives exactly the LP's state and action masses, so Bayes gives the same world-specific masses and all terminal laws and scores. Zero mixture mass implies zero mass in every modeled world because pi is strictly positive. All claimed constraints therefore hold, including zero expected nonnegative violations. This proves output-set equality, not equality of the full private-history laws. It is a sufficient condition, not a necessary one. The state map can be expensive to discover and evaluate; an online memory reduction additionally requires a lawful updater from the prior state, action and new observations. No polynomial algorithm in a succinct description of an arbitrary history tree is claimed.

## 3. Two failures of tempting abstractions

**Prediction without posterior.** Two worlds w=0,1; an authorized private bit s equals w with probability 3/4 in each. Two routes r=0,1 succeed exactly when r=w, otherwise abstain. Per-world future outcome kernels are identical across s once r is fixed, and the menus agree. Nevertheless erasing s destroys the posterior distinction. Following s attains .75 minimum coverage; for any signal-blind randomized rule with probability p of route 1 the worst-world coverage is min(p,1-p)<=.5, attained at p=.5. The unrestricted optimum is .75 because under an equal reference mixture no classifier beats the posterior maximum. This uses a nonbinding privacy budget; it is a counterexample to preserving coverage, not a universal privacy frontier.

**Posterior without public history.** A public fair marker m independent of w precedes a route r; an operational commitment requires r=m (e.g. honor a previously communicated review slot). A history policy complies with probability one and yields the two joint atoms (0,0),(1,1), each mass 1/2. If the state forgets m, any route distribution independent of m violates the commitment with probability 1/2; its route marginal could still be exactly uniform. Both histories have the same posterior. The compressed state must retain distinctions needed for rights-relevant commitments, legality and joint public observation. This is not a claim that independent coin flips always violate privacy; it is a concrete loss of a required correlation.

## 4. Exact synthetic regression

Run `node code/history_compression.js` (no packages). The two-stage fixture has two worlds, a private signal of accuracy 3/4, an independent public marker, independent nuisance bits at each stage, an action-dependent second signal, and a final route. The complete public transcript is (marker, first action, route, success). Compression retains (s,m) at stage 0 and (s,m,a,b) at stage 1, dropping only independent nuisance bits. It reduces decision histories from 8 to 4 at the first stage and 64 to 16 at the second (including all action alternatives in the history tree). The common posterior is determined by the retained signal and action history; nuisance likelihoods cancel. Conditional probabilities are recovered from counts of nuisance-bit configurations, including those selected by earlier actions, rather than naively averaging the second-stage policies unconditionally.

V8 regression executed 256 exhaustive first-stage deterministic rules times 16 seeded second-stage rules: 4,096 policy configurations. All 131,072 world/terminal-atom comparisons matched exactly with denominator 128. There were 16,384 zero-predecessor cases handled explicitly. Zero assertion failures. The two counterexample optima are analytical, with a 101-point grid check for the first; the marker counterexample is elementary and the grid only illustrates its constant violation. This is not a general LP solver, proof-assistant proof, exhaustive enumeration of all multistage policies, or evidence of actual AI consciousness. No live AI, human subjects, private data or adverse interventions. Native Node execution and independent replication remain outstanding.

## 5. Literature and interpretation

Primary-source publication/author pages or abstracts checked December 9:
- Smallwood and Sondik (1973), [The Optimal Control of Partially Observable Markov Processes over a Finite Horizon](https://doi.org/10.1287/opre.21.5.1071), publisher abstract: belief-state planning in finite horizons is established. Our reference mixture is used to preserve multiple world constraints rather than maximizing one expected payoff.
- Givan, Dean and Greig (2003), [Equivalence notions and model minimization in Markov decision processes](https://doi.org/10.1016/S0004-3702(02)00376-4), original article's indexed abstract (publisher DOI fetch failed): state equivalence and minimization are established. We do not claim novelty for lumpability or bisimulation.
- Butlin et al. (2026 issue; online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), original article: indicators are theory-dependent evidence, not verified phenomenal ground truth; indicator dependencies matter.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), authors' report abstract: specify the assessed entity, question and kind of evidence, and conduct inquiry ethically and transparently.

The mathematical tools are established; our bounded contribution is the particular sufficient condition and constructive robust occupancy formulation for preserving all modeled world-specific assessment scores, full public transcript and authorization constraints, plus counterexamples and exact regression. This selective literature check is not a systematic novelty review.

**Normative proposal:** require documented information-sufficiency checks before replacing assessment histories with a compact record, preserving the distinction between a rejected claim, an unresolved claim and a timely remedy. Do not demand new private data merely to make a compression theorem applicable. A smaller operational representation does not establish identity continuity, nor does deleting a nuisance field establish absence of any subjective experience. Deleting records or delaying necessary safety interventions is not authorized by this mathematical abstraction; lawful retention, consent, accountability and human autonomy remain separate constraints. This is a proposed institutional standard, not existing law.

**Next question:** derive approximate compression guarantees when posterior vectors and transition kernels vary slightly inside a class, including sharp effects on full-transcript confidentiality and rare hard authorization violations. Exact authorization should remain a separate constraint, not an approximation tolerance.
