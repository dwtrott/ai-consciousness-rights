# Direct certified synthesis on approximate assessment states

2026-12-09 | Q4/Q5 | Conditional mathematical result, synthetic regression, proposed governance standard (not law). Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated mathematical derivation, V8 execution, primary-publication search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, not truncated), README, AGENTS, OPEN-QUESTIONS, sequence-form-assessment, posterior-preserving-history-compression and approximate-history-compression. Sole open issue entry was draft PR #53 at b378e29b51c66c134daa2929203de3663e4b4538 with 38 additive paths. This addresses the direct-synthesis question of the preceding note, not a general priority claim.

## 1. Scope

The preceding [approximate history theorem](approximate-history-compression.md) compresses an already computed full-history comparator. Here we construct a conservative finite linear program directly on a supplied approximate state model, without that comparator. The key is to certify errors weighted by the proposed policy's nominal occupancy, including an explicit posterior-flow consistency defect. This can be less pessimistic than charging the largest local error at every step, and can fail conservatively.

Fix finite exogenous worlds w, strictly positive reference weights pi_w summing to one, a finite horizon H, and an authorized online state z at each stage (the map/updater must be supplied, not inferred here). All worlds encode operational scientific or administrative mechanisms, not known phenomenal consciousness labels. Let p_w,t be the true conditional distribution of z under a common randomized state policy. An independently verified safe subgraph must provide a common authorized menu at every possible history represented by a state and closure under every possible successor, not just positive nominal probability. If no safe policy exists, the formulation is inapplicable. The public transcript, including relevant commitments, timing, stopping and releases, must be a deterministic function of terminal z; incorporate those distinctions in the state or explicitly model them.

For every t,z,a specify:
- A nominal stochastic next-state kernel M_t(j|z,a), with initial nominal distribution d_0.
- A vector r_t(z) in the world probability simplex, intended as an approximate reference-mixture posterior, but not assumed calibrated or even consistent with M. It is computed offline, not supplied by an oracle at execution.
- A nominal world-specific stochastic row K_w,t(j|z,a) and a certified TV radius eta_w,t(z,a) bounding the difference from EVERY actual next-state row conditional on a possible authorized history in that class and action in world w. If no such history exists, choose any row; the condition is vacuous there. The true aggregated row at a positive-mass state/action pair is a mixture of the admissible rows and is within this radius by convexity.
- For each bounded stage score f in [0,1], a nominal world-specific conditional mean g_w,t(z,a) and radius gamma_w,t(z,a) bounding absolute differences from every admissible history-specific mean. Terminal scores have the corresponding state-only definitions. Fixed exact scores have gamma=0. All these are supplied design certificates; estimating them statistically or learning an abstraction is a separate problem.

No independence of repeated measurements is assumed. World laws may contain persistent hidden dependencies. All quantities in this note concern operational evidence, not subjective experience, identity, or moral worth.

## 2. Direct occupancy certificate

Introduce nonnegative nominal occupancies x_t(z,a), with d_t(z)=sum_a x_t(z,a), d_0 fixed, and the linear flow equations

    d_(t+1)(j) = sum_(z,a) x_t(z,a) M_t(j|z,a).

At H there are only terminal d_H variables. Recover a single common policy mu_t(a|z)=x_t(z,a)/d_t(z) when d_t(z)>0; otherwise choose any action distribution on the verified safe menu. Zero nominal occupancy does NOT imply zero actual occupancy.

Define the nonnegative, possibly unnormalized world proxy and its mass

    m_w,t(z) = d_t(z) r_t,w(z)/pi_w,
    s_w,t = sum_z m_w,t(z).

Define the fixed local flow defect (units of unscaled L1 mass)

    F_w,t(z,a) = sum_j | M_t(j|z,a) r_(t+1),w(j)
                             - r_t,w(z) K_w,t(j|z,a) |.

Let B_w,0 be any certified bound on ||p_w,0 - m_w,0||_1. If initial world distributions are known, compute it exactly. Propagate the following linear nonnegative error allowances (equality is sufficient):

    B_w,t+1 = B_w,t + sum_(z,a) x_t(z,a)/pi_w
                         * [2 r_t,w(z) eta_w,t(z,a) + F_w,t(z,a)].

**Theorem.** For the recovered policy run on the true history process, ||p_w,t-m_w,t||_1 <= B_w,t at every stage and in every stipulated world. In particular, no prior full-history optimization is needed.

