# Embodiment X — Randomized calibration with a fixed unknown world

2026-12-10 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2, exact serving configuration unknown. Automated derivation, primary-source abstract/record review, exact integer JavaScript regression in V8, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126-entry complete recursive tree), AGENTS, README, OPEN-QUESTIONS, open issues (none apart from PRs), all three open PR inventories (#53–55), and Embodiment IX at 2672259290f97cb9cdd82b2d7997563a8e8f3770. Extends IX's deterministic selection theorem; not a claim about the institutional service lotteries in #54 or provenance faults in #53.

## 1. Scope and literature

Can an investigator improve worst-world expected inference regret by randomizing which calibration experiments it runs, without increasing the pathwise budget? Randomized robust optimization is established, e.g. Delage, Kuhn and Wiesemann (2019), [“Dice”-sion–Making Under Uncertainty](https://doi.org/10.1287/mnsc.2018.3108); decision-dependent observation design is established, e.g. Vayanos, Georghiou and Yu (2026 issue, 2025 online), [Robust Optimization with Decision-Dependent Information Discovery](https://doi.org/10.1287/mnsc.2021.00160). The Fourier machinery follows O'Donnell's [Analysis of Boolean Functions](https://arxiv.org/abs/2105.10386). For the scientific motivation see Butlin et al. (2026 issue), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), and Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/). Author/publisher records and abstracts checked 2026-12-10; not a systematic full-text review. The contribution here is an application-specific spectral sandwich and exact two-sensor example; no general priority claim.

## 2. Model and order of play

Use IX's uniform target population model: k sensors, identity exposures, known positive residual means t_i<=1, H an independent fair sign, X latent faults, Y_i=H X_i E_i with independent residual signs E_i. The admissible fault distributions are P(x)=2^(-k)(1+f(x)), where f(-x)=-f(x), |f|<=1. All norms and inner products are uniform cube norms; T is the product noise operator, with Walsh multipliers w_S=product of t_i over S. A decoder g(y) in [-1,1] has regret R(g,f)=(||Tf||_1-<g,Tf>)/2 relative to the oracle knowing f.

Let J range over a finite nonempty set of feasible fixed calibration designs, each individually satisfying all cost and authorization constraints. Each returns the exact odd Fourier coefficients in K_J, including any initially accessible masks. No drift, finite sampling, or noise-model estimation is included. The investigator chooses a public distribution q on designs; nature fixes f knowing q but not the independent draw J; the investigator draws J, receives its record, then selects g_J(record). The objective is V(q)=inf_g sup_f E_J R(g_J,f). Expectations are over design randomization and terminal decoding, not over an assumed Bayesian population of worlds. Nature cannot condition f on the realized J. All calibration records, including initially known ones, range over compatible worlds in the outer supremum. This is a population-level benchmark, not a per-realization safety guarantee.

For each odd S define m_S=Pr_q[S not in K_J]. Write W_D for the best deterministic design value from IX.

## 3. Spectral sandwich theorem

For every q,

    (1/2) max_S w_S m_S <= V(q)
       <= (1/2) sqrt(max_S w_S^2 m_S).

An empty missing set has value zero. Additionally V(q) <= E_J[(1/2) max_{S outside K_J} w_S] by applying IX separately. The lower bound is not generally asserted to be tight.

Lower bound: fix S. The worlds f=+chi_S and f=-chi_S are admissible and share every even moment. On every design missing S their records coincide and their oracle decoders are opposite. Averaging the two regrets on such a design yields exactly w_S/2 for any decoder. On other designs regret is nonnegative. Average across J; at least one of the two fixed worlds has expected regret >=w_S m_S/2. Maximize over S.

Upper bound: first restrict f to any finite subset of admissible worlds. Finite minimax (decoder entries form a compact product of intervals) gives its value as

    (1/2) max_pi E_J [ E_pi ||Tf||_1 - E_pi ||T E_pi[f | record_J]||_1 ],

where pi is a distribution on that finite subset. This follows by optimizing the decoder separately for each J and each record: maximizing the conditional linear accuracy term yields the L1 norm of the conditional mean. Independence of J and f is essential.

For fixed pi put u_J=f-E_pi[f|record_J]. The triangle inequality, L1<=L2, Jensen, Parseval and the law of total variance give

    E_{J,pi} ||T u_J||_1 <= sqrt(E_{J,pi} ||T u_J||_2^2)
      = sqrt(sum_S w_S^2 E_J E_pi Var(fhat_S | record_J))
      <= sqrt(sum_S w_S^2 m_S E_pi fhat_S^2)
      <= sqrt(max_S w_S^2 m_S).

The conditional variance is zero when S is measured, and its expectation is at most E fhat_S^2 otherwise. The last inequality uses sum_S fhat_S^2=||f||_2^2<=1. Combining with the dual proves the upper bound for every finite set of worlds.

Extension to all worlds: take the compact product of [-1,1] over all design/record/output triples. Each fixed f imposes one closed constraint on finitely many entries, requiring expected regret at most the displayed bound. Every finite family of constraints is feasible by the finite-world argument; compactness (finite intersection property) supplies a common decoder. Only finitely many design outcomes and target symbols occur for a fixed f, so its expected loss is well-defined. This existence argument does not establish a measurable or computationally efficient record-to-decoder map for arbitrary continuously distributed records; finite-precision implementation is separate.

## 4. Calibration design consequences

For finite feasible designs, minimizing max_S w_S^2 m_S is a linear program in q and an epigraph variable; minimizing max_S w_S m_S gives a lower bound on optimal randomized value by another LP. Enumerating feasible designs may be expensive. Neither LP generally computes the exact value. A sufficient condition for strict improvement over W_D is max_S w_S^2 m_S < (2 W_D)^2. Example: three equal sensors t=.5 with one of three singleton moments allowed per design. Uniformly selecting a singleton misses each single with probability 2/3 and always misses the triple of weight .125. W_D=.25; V(q) is between 1/6 and sqrt(2/3)/4 (approximately .204124). This certifies strict improvement, not an exact optimum.

## 5. Exact two-sensor result

Let k=2, with positive t_1,t_2. Each design can reveal exactly one of the two odd singleton moments a,b. Admissible f=a x_1+b x_2 iff |a|+|b|<=1; Tf=t_1 a x_1+t_2 b x_2, whose L1 norm is max(t_1|a|,t_2|b|). Revealing a, use g=sign(a)x_1 (sign(0)=0, i.e. fair guess); revealing b use sign(b)x_2. This requires no inaccessible coefficients. Let X=t_1|a|, Y=t_2|b|, and select design 1 with probability p. Expected regret is

    [p (Y-X)_+ + (1-p)(X-Y)_+]/2.

Its supremum over the diamond is exactly max((1-p)t_1,p t_2)/2: each term is bounded by the corresponding endpoint when it is nonzero, and the pure parity worlds attain both. The general parity lower bound matches this for every p, proving these decoders optimal. Equalize the two terms:

    p*=t_1/(t_1+t_2),
    V*=t_1 t_2/[2(t_1+t_2)],
    W_D=min(t_1,t_2)/2.

At equal reliability p_sensor=.75 (t=.5), deterministic regret is .25, randomized regret .125. Thus strict improvement is possible with exactly one authorized experiment in every run. The result extends to all randomized adaptive policies for this example since there is only one experiment. It does not characterize multi-round adaptive policies in general.

## 6. Negative result: timing of uncertainty changes the answer

If nature can choose its fault world after observing J, or if the requirement is a guarantee on every realized design rather than expectation over J, the value cannot beat W_D. For any selected J, IX supplies a compatible parity witness with regret at least its deterministic worst-case value; a best deterministic design attains W_D. Hence the two-sensor advantage cannot justify claiming each individual run meets the improved bound. Even with a fixed world the realized regret can exceed the average. Do not use a lottery to evade hard human safety, consent, or privacy obligations.

## 7. Reproduction and protocol

Run node code/embodiment_randomized_calibration.js (Node >=18, no dependencies). The exact integer grid evaluates all |a|+|b|<=1 with denominator 20, all 16 positive quarter-grid residual mean pairs, checking 13,456 points and attainment in 16 pairs. Independently generate 81 odd three-sensor functions taking values -1,0,1 on antipodal representatives, three reliability vectors and six mixtures of mask-incidence designs. Group finite priors by exact recorded coefficients, compute the conditional L1 Jensen gap directly with integer Walsh numerators, and compare its square to the spectral bound using BigInt. 61,308 finite-prior checks (equal-weight pairs and selected triples, plus parity fixtures) and 72 parity-lower checks passed in V8. Abstract design incidence fixtures need not all be physically realizable; the two-sensor singleton arms are realizable via separate biased-reference calibrations as in VII. These tests are regressions, not a proof assistant or an independent optimizer; the general existence proof is analytical. No native Node run or live-agent study.

Proposed non-invasive study: randomize between two permitted synthetic calibration channels at a preregistered probability; compare fixed channel, randomized channel, oracle and chance baselines. Separate worst-world expected regret from worst realized-design regret, report conditional results for each world and seed, and include a correlated-even control (IX) and finite-sample intervals. No personal records, real actuator control, induced distress or memory alteration. A scripted investigator attains the exact optimum; no inference about subjective experience, welfare, identity continuity, or autonomous desires follows.

Methodological/normative proposal: where evidence collection can be randomized without affecting rights, use preregistered resource-constrained designs and distinguish average-case epistemic improvement from guaranteed protection. Protect each individual's safety and privacy by hard constraints, not randomized average guarantees. This is not a legal proposal or evidence that an artificial system has moral standing.

Next open question: obtain an implementable finite-sample decoder with simultaneous uncertainty in odd and even moments, and quantify the regret degradation relative to the population spectral sandwich. Investigate whether adaptive randomized designs can beat the best nonadaptive lottery for multiple rounds under pathwise budgets.
