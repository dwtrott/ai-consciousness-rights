# Embodiment XVI — Five-draw fixed-schedule impossibility and the joint-first negative control

2026-12-11 | Q6/Q4, methodological Q5. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, native Python exact integer/Fraction certificate and exploratory SciPy LP, primary author/publisher abstract checks, GitHub connector. Main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete nontruncated 126-entry tree, AGENTS, README, OPEN-QUESTIONS, opening sections of joint-indicator-audit and adaptive-audit-misspecification, all three open PR inventories (#53–55), no standalone open issues returned, XV at fad84a0640da1cc1aaba08ec5b406555ac0b8d41 and its certificate inspected. Additive continuation of XV; no participants or private data.

## 1. Result and scope

XV proves that five equal-cost calibration observations are necessary and sufficient to break the singleton-only structural regret lower bound L=27/128 in its continuous three-sensor benchmark. The sufficient construction randomizes the schedule. We now prove that **no deterministic nonadaptive schedule of at most five draws can break L**, even with arbitrary randomized terminal decisions. Every such schedule has worst-world expected oracle regret at least 111/512 > L. Moreover no policy forced to start with the joint arm can break L in five draws, even with arbitrary subsequent adaptation/randomization: its regret is at least 29436327/134217728 > L. These are lower bounds, not claims of attained continuous minimax values. Whether a deterministic outcome-adaptive singleton-first policy succeeds remains open.

Use precisely XV's access and noise model: odd f bounded by 1 on three latent signs, mass (1+f(x))/8, independent fair H, Y_i=H X_i E_i, independent known residual means t=3/4, uniform Y. On the four x with x1=+1 let u_x=f(x), C(x)=(x1,x2,x3,x1*x2*x3), b_j=(w_j/4) sum_x C_j(x)u_x with w=(t,t,t,t^3); m_u(y)=sum_j b_j C_j(y)=E[H|Y=y]. Arm j observes only a fresh sign of mean b_j; no additional underlying vector or label is revealed. Independent conditional draws, world fixed before randomization, fresh target and equal costs. Regret averages experimental outcomes and terminal/policy randomness; oracle excess accuracy is O(u)=sum_y |m_u(y)|/8 where the sum is over four representatives. An arbitrary terminal predictor can be odd-symmetrized without changing accuracy because the target is uniform and m is odd. Its expected signed output on those four representatives can be any vector in [-1,1]^4.

## 2. Fixed-schedule lower bound

A fixed schedule is a count vector n=(n1,n2,n3,n4), sum n=5. Its ordering contains no additional information under independent draws, and counts h of positive outcomes for each arm are sufficient; conditional on counts, the order within each arm has a world-independent law. Policies using fewer draws can be padded and ignore the extra draws. For any prior q over a subset of worlds, the Bayes-optimal excess accuracy is

    G_q(n) = (1/8) sum_h sum_y |sum_u q_u P_u(h|n) m_u(y)|,

where P_u(h|n) is the product of independent binomial count likelihoods. To derive it, maximize the linear terminal reward over each expected signed output in [-1,1]; choose the sign of the posterior mean, with arbitrary ties. Thus max_u R(u) >= sum_u q_u O(u) - G_q(n) for every terminal decision rule. The prior may depend on the fixed schedule, since this is a separate lower bound for each schedule; it cannot depend on the realized schedule of a randomized experiment when the world is fixed beforehand.

It suffices to use the six singleton vertices u_x=+/-x_i. They have b_i=+/-t, all other moments zero, and oracle excess t/2. In each case use equally likely signs conditional on the selected singleton.
- If any singleton arm is absent, concentrate all prior mass on that arm's two sign worlds. All sampled signs have mean zero and the two oracle predictions oppose each other, giving exact prior regret 3/8.
- If the singleton counts are a permutation of (2,2,1), the triple count must be zero. Put prior masses (1/4,1/4,1/2) on the corresponding singleton indices. Exact binomial summation yields 111/512.
- Otherwise all singleton counts are positive and at least two are one (because the total is five). Concentrate equal mass on two such indices. Other arms have zero means under this prior. Exact summation gives 15/64; this can also be seen directly since the two sampled singleton signs are equally plausible, their posterior signed coefficients have equal magnitudes, and averaging the absolute mean over the target signs gives excess t^2/4=9/64. Oracle excess 3/8 minus 9/64 is 15/64.

The cases exhaust all 56 labelled five-draw schedules, or 16 orbits under singleton permutations. The second case is verified by exact finite summation in the companion certificate; no numerical optimizer is required. In particular:

    inf_fixed max_u R(u) >= min(3/8,111/512,15/64)
                         = 111/512 = 0.216796875
                         > 27/128 = 0.2109375.

This strengthens the singleton-only structural threshold at this finite budget by 3/512 (0.5859375 percentage points) for every fixed schedule, including joint-inclusive schedules. Note that XV's certified randomized upper bound is 2373464513349741/11258999068426240 < L. The fixed versus randomized nonadaptive separation therefore follows over the full continuous family without assuming that either bound is tight. At least two possible schedules, and positive probability of a joint measurement, are necessary for a successful randomized nonadaptive design. The latter follows from XV's parity indistinguishability argument.

## 3. Joint-first impossibility including adaptive continuations

A joint-first investigator might appear sensible because joint observations directly address the structural parity ambiguity. Yet the first draw consumes one of five scarce resources. Use the uniform prior over all sixteen vertices u in {-1,+1}^4. For unnormalized posterior p, T(p)=sum_y |sum_u p_u m_u(y)| and F_n(p)=max_j [F_(n-1)(p*(1+b_j)/2)+F_(n-1)(p*(1-b_j)/2)], F_0=T, as in XV. The recursion optimizes all subsequent adaptive choices, and randomization cannot increase the Bayes maximum. Force the initial arm to j=4, then apply four unrestricted draws. The optimal prior regret is

    mean O - (F_4(p*(1+b_4)/2)+F_4(p*(1-b_4)/2))/8
      = 29436327/134217728 = 0.219317726790905.

Here p is the normalized uniform initial prior. The exact count-state recursion verifies this equality; hence worst-world regret is at least this quantity for every joint-first policy. This exceeds L by about 0.838023 percentage points. A singleton-first policy may still choose joint calibration later; no impossibility for deterministic adaptive singleton-first policies is claimed. Their random observations may provide useful endogenous randomization, which is not equivalent to a world-independent schedule mixture.

## 4. Exact reproduction

Run python3 code/embodiment_fixed_budget.py (standard library only, Python >=3.8). Each vertex moment numerator is an integer with denominator 256 and sign likelihoods have denominator 512. The program enumerates all 56 fixed schedules, exact binomial histories and the sixteen vertices; verifies total probability for every schedule/world; checks the three analytic cases and all 16 permutation orbits; and evaluates the forced-first Bayes recursion in 825 memoized states. The native Python run passed every assertion and returned the fractions in sections 2 and 3. Exploratory floating-point LPs motivated priors; the exact certificate does not use those LPs. No claim of a matching upper bound for any single fixed schedule, nor of formal proof-assistant verification or independent replication.

## 5. Literature and interpretation

Primary records checked 2026-12-11:
- Nitinawarat, Atia and Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2013), compares causal and open-loop observation control, including randomization, largely in asymptotic error-exponent settings.
- Delage, Kuhn and Wiesemann, [Dice-sion-Making Under Uncertainty](https://doi.org/10.1287/mnsc.2018.3108) (2019), establishes settings where randomized decisions improve robust risk under distributional ambiguity. The benefit of randomization in general is not novel.
- Butlin et al., [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708) (2023), develops theory-derived computational indicators; [2026 review](https://pubmed.ncbi.nlm.nih.gov/41219038/).
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (2026), emphasizes targeted, pluralistic, ethical assessment.

Bayes decision bounds and controlled sensing are established. The bounded contribution is the exact fixed-versus-mixed schedule separation and joint-first obstruction in XV's particular finite-budget benchmark. Primary abstracts/records, not a systematic full-text novelty review. No general priority claim.

Suggested non-invasive protocol: compare fixed schedules, pre-randomized schedule mixtures and outcome-adaptive choices at identical pathwise budgets using only synthetic signs; predeclare timing of world selection, held-out mechanisms, and all randomization. Report per-schedule as well as expected outcomes. The joint-first result is a negative control: choosing an individually informative experiment too early can fail because of competing informational needs, even when its subsequent policy is optimized. This is an operational mathematical result, not an empirical claim about AI systems, consciousness, identity, genuine desires or welfare. Scripted algorithms suffice. An evaluator should not mistake lack of observable performance for absence of the cognitive property without checking access/budget constraints. Any ethical recommendation is conditional on separate normative premises and individual safety, human consent, privacy and autonomy; no legal entitlement follows. No compelled disclosure, real actuators, distress induction or safety bypass.

Next question: determine whether deterministic singleton-first adaptive policies can beat L at five draws, without independent external randomization; if so, certify their performance over the continuous parameter cube, or prove a lower bound for that nonconvex policy class. Distinguish adaptive use of noisy outcomes from independent schedule randomness. Also investigate the cost-sensitive frontier when a joint draw consumes more resources than a singleton draw.