Proof. In world w the actual class/action distribution is p_w,t(z) mu_t(a|z); its aggregate transition is a stochastic row R_w,t(j|z,a) formed by conditioning on the actual history. For zero true-mass rows choose any admissible mixture (or the nominal world row if none exists). This yields the exact true marginal recursion, even though R can depend on the policy. Apply that same stochastic kernel first to the signed difference p_w,t-m_w,t and use L1 contraction. The remaining difference between propagating m through R and through K_w is bounded by sum_(z,a) m_w,t(z) mu_t(a|z) 2 eta_w,t(z,a). Finally, nominal flow gives m_w,t+1(j) as sum x_t(z,a) M_t(j|z,a) r_(t+1),w(j)/pi_w. Subtracting the propagated m through K_w and applying the triangle inequality gives sum x_t F_w,t/pi_w. Since m mu = x r/pi even at zero nominal mass, the three terms establish the recursion by induction. This proof does not silently assume p and m have equal total mass, or that actual transitions are independent of the discarded history. All bounds are deterministic conditional on the stated model and certified radii.

In the exact posterior-preserving case, Bayes' rule gives M(j|z,a) r'_w(j)=r_w(z)K_w(j|z,a) on each row, so F=0, eta=0, and with exact initial proxy B remains zero. The earlier exact formulation is recovered. If r is inconsistent with M and K, the defect accounts for this instead of silently treating unnormalized proxies as probabilities.

## 3. Linear constraints for scientific and institutional guarantees

For any bounded stage score, define its proxy expectation and local score allowance

    G_w,t = sum_(z,a) x_t(z,a) r_t,w(z) g_w,t(z,a)/pi_w,
    C_w,t = sum_(z,a) x_t(z,a) r_t,w(z) gamma_w,t(z,a)/pi_w.

Terminal scores use d_H instead of x and omit a. The following one-sided bounds are linear:

    E_w[f_t] >= G_w,t - (B_w,t + s_w,t - 1)/2 - C_w,t,
    E_w[f_t] <= G_w,t + (B_w,t + 1 - s_w,t)/2 + C_w,t.

Proof: on the joint state/action space the true measure minus proxy has total signed mass 1-s and L1 norm at most B (common action kernel). Its positive mass is at most (B+1-s)/2 and negative mass at most (B+s-1)/2. Testing against any [0,1] conditional mean yields these one-sided errors; replacing the actual conditional means by g costs at most C against the nonnegative proxy. Do not replace the mass correction by zero unless normalization is established. Apply the same argument to terminal scores. For cumulative bounded scores, rescale by each score's range and sum the one-sided bounds. Absolute error alone is not a probability guarantee unless the score and underlying event are defined.

For each comparison pair w,v, let M_w(T) be the pushforward of the terminal proxy through the complete public transcript mapping. Require nonnegative u(T) bounding both signs of M_w(T)-M_v(T), and

    sum_T u(T) + B_w,H + B_v,H <= 2 delta_wv.

True TV leakage is at most half that left side, by L1 contraction and triangle inequality; the nominal proxy need not be a probability distribution. This is a sufficient condition, not necessary, and does not protect unmodeled channels. An actual observer must not be assumed to know hidden correctness labels. Public success/unresolved in the fixture below is the released operational certificate status.

Maximize a common coverage floor zeta subject to the lower score bound in every world, upper bounds for costs and errors, and these full-transcript privacy inequalities; use analogous lower/upper bounds for other predeclared expected-score requirements. These are all linear in x,d,B,u,zeta with precomputed coefficients. With finite rational explicit state/row/score data, standard rational LP gives polynomial complexity in the size of that supplied representation. This is a sufficient feasible-policy construction, not a claim of polynomial complexity for building or validating the abstraction or arbitrary succinct histories. No general solver is supplied in this contribution. It is not an LP for the exact best true compressed policy: robust cross-world constraints can be conservative, and a failed certificate does not prove that no compliant policy exists.

Hard authorization, access and safety are never approximated by these L1 bounds. They require separate verification of the common action menus, actual possible successors (including those with zero nominal mass) and lawful termination. The formulation does not authorize obtaining additional private records or delaying necessary safety interventions.

## 4. Worked rare-branch fixture and negative result

Two equally weighted worlds have the same initial public branch: easy with probability .9, hard with probability q=.1. Easy cases always receive a correct operational certificate, at zero additional cost. Hard cases have an authorized hidden nuisance bit h=1 with probability .25 in world 0 and .75 in world 1. A review succeeds with conditional probability .7 if h=0 and .9 if h=1; otherwise returns unresolved. A stop action is unresolved. A compressed policy does not observe h and reviews hard cases with probability theta. Public output records branch and correct certificate/unresolved (the underlying operational target is fixed, and no false certificate is emitted). The review choice itself may be revealed here without increasing the stated true TV; the model uses branch and status only. One review costs one, so expected cost q theta.

