# Embodiment XV — Five draws are necessary and sufficient to break the singleton regret floor

2026-12-10 | Q6/Q4, methodological Q5. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated mathematical derivation, native Python/SciPy exploratory optimization, exact dependency-free BigInt V8 certificate, primary author/publisher abstracts, GitHub connector. Main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete nontruncated 126-entry tree, AGENTS, README, OPEN-QUESTIONS, joint-indicator-audit and adaptive-audit-misspecification (opening sections), all three open PR inventories (#53–55), no standalone issues returned, XIV at 9563f46cd304623ded7115825be047599aaca46f inspected. Additive continuation of XIV. No human/AI participants or private data.

## 1. Result and assumptions

Under exactly the continuous odd-density model of XIV, the minimum pathwise number of equal-cost calibration draws required to guarantee worst-world **expected** oracle regret strictly below 27/128 is **five**, even allowing arbitrary randomized adaptive policies. Four draws are insufficient even with joint calibration. Five suffice using a randomized nonadaptive schedule. This is a threshold result, not an exact value for the five-draw minimax regret. It does not establish an adaptivity advantage at five.

Recall latent X with mass (1+f(x))/8 on three signs, f odd and bounded by 1, fair independent H, Y_i=H X_i E_i and independent known residual mean t=3/4. Parameter u in [-1,1]^4 is f on four representatives with first sign +1. Let C(y)=(y1,y2,y3,y1*y2*y3), weights w=(t,t,t,t^3), b_j=(w_j/4) sum_x C_j(x)u_x, m_u(y)=sum_j b_j C_j(y)=E[H|Y=y]. Y is uniform. Arm j observes an independent sign of mean b_j, the product H C_j(Y), using a separately authorized synthetic label. Only the scalar sign is released; no extra information from underlying labels, vectors or metadata. The unknown world is fixed before policy randomization, independent draws conditional on world, fresh independent target, equal costs. Regret R is oracle accuracy minus achieved accuracy, averaged over experimental outcomes, target and policy randomness.

As XIV proved, singleton-only calibration has lower bound 27/128 at any finite budget because the two parity worlds have identical calibration distributions but opposing target conditional means. The question is the minimum budget to strictly beat this *lower bound*, not whether singleton-only minimax regret equals it at all budgets.

## 2. Four-draw impossibility (including arbitrary adaptive randomization)

Restrict the world to the 16 vertices v in {-1,1}^4 and use their uniform prior as a lower-bound device, not a population assumption. Oracle excess accuracy in world v is sum_y |m_v(y)|/8 for four representatives. Let unnormalized posterior weights be p_v. Optimal terminal signed prediction uses sign(sum_v p_v m_v(y)), fair at zero. Thus define T(p)=sum_y |sum_v p_v m_v(y)|. For n remaining draws, F_0(p)=T(p) and

    F_n(p)=max_j [ F_(n-1)(p_v(1+b_j(v))/2) +
                   F_(n-1)(p_v(1-b_j(v))/2) ].

The recurrence holds by backward induction, since conditional expected utility is linear in randomized action selection and terminal decision. Any extra internal randomization cannot exceed the maximum. Unnormalized weights absorb outcome probabilities, so there is no missing branch weight. Count histories of each arm's two outcomes are sufficient for posterior likelihoods, even when arm choices depend on previous outcomes: conditional on the observed history, the policy's arm-selection probability is independent of v. Starting with p_v=1/16, the optimal Bayes regret is prior mean oracle excess minus F_n(p)/8. Worst-world expected regret is at least this average for every policy.

The exact integer dynamic program verifies at n=4 that the optimal Bayes regret is 7407/32768 = 0.226043701171875 > 27/128. For budgets <=4 the same impossibility holds because a policy can ignore extra observations. The bound includes all four arms and every causal randomized policy under the specified access model. The code enumerates 495 memoized count states (including terminal states), no optimization tolerance.

## 3. Five-draw construction

Randomly choose A with probability 9/10 or B with probability 1/10; independently choose the distinguished singleton index uniformly among three:

- A: one draw of the distinguished singleton, two of each other singleton, zero triple draws.
- B: two draws of the distinguished singleton, one of each other singleton, one triple draw.

Each realized schedule uses exactly five observations; joint calibration is used only in 10% of runs. For each schedule and outcome-count history h, fix the odd terminal decoder

    g_h(y)=sign(sum_v P_v(h) m_v(y)),

where P_v(h) is the independent binomial count likelihood and the design prior is uniform over vertices (the common prior factor cancels). Use a fair tie. Average the six schedule-specific excess accuracies with weights 9/30 or 1/30:

    G(u) = E_schedule [sum_y m_u(y) sum_h P_u(h) g_h(y)/8].
    O(u) = sum_y |m_u(y)|/8.
    R(u) = O(u)-G(u).

Schedule selection is independent of world and outcomes. Native exploratory SciPy LP and floating-point grid evaluation suggested this simple rational mixture; neither is part of the proof. We do not claim that the mixture is optimal or that five deterministic joint-inclusive draws suffice.

## 4. Continuous certificate

Checking vertices alone is insufficient because calibration probabilities multiply. Instead use the same analytic interpolation technique as XIV with local refinement. For any coordinate, a draw of arm j has L1 probability derivative a_i=w_j/4; sum S of five derivatives is at most 240/256. The sum of ordered distinct pair products is at most (240^2-5*48^2)/256^2 since each a_i<=48/256. The terminal mean has magnitude <=1 and derivative magnitude <=171/256. Twice differentiating the ordered product likelihood times the terminal mean, with fixed bounded terminal decoder, yields

    |partial_i^2 G| <= M = ((240^2-5*48^2)/2 + 171*240)/256^2
                        = 64080/65536.

The bound also holds for the mixture by linearity. On any four-dimensional axis-aligned cube of side h, multilinear corner interpolation I satisfies O<=I O by convexity and |I G-G|<=4 M h^2/8 by telescoping four one-dimensional interpolation bounds (each is a sup-norm contraction). Hence R<=max_corner R + M h^2/2 throughout the closed cell.

Start with the grid of width 1/8 on [-1,1]^4. For every one of its 16^4 cells, compute the exact corner maximum and add the remainder. Accept if strictly below 27/128. Otherwise subdivide that cell into its sixteen width-1/16 children and apply the same bound. The executable certificate checks every child is accepted. Endpoints are integers r/16; moment numerators are w'_j sum_x C_j(x)r_x with w'=(48,48,48,27) and denominator B=4096. Each sign likelihood has denominator D=8192; all histories have denominator D^5 including integer binomial count factors. The mixed regret has denominator 30*8*B*D^5, and interpolation remainder denominator 33554432 at fine scale. All comparisons and normalizations use exact integers.

Results:
- 65,494 coarse cells accepted; 42 subdivided; 672 fine cells accepted.
- 85,643 distinct grid points evaluated, with exact probability normalization for every schedule.
- Maximum certified cell upper bound 2373464513349741/11258999068426240 = 0.21080599606812997 < 27/128.
- Strict margin 0.00013150393187002506 (about 0.01315 percentage points).

Every continuous point is in an accepted closed cell. Together with section 2 this proves the exact threshold of five. The conservative certified upper bound is not an attained worst-world value. The exploratory continuous grid is not evidence for an exact minimax value. A smaller certified margin than XIV is not evidence of inferior actual performance; both are one-sided bounds on different policies.

## 5. Reproduction and negative controls

Run node code/embodiment_minimum_joint_budget.js (Node >=18, no dependencies). Exact V8 run reproduces the count-state recursion, all normalization assertions, cell cover, and strict bound; native Python exploratory calculations independently reproduce the four-draw prior lower bound and motivate the five-draw policy. Native Node execution of the committed certificate, formal proof-assistant verification and independent replication remain open. The policy and refinement scheme were selected after exploration; this is a mathematical certificate, not a preregistered experiment.

Negative results: a joint arm alone does not make four observations sufficient; more singleton draws cannot resolve parity; the randomized improvement is only a worst-world expected guarantee when the world is fixed before randomization, not a per-run protection. In 90% of runs A never measures the joint arm. If a world can be selected after observing the schedule, the singleton-only branch still permits the parity lower bound. No assurance transfers to changed reliability, correlated calibration draws, unknown label bias, unequal costs or extra observation access without new analysis.

## 6. Literature and research interpretation

Primary author/publisher records checked 2026-12-10:
- O'Donnell, [Analysis of Boolean Functions](https://arxiv.org/abs/2105.10386) (2014, corrected author-posted edition 2021): Fourier expansion and product-noise framework.
- Nitinawarat, Atia and Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2013): observation control, adaptive/open-loop comparisons; our specific finite-horizon downstream regret threshold is distinct from asymptotic hypothesis-error exponents.
- Butlin et al., [Consciousness in Artificial Intelligence: Insights from the Science of Consciousness](https://arxiv.org/abs/2308.08708) (2023): theory-derived indicators and mechanism-sensitive assessment.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (July 1, 2026): ethical and targeted empirical research.

Bayes lower bounds, dynamic programming, randomized designs and interpolation are established methods. The bounded contribution is the exact minimum-budget result for XIV's particular benchmark, not a general priority claim. Primary abstracts/author records rather than a systematic full-text review.

Non-invasive protocol: use only synthetic signs and authorized calibration labels, randomize coordinate conventions and world before schedule, fix the five-draw budget and evaluation rules before testing independent implementations; report four-draw impossibility, five-draw expected regret and per-schedule outcomes separately. Include all parity/majority/singleton and continuous mixtures. No private data, real actuators, human/AI distress induction, compelled disclosure or safety bypass. The benchmark is solved by a scripted algorithm and does not measure phenomenal consciousness, subjective welfare, genuine desires or identity continuity.

Methodological proposal: establish a task's discriminating power under its actual resource and access constraints before treating failure as evidence against an operational capability. In moral decisions, expected gains do not license violating individual consent, safety or privacy. Any protective policy requires independent normative premises and review; no legal entitlement follows.

Next: determine whether a deterministic five-draw design can also beat the floor, and whether adaptive joint-arm selection improves the continuous minimax value. In particular derive a lower bound for all fixed schedules separately from randomized mixtures, and test cost-sensitive designs where joint calibration is more expensive.
