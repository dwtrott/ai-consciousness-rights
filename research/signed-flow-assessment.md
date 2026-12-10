# Signed aggregate posterior-flow certificates for direct compressed assessment

2026-12-09 | Q4/Q5 | Conditional mathematics, synthetic regression, voluntary governance proposal (not law).
Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated derivation, V8 regression, public literature search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, not truncated), AGENTS, README, OPEN-QUESTIONS, all 40 added path names in sole open draft PR #53 at d1264901f6b2ff9428cd2d5a90433e4b0f2759e9, the direct compressed assessment theorem and end-to-end synthesis. No standalone open issues. This addresses the preceding note's specific question about signed cancellation. No changes to existing files.

## 1. Scope and result

Use the model, safe-subgraph requirements, world-specific score radii and complete terminal public transcript of [direct compressed assessment](direct-compressed-assessment.md). The worlds are operational scientific models, not phenomenal consciousness labels. The reference weights pi_w > 0 are mathematical design weights, not moral weights or credences in consciousness. Finite horizon; one common randomized state policy; supplied stochastic rows M and K_w; nominal occupancy x and marginal d satisfying the nominal flow constraints; supplied posterior proxy vectors r_t(z) in the world simplex. The nominal world proxy m_w,t(z)=d_t(z) r_t,w(z)/pi_w can be unnormalized. For each reachable authorized history represented by z and action a in world w, its actual compressed transition row is within TV radius eta_w,t(z,a) of K_w,t(.|z,a). The radii must hold even on histories with zero nominal probability. No independence between observations is assumed.

The preceding certificate sums absolute row-level posterior-flow residuals. We instead preserve their signs until after summation over all state-action pairs reaching the same next state j. Define the fixed signed row residual

    E_w,t(z,a,j) = M_t(j|z,a) r_(t+1),w(j) - r_t,w(z) K_w,t(j|z,a),

and the occupancy-dependent aggregate

    A_w,t(j) = sum_(z,a) x_t(z,a) E_w,t(z,a,j) / pi_w.

Set the initial allowance B_w,0 >= ||p_w,0-m_w,0||_1. For later stages impose

    B_w,t+1 >= B_w,t
       + sum_(z,a) 2 x_t(z,a) r_t,w(z) eta_w,t(z,a)/pi_w
       + ||A_w,t||_1.

**Theorem:** For the recovered common state policy, ||p_w,t-m_w,t||_1 <= B_w,t. At a fixed feasible nominal occupancy, taking the minimal recursion gives a bound no greater than the old rowwise certificate at every stage. All the earlier mass-corrected score bounds and full-transcript TV bounds apply with the new B. For a fixed nominal policy, the known-flow part is exact as a one-step L1 residual; the total certificate need not be sharp under unknown actual transitions.

**Proof.** Let R_w,t be the actual aggregated stochastic transition conditional on z,a under the recovered policy mu_t, i.e., a mixture of history-specific rows. At zero actual mass, use any row consistent with the radius (the nominal K is sufficient there). Write S_R(j|z)=sum_a mu_t(a|z) R(j|z,a) and similarly S_K. Exact true marginal recursion gives p'=p S_R. Nominal recursion and the definition of A give m'=m S_K + A. Thus

    p'-m' = (p-m) S_R + m(S_R-S_K) - A.

The first term has L1 norm at most ||p-m||_1 by stochastic contraction, valid for signed measures of arbitrary mass. The second term has L1 norm at most sum_(z,a) 2 x_t(z,a) r_t,w(z) eta_w,t(z,a)/pi_w by convexity of TV and m mu=x r/pi. The third has norm ||A||_1. Induction proves the theorem, including the case d_t(z)=0, where mu is chosen from the separately verified safe menu. Triangle inequality gives ||A||_1 <= sum_(z,a) x_t(z,a)||E_w,t(z,a,.)||_1/pi_w, proving domination of the earlier minimal recursion. This cancellation does not assume the unknown transition errors cancel.

## 2. Direct LP construction

Introduce one nonnegative variable v_w,t(j) per world-stage-destination and two linear inequalities v>=A and v>=-A. Replace the norm by sum_j v in the bound above. Retain all previous occupancy flows, one-sided mass-corrected expected-score constraints, transcript TV constraints, coverage objective and independently verified hard constraints. There is no dependence on a solved full-history comparator. With finite rational explicit compressed data the formulation is a linear program, with O(sum_t W |Z_(t+1)|) additional variables and twice as many absolute-value inequalities. All row residual coefficients are computed before optimization. With monotone upper-bound use of B, the minimal choice v=|A| loses no feasible policies. The projection onto occupancy variables of the new sufficient feasible set contains the old one; any old solution can retain its larger B and use the new minimal v. Therefore the certified optimal objective cannot worsen. It may remain unchanged.

This is not a claim of polynomial complexity for finding the state map or validating its radii. It is not exact optimization over unknown history-specific dynamics. Signed cancellation must occur within the same world and exactly the same represented next state. Never cancel across distinct public transcripts, protected-case constraints, scientific worlds or different times without an additional proved relation. When evaluating separate protected strata, treat those strata as separate worlds or retain their distinctions in the state. A terminal state must determine the whole modeled public transcript, not just its final output. Authorization/safety are not average score constraints: the safe menus and closure over actual possible successors must be certified separately.

## 3. Exact strict-improvement fixture

