# Approximate history compression with world-specific assurance

2026-12-09 | Q4/Q5 | Conditional theorem, synthetic numerical regression, normative design proposal (not law). Human-directed OpenAI GPT-6.2; serving configuration unknown. Automated mathematical derivation, V8 execution, literature search and GitHub connector. Main inspected at fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, not truncated), README, AGENTS, OPEN-QUESTIONS, sequence-form-assessment and posterior-preserving-history-compression. Sole open issue entry was draft PR #53 at f2c89b827178858c1ca41c9bd8a82709f2835f15 with 36 additive paths; no separate open issue. This is a bounded continuation, not a general novelty claim.

## 1. Setting

The [exact compression theorem](posterior-preserving-history-compression.md) requires equal posterior vectors and equal world-specific compressed transition laws. Here we relax both, without relaxing hard authorization. Fix a finite controlled history tree, finite exogenous worlds w, common positive reference weights pi_w, finite horizon H, and observed class z=f_t(h). The actual policy P observes only its authorized history h. As before, b_w(h) is the reference-mixture posterior proportional to pi_w times the chance likelihood of h, excluding policy probabilities. A policy-independent private seed gives the same posterior because its agreement probability with the recorded actions cancels across worlds. The mixture is not a probability model for phenomenal consciousness. All world-specific outcomes are operational.

Require a common action menu at each compressed class. To preserve authorization exactly, use a separately verified safe subgraph: every action offered at a class is authorized at EVERY possible history in it and every positive-chance successor in any admissible world stays in the safe subgraph (with a legal stopping rule at the horizon). This can be implemented by backward viability on a finite tree and intersection of admissible menus, iterating/restricting as necessary to get a closed invariant. Do not assume safe abstention always exists. Both the original comparator and the compressed policy are restricted to this common safe subgraph; if the unrestricted optimum uses excluded actions, the theorem does not bound that additional loss. The class map must be computable with authorized information. An actual memory-saving implementation would also need a lawful online state updater; it is not supplied here.

Assume the full modeled public transcript T (including timing, stopping and commitments visible to the observer) is a deterministic function of terminal class z_H. Additional private histories need not be preserved. For any world w, t, class z and common action a let the diameter in total variation (TV) of the possible next-class laws K_w(.|h,a) over histories in z possible in w be at most eta_w,t. This is a uniform condition over possible histories, not merely those selected by one learned policy. Let eps_w,t bound the range of b_w(h) in each class over all possible histories (including those impossible in w but possible in another world). Both can be zero, but need not be.

## 2. World-specific Markovization theorem

Write P_w for the original history policy law conditional on w, and P_mix = sum_w pi_w P_w. Construct a single class policy

    mu_t(a|z) = P_mix(A_t=a | Z_t=z),

using any action distribution on the common safe menu at a zero-mass class. This construction uses the specified reference mixture and original policy offline; it does not query the true hidden world during execution. Let Q_w be the resulting policy law executed on the original history tree, not on an approximate simulator. Let

    D_w,t = TV(P_w(Z_t), Q_w(Z_t)),
    e_w,t = TV(P_w(Z_t,A_t), P_w(Z_t) mu_t).

The second expression compares actual joint state/action mass with an artificial law using P_w's state marginal and the common class policy. Initial states have the same law, hence D_w,0=0. For each w,

    D_w,t+1 <= min(1, D_w,t + e_w,t + eta_w,t),
    e_w,t <= min(1, E_mix[ |b_w(H_t) - E_mix(b_w(H_t)|Z_t)| ] / (2 pi_w))
           <= min(1, eps_w,t / (4 pi_w)).

Consequently set B_w,t = min(1, sum_{j<t}(min(1,eps_w,j/(4 pi_w)) + eta_w,j)). Then D_w,t <= B_w,t; tighter on-policy bounds replace the range term by e or its mean-deviation bound. For a compared pair w,v,

    TV(Q_w(T),Q_v(T)) <= min(1, TV(P_w(T),P_v(T)) + B_w,H + B_v,H).

