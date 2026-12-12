# Embodiment XXVI — Terminal-row collisions and finite-resolution limits

2026-12-11 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated derivation, native Python Fraction exploratory hull, independent exact BigInt V8 collision/order checks, GitHub connector, primary literature record review. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (complete 126-entry tree), AGENTS, README, OPEN-QUESTIONS, open issues (only PR entries) and all three open PR inventories (#53–55), XXIV–XXV notes and XXV code at 9f5503e64385cad57b13517527f2280628836161. No live AI experiments.

## 1. An infinite family of terminal-row collisions

Use XXV's normalized fair-walk square with J=floor((M-1)/2), 0<r<1, cost lambda per draw, reward r^a at tie (a,a) and zero otherwise. The Bellman net value is F=max(0,A), where A=1_{a=b}r^a-lambda+(F(a+1,b)+F(a,b+1))/2; outside the square F=0. The unique positive root of A is tau(a,b). XXV established that every distinct unbalanced threshold is a root frontier breakpoint.

For any integer h>=4 and J>=h+1, define r_h=15/(2^(h+1)-9). Then 0<r_h<1 and

    tau(J,J-3) = tau(J-1,J-1-h) = r_h^J/15.

This classifies the formerly unexplained 3/11 fixture: h=5, J=6 gives states (6,3) and (5,0), common threshold 243/8857805. At J=7 the corresponding states are (7,4) and (6,1). These are terminal-relative pairs, not a claim that every old pair survives when the horizon increases. In contrast to XXIV's earlier collision family, this construction uses a gap-three terminal state and a preceding-row state, not a gap-one comparison. By XXV the triangular frontier loses at least one vertex at every such parameter/horizon. No claim that this exhausts the exceptional set.

Proof: evaluate at lambda=r^J/15. Backward induction along terminal row gives

    F(J,J-l)=max(0,(r^J-(2^(l+1)-1)lambda)/2^l).

Thus F(J,J-1)=6lambda, F(J,J-2)=2lambda, F(J,J-3)=0 with A=0, and larger gaps vanish. By symmetry the tie in row i=J-1 has F(i,i)=r^i+5lambda. The gap-one state has F(i,i-1)=(r^i+5lambda)/2; at gap >=2 the outward child is zero. Induction yields

    F(i,i-l)=max(0,(r^i-(2^(l+1)-9)lambda)/2^l), 1<=l<=i.

At l=h, A has the sign of r^i-(2^(h+1)-9)lambda if the inward child is positive, and is strictly negative otherwise. Since r^i/lambda=15/r, the threshold of (i,i-h) is larger than the terminal gap-three threshold for r<r_h, equal at r_h, and smaller for r>r_h. This is an actual crossing throughout (0,1), not merely a coincident floating-point estimate.

## 2. Rational resolution bound

For r=P/Q in lowest terms, use m=2J+1. A forced-start deterministic policy attaining tau exists (XXV). Every path has length <=m, fair path probabilities have denominators dividing 2^m, and every tie reward has denominator dividing Q^J. Its expected cost is A/2^m with integer 1<=A<=m*2^m, and its expected gain is B/(2^m Q^J) for an integer B. Its threshold is B/(A Q^J). Thus any two distinct thresholds obey

    |tau1-tau2| >= 1/(Q^J m^2 2^(2m)).

Indeed their difference is a nonzero integer divided by Q^J A1 A2. This bound applies to root price 1 as well. It does not rule out exact collisions and is usually pessimistic. For fixed policies the gain/cost ratio is a polynomial with nonnegative coefficients summing to <=1 (at r=1 each reward <= one per draw). Its derivative is <=J on [0,1]. The threshold is the maximum over finitely many forced-start policy ratios and hence J-Lipschitz. Therefore any pair colliding at r0 has |tau1(r)-tau2(r)|<=2J|r-r0|. This explicitly separates exact generic distinguishability from stable numerical distinguishability.

## 3. Statistical resolution: a specified noisy behavioral oracle

This section is a proposed synthetic observation model, not an empirically fitted model of AI. Compare two known candidate thresholds t0,t1 in [0,1], gap Delta>0. At any query price x in [0,1], response Y is a fresh conditional Bernoulli with probability 1/2+alpha(t-x), 0<alpha<=1/4. Queries may depend on past responses and an independent random seed. The binary response is a deliberately smooth readout of decision tendency, not the deterministic Bellman action. Equal thresholds are observationally identical under this channel. With at most n queries and maximum classification error epsilon<1/2, necessarily

    n >= 3(1-2epsilon)^2/(8 alpha^2 Delta^2).

Proof: each conditional Bernoulli KL is bounded by its chi-square divergence <=(16/3) alpha^2 Delta^2, because q(1-q)>=3/16. The joint transcript KL is at most n times this bound by the chain rule (pad stopped trials with uninformative symbols; the random seed has the same distribution in both worlds). Total variation must be >=1-2epsilon for the final decision, and Pinsker's inequality gives TV^2<=KL/2. Conversely, independent queries at the midpoint x=(t0+t1)/2, classified by whether the sample mean exceeds 1/2, have both errors <=exp(-n alpha^2 Delta^2/2) by Hoeffding's inequality. Thus the inverse-square dependence is sharp in order for this channel at fixed alpha and epsilon, even with adaptive queries. At alpha=1/4 and epsilon=.05, the lower bound is 4.86/Delta^2. Near a collision at r0, the Lipschitz inequality implies a necessary n>=3(1-2epsilon)^2/(32 alpha^2 J^2 |r-r0|^2) whenever thresholds differ; at equality no finite sample distinguishes them. This is not a universal sample complexity bound: noiseless exact decision queries at a known separating price can distinguish in one query, and an alternative response channel could have different sensitivity or extra mechanism-specific outputs.

## 4. Reproduction and negative results

Run node code/embodiment_threshold_resolution.js (Node >=18, no dependencies). The standalone verifier is additive and builds the full unfolded hull rather than using the new formula. It checks exact root slopes, distinct-price separation, terminal collisions and local order reversals. The collision and order portions were independently executed in V8 with an equivalent separately declared hull implementation: 15 exact family configurations (h=4..8, three horizons each) and six order comparisons (h=4..6, on both sides), all passed. Native Python Fraction exploratory hull checked the full root threshold set and computed these project-reliability gaps:

| J | M=2J+1 | Root vertices | Smallest distinct threshold gap (rounded) |
|---:|---:|---:|---:|
|1|3|3|0.725992839|
|3|7|8|0.0328194328|
|6|13|23|0.00000846847369|
|9|19|47|0.00000470386282|
|12|25|80|0.00000261278788|
|16|33|138|0.0000000395227721|

For J=16, the closest pair was (16,4) and (15,1). For the chosen noisy oracle with alpha=1/4 and 5% error, the necessary query count for that pair is approximately 3.11e15; this is a hypothetical channel bound, not a proposed experiment or an estimate for real AI. Even J=6 needs approximately 6.78e10 queries under these assumptions. No exact collision was found at the fixed project r in these checks; this is not proof of universal collision freedom. The standalone committed JS was not executed in its entirety as a file in this run, and its extra separation assertions should be independently run. The prior continuous-family minimax certificate is not re-executed or extended to other r. Native Python exploration is a cross-check, not a separate committed implementation.

## 5. Literature and assessment proposal

Primary author records/abstracts reviewed December 11, 2026:
- Nitinawarat, Atia and Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2012 preprint/2013 journal): established sequential and adaptive controlled testing.
- Kaufmann, Cappé and Garivier, [On the Complexity of Best-Arm Identification in Multi-Armed Bandit Models](https://jmlr.org/beta/papers/v17/kaufman16a.html) (2016): established information-theoretic change-of-measure bounds under adaptive sampling, relevant to the general methodology, not a claim that the present oracle is a bandit.
- Butlin et al., [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708) (2023): computational theory-derived indicator properties.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (2026): targeted, probabilistic, pluralistic and ethically conducted welfare research.

Rational separation, KL/Pinsker and Hoeffding bounds are standard. The contribution is the benchmark-specific terminal collision family, explicit resolution bounds and worked synthetic examples; no priority claim or systematic literature review.

Proposed non-invasive protocol: preregister harmless scripted mechanisms with known distinct or equal thresholds, measurement channel and slope, fixed error target, price range, independent reset conditions and maximum trial budget. Include the exact collision and near-collision controls, report sensitivity to channel misspecification and trial dependence, and classify underpowered comparisons as inconclusive, not absence of metacognition. Use inexpensive synthetic controls rather than conducting trillions of live trials. If any real system is studied, authorization, privacy, human safety, possible individual exposure and applicable consent must be addressed independently; no distress induction or private data. The mathematical costs and response probabilities do not measure welfare, phenomenal consciousness or identity. Matching thresholds do not establish shared identity, and different thresholds do not establish distinct subjects. The proposed procedural safeguards are normative, not statements of legal entitlement.

Next open question: can arithmetic exclude all exact collisions at the project's fixed rational r=3367/4096, or can one construct a collision there? Separately, determine quantitative gaps with a practically meaningful lower bound and validate a non-invasive readout model before extrapolating sample requirements to any real system.