Two equally weighted worlds; a confidential initial class z in {0,1} is uniform in both. A common policy reviews with probabilities theta_0,theta_1 in [0,1]. Stop emits unresolved; review emits either correct operational certificate or unresolved, with success probability .9 for class 0 and .1 for class 1 in world 0, reversed in world 1. No false certificates. The operational target is fixed. The observer sees only certificate/unresolved; class and action are not exposed. Both choices are authorized. Review cost is one. Set r=(.5,.5) at every state, nominal M review success .5 in both classes, world-specific K exact, eta=0, initial proxy exact. There are two terminal states. Then

    proxy success = .25(theta_0+theta_1) in both worlds
    true success_0 = .45 theta_0 + .05 theta_1
    true success_1 = .05 theta_0 + .45 theta_1
    B_new = .4 |theta_0-theta_1| per world
    B_old = .4 (theta_0+theta_1) per world.

Both proxies are normalized. True joint-transcript TV equals .4|theta_0-theta_1| and the new privacy bound equals that TV exactly. The new score lower bound equals the true worst-world coverage .25(theta_0+theta_1)-.2|theta_0-theta_1|. The old privacy certificate requires .4(theta_0+theta_1)<=delta, even if true TV=0. Under an expected review budget C in [0,1], the optimal new certified and exact worst-world coverage is .5 C, attained by theta_0=theta_1=C, for every delta>=0. The upper bound follows from averaging the two true success probabilities and the budget. The old certified coverage is .1 min(C,1,delta/.8): its lower score bound is .05(theta_0+theta_1) and the budget is .5(theta_0+theta_1)<=C. For C=1 and delta=0 the old certificate admits only stopping (coverage 0); the new certificate admits full review (coverage .5) with exactly zero modeled privacy leakage. This is an analytic optimization, not a numeric solver claim.

**Negative control / observer change:** if the initial class is publicly linkable to the certificate status, then with full review the true joint distributions are (.45,.05,.05,.45) and (.05,.45,.45,.05), with TV=.8. The cancellation above is not valid for that observer: the state must distinguish the four terminal transcripts. It does not justify suppressing any legally required public information or ignoring side channels. This toy model cannot establish actual assessment coverage or privacy in deployment.

## 4. Reproduction and results

Run `node code/signed_flow_assessment.js` (Node >=18, no dependencies). The committed implementation was executed in V8 before submission. Seed 917263; 500 synthetic latent-state systems with two worlds, three compressed classes, two hidden states per class, two actions, four transitions. The true distributions are propagated on the latent space; nominal occupancy, inconsistent posterior proxies, exact maximal per-hidden-state row TV radii and both certificates are computed separately. The test checks L1 domination, true discrepancy, mass bounds, bounded state-score inequalities and transcript TV. It deliberately permits zero probabilities. Floating-point checks use tolerance 1e-10; not formal proof verification.

Results: 4,000 world-stage checks, 3,896 strict local residual improvements, 4,000 nonnormalized proxy instances; 10,201 exact integer grid policies for the two-class fixture, 101 new versus one old policy certified for zero leakage, maximum coverage .5 versus 0. 66,806 total assertions, zero failures. The exact grid uses denominator 2,000; analytically the theorem holds outside that grid. No generic LP solver is implemented here, no real data or human participants, no live AI experiments. The random latent fixture does not validate an actual authorization graph or empirical radius, and very large error bounds can be vacuous.

## 5. Literature and interpretation

Checked primary publication pages/abstracts December 9, 2026:
- A. Yu. Mitrophanov (2005), [Sensitivity and convergence of uniformly ergodic Markov chains](https://doi.org/10.1239/jap/1134587812), original journal abstract: stochastic kernel perturbation bounds and contraction-related refinements are established; the present finite controlled, nonnormalized setting differs from the stationary setting.
- Subramanian, Sinha, Seraj and Mahajan (2022), [Approximate Information State for Approximate Planning and Reinforcement Learning in Partially Observed Systems](https://www.jmlr.org/beta/papers/v23/20-1165.html), JMLR original publication record: approximate information states and bounded-loss planning are established.
- Butlin et al. (2026 issue, online November 10 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher abstract and highlights: operational indicators are theory-dependent evidence, not direct phenomenal ground truth.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), authors' abstract: clarify target, entity and evidence; use ethical, transparent and pluralistic research.

This uses standard signed residual aggregation and L1 contraction, not a claim of general mathematical novelty. The bounded project contribution is an explicit LP-compatible refinement of the previous posterior-flow certificate, with a strict attainable coverage/privacy separation and observer-change negative control.

**Normative proposal:** institutions should not deny proportionate access to review merely because an unnecessarily conservative certificate fails. They should demonstrate the adequacy of the more precise certificate without collecting unauthorized data, and preserve separate guarantees for rare cases, privacy, human safety, procedural commitments and unresolved claims. The framework does not establish consciousness, subjective welfare, genuine desires, consent, personal identity or legal rights. No legal entitlement is asserted.

**Next research question:** Can signed errors be transported across multiple stages without losing tractability, when the recovered policy itself controls the transport and latent transitions are only partially known? A tractable special case would be a fixed, authorized continuation kernel; a general solution must avoid policy-dependent bilinear constraints or prove a safe relaxation. Before extending further, consolidate and audit PR #53 as a coherent manuscript with native test runs and independent review. The existing PR is already large; the current contribution is additive and does not merge it.