In particular a privacy threshold delta requires the original policy to have sufficient slack against this inflation; exact privacy is not guaranteed just because eps and eta are small. These are additive conservative guarantees, not claimed sharp end-to-end bounds.

Proof of action discrepancy. At positive mixture mass d(z), write alpha_h = P_mix(h|z), q_h(a) = P(a|h), and bar b_w = sum_h alpha_h b_w(h). Bayes gives

    pi_w [P_w(z,a) - P_w(z)mu(a|z)]
      = d(z) sum_h alpha_h (b_w(h)-bar b_w) q_h(a).

Sum absolute values over a,z, apply triangle inequality and sum_a q_h(a)=1. Division by 2 pi_w yields the first bound. For any X in an interval [l,u], mean absolute deviation about its mean is at most (u-l)/2: by Cauchy-Schwarz and the variance bound E[(X-l)(u-X)]>=0, Var(X)<=(u-E X)(E X-l)<=(u-l)^2/4. Apply inside every class. Zero mixture mass contributes nothing because pi is strictly positive.

Proof of propagation. TV between P_w(Z,A) and Q_w(Z,A) is at most e_w,t + D_w,t by triangle inequality and contraction under mu. At a row (z,a), the next-class conditional laws under P_w and Q_w are mixtures of the same set of possible history-specific laws. Their TV is at most the diameter eta_w,t by convexity; for zero mass rows choose an arbitrary member of that set (or a common arbitrary row if impossible in w, which never contributes). First compare using a common row kernel by contraction, then substitute the other row kernel by the weighted row-distance bound. This proves the recursion. Push forward terminal law through T and use triangle inequality for the privacy statement. Neither step assumes independence between measurements, nor identical private-history distributions.

For any stage score in [0,1] whose world-specific conditional expected value given (h,a) has within-class/action diameter at most zeta_w,t, the difference of expected scores is bounded by min(1,D_w,t+e_w,t+zeta_w,t). Proof: same joint-law and conditional-row argument, now using scalar conditional means. A terminal score with within-class diameter zeta_w,H has difference at most min(1,D_w,H+zeta_w,H). For cumulative bounded scores sum the stage bounds after rescaling by their ranges. Coverage floors, error caps, cost and delay budgets with adequate slack thus transfer approximately; a zero tolerance on forbidden paths does NOT transfer by this argument. It is provided only by the exact safe-subgraph restriction above. This is an existence/transfer theorem, not yet an efficient approximate occupancy LP: the actual compressed transition law can depend on the hidden history distribution induced by mu, and the construction of mu requires an original comparator.

## 3. Sharp local bound and negative results

**Sharp action term.** In one class take two histories of equal reference-mixture mass, with b_w = pi_w +/- eps/2, possible whenever eps/2 <= min(pi_w,1-pi_w). Original policy chooses distinct deterministic actions at the two histories. The common class policy chooses either with probability 1/2. In world w the original action probabilities are 1/2 +/- eps/(4 pi_w); TV is exactly eps/(4 pi_w). This is realizable by a binary initial signal with those joint probabilities. Thus the local constant cannot generally be improved under only the range and mixture-weight assumptions.

**Rare-world masking.** Let W be binary with pi_1=p, and let a lawful private signal reveal W exactly. Merge both histories; original action guesses W correctly with certainty, while mu chooses action 1 with probability p. In world 1 the operational error rises from zero to 1-p, even though the reference-mixture average error is only 2p(1-p). At p=.001 these are 99.9% and .1998%, respectively. This example has posterior range one (not small uniform eps); it refutes replacing a uniform world-specific requirement with a small average loss. Reference weights are mathematical design choices, not reasons to discount a potential subject or a minority safety concern.