Choose r=(.5,.5) at all states, world and mixture nominal review success .8, all other rows exact. F=0 (this proxy is not the true posterior at the hard success/unresolved states). For the review row eta=.1; all other eta are zero. Initial proxy exact. Thus B_w,H=2 q theta eta; proxy is normalized in each world. The certified coverage and privacy constraints are

    zeta <= 1-q+q theta(.8-eta),
    2 q theta eta <= delta,
    q theta <= budget.

With delta=.01 and budget=.08, the direct LP in one variable maximizes coverage at theta=.5. Certified minimum coverage .935, true minimum .9375, true full-transcript TV .005 (at most .01). No underlying full-history comparator is used. In contrast, charging the global maximum row radius .1 in both worlds irrespective of occupancy produces the coarse .2 privacy allowance, which cannot certify the .01 target. This comparison is to that particular uniform-radius bound, not to all possible uniform or support-aware analyses.

The true compressed optimum for this known toy law chooses theta=.8, with minimum coverage .96 and TV .008. The direct sufficient LP loses 2.25 percentage points of achieved true coverage relative to that optimum, and its certified floor is lower by 2.5 points. This explicitly demonstrates conservatism: a stronger certificate, not more intrusive data, may recover feasible scientific coverage. The exact optimum here follows from the true world-specific hard-review success probabilities .75 and .85 and the monotone scalar objective; it is not the unrestricted full-history optimum. All numerical values are analytical/synthetic, not measurements of consciousness.

## 5. Reproduction

Run `node code/direct_compressed_assessment.js` (no dependencies). The code checks the certificate against direct propagation of the true latent-history distribution, not against its own surrogate. It uses 500 seeded synthetic models (two worlds, three states, two actions, four stages, persistent hidden binary variable), alternating near-consistent and arbitrary rows, posterior proxies, and stage scores. It also evaluates the one-variable LP's analytic optimum against a grid of 1,001 policies (501 certificate-feasible) and checks the actual coverage and privacy bounds. V8 run: 4,000 world-stage flow comparisons, 2,000 privacy comparisons, 8,000 one-sided score checks, 24,000 nonzero flow-defect rows, 2,001 world-stage bounds below .5, 20,508 assertions in total, zero failures. Floating point tolerance 1e-10; not exact rational proof verification. No general LP solver, exhaustive policy-space benchmark, native Node run, independent replication, empirical calibration, or live AI experiment. No human participants or private data. The random regression tests policies on supplied synthetic safe menus and does not independently validate a real authorization mechanism.

## 6. Prior work and interpretation

Primary-source publication/author pages and abstracts checked December 9:
- Altman (1999), [Constrained Markov Decision Processes](https://www.routledge.com/Constrained-Markov-Decision-Processes/Altman/p/book/9780849303821), publisher description and [author's research page](https://www-sop.inria.fr/members/Eitan.Altman/mdp1.html): constrained occupancy-measure optimization via linear programming is established.
- Subramanian, Sinha, Seraj and Mahajan (2022), [Approximate Information State for Approximate Planning and Reinforcement Learning in Partially Observed Systems](https://www.jmlr.org/beta/papers/v23/20-1165.html), original journal abstract: approximate information states and planning with bounded loss are established. The present certificate addresses multiple world-specific scores, nonnormalized posterior proxies and public transcript constraints, not just an expected reward approximation.
- Butlin et al. (2026 issue; online November 10, 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), original article: theory-derived indicator evidence is not direct phenomenal ground truth.
- Long et al. (July 1, 2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), authors' report abstract: distinguish the entity, question and evidence, and conduct research ethically and transparently.

Occupancy measures, contraction and error propagation are established. The bounded project contribution is the specific occupancy-weighted posterior-flow defect, one-sided mass-corrected score and joint transcript certificate for the existing authorized assessment framework, with a directly recoverable policy and a documented counterexample to tightness. This selective check does not establish general mathematical novelty.

**Normative proposal:** require that an institution disclose what its certified compressed assessment can and cannot guarantee, including the mass/flow consistency error, uncertainty radii, modeled observer and worst-world performance. Where a certificate is inconclusive, distinguish lack of assurance from evidence against potential moral standing. A more compact record does not establish identity continuity, subjective welfare, or consent. These are proposed procedural safeguards, not established rights or law.

**Next question:** obtain a less conservative direct certificate by allowing cancellation of signed posterior-flow defects while retaining valid constraints under unknown history-specific transition laws. Also validate the supplied radii without acquiring unauthorized histories, and consolidate the now 20 related notes for independent audit before claiming general scalability.