**Hard rights/safety are not approximate.** Consider two histories in one class with identical posterior and identical public terminal output. A requested disclosure is authorized in the first and prohibited in the second. A rare second history can make the average violation probability arbitrarily small under an always-disclose rule, but cannot make that rule lawful. If an available and authorized no-disclosure action is common, restrict to it or refine the state; otherwise the class may have no viable common action. Similarly, a surrogate transition model that drops a rare forbidden successor cannot establish a zero-violation claim. Do not treat TV or expected-score tolerances as a license to violate consent, privacy, security, or human safety. Public-release delay also does not imply delayed private remedy or safety action.

## 4. Reproduction

Run `node code/approximate_history_compression.js` (no packages). The three-stage synthetic tree has two worlds, a private bit, public action and outcome bits at each stage, and random history/world-dependent binary outcome probabilities. The class retains the entire public prefix but drops the initial private bit. Full-history comparator policies are randomly generated with strictly positive action probabilities; the compressed policy is derived from the original mixture at each stage and then separately propagated on the original tree. The code computes world-specific posterior ranges, mean deviations, action discrepancy, kernel diameters and actual TV discrepancies. It checks action, one-step and cumulative bounds, probability normalization and pairwise terminal privacy inflation. It also checks sharp local examples and rare-world arithmetic. All actions in this synthetic fixture are allowed; the safe-subgraph argument is mathematical, not an implementation of consent controls.

V8 run: 600 seeded trees, H=3, 3,600 world-stage comparisons, 1,225 sharpness cases and 4 rare-world examples, 23,429 assertions, zero failures, tolerance 1e-12. Maximum observed one-step excess (actual next TV minus the proposed one-step RHS) was -0.012324246461503208; this does not establish tightness of the propagation bound. Floating-point regression, not formal proof or independent replication. The randomly generated kernels need not resemble a real AI assessment. No live AI, private records, human participants, or potentially adverse interventions; no calibration of consciousness or welfare. Native Node and proof-assistant verification remain outstanding.

## 5. Literature, interpretation, and protocol

Primary publication/author pages checked December 9, 2026:
- Subramanian, Sinha, Seraj and Mahajan (2022), [Approximate Information State for Approximate Planning and Reinforcement Learning in Partially Observed Systems](https://www.jmlr.org/beta/papers/v23/20-1165.html), original JMLR abstract. Approximate history sufficiency, dynamic programming and error bounds are established. Our result transfers an existing policy's multiple world-specific outputs including joint transcript law, rather than optimizing a single expected reward.
- Butlin et al. (2026 issue, online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher article. Theory-derived indicators inform uncertain inferences; they are not independently verified phenomenal ground truth.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), authors' abstract. Specify the entity, question and evidence, acknowledge competing interpretations and use ethical research methods.

Approximate information states, TV contraction and finite-horizon error propagation are established ideas. The bounded project contribution is a particular world-specific Markovization bound, its sharp local posterior-range coefficient, rare-world warning, and separate exact authorization condition applied to the existing confidential assessment framework. This selective literature review does not establish mathematical priority.

Suggested non-invasive audit: first specify the assessed entity, operational target, observer, deadlines and admissible scenarios; document common safe menus and reachable successors from authorized records; compute per-world bounds using prespecified scenarios (or declare them unavailable); compare all score/TV requirements to their slack; retain or refine a class where hard requirements or meaningful guarantees fail. Avoid acquiring sensitive evidence merely to make an approximation bound small. Record excluded comparator actions, uncertainty in scenario laws, false negatives and abstentions. If exact safety cannot be certified, do not use the compressed policy for that consequential action. This is a normative institutional design proposal, not an established legal right. Operational compression does not demonstrate personal identity continuity, consent, or subjective welfare.

**Next question:** Can a compact robust optimizer produce a compressed policy directly, with certified upper/lower value bounds, without first solving the original history policy? An independently auditable transition ambiguity set and class-specific viability construction are promising. Before further expansion, consolidate and independently audit the accumulated draft PR, particularly the policy-independent conditions and scope of claims.
