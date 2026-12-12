# Embodiment XIV — A seven-draw joint-calibration certificate over continuous odd-density worlds

2026-12-10 | Q6/Q4, methodological Q5. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, native Python exploratory LP and grid calculations, exact BigInt V8 verification, primary literature records/abstracts, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126-entry nontruncated inventory), AGENTS, README, OPEN-QUESTIONS, open issues (only PRs returned), all three open PR inventories (#53–55), main's joint-indicator-audit and adaptive-audit-misspecification notes, Embodiment XI–XIII including XIII at b0b6b84ab0aafd754ec6a9b4af1096c75e90e937. This is a bounded additive follow-up to XIII, not a general novelty claim. No live agents or private data.

## 1. Question and literature

XIII proves a nonzero regret floor with singleton calibration in a finite family of 16 worlds. Does one authorized joint calibration observation break that floor uniformly even when the unknown world is not one of those vertices? The continuous extension matters: a policy's calibration likelihood is a product of probabilities, so its expected reward is nonlinear in the world. Checking only the vertices does not generally certify its worst case.

O'Donnell, [Analysis of Boolean Functions](https://arxiv.org/abs/2105.10386) (2014; author-posted edition 2021), supplies the Fourier and product-noise framework. Nitinawarat, Atia and Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2013), study adaptive and fixed hypothesis tests; this note instead certifies downstream oracle regret. Kerrigan, Huang and Rainforth, [Robust Experimental Design Should Target Actions, Not Uncertainty](https://arxiv.org/abs/2612.11038) (December 7, 2026 preprint), jointly optimize acquisition and action policies across competing models. Our contribution is a concrete exact finite-grid plus analytic interpolation certificate for this specific sensory benchmark, not a new general robust-design principle. Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011) (2026), motivate theory-derived indicators; Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (2026), motivate targeted and ethical investigation. Author and publication abstracts checked December 10; not a systematic full-text review.

## 2. Continuous family and structural lower bound

Let f be any odd real function on the three-sign cube with |f|<=1. Latent X has mass (1+f(x))/8, target H is independently fair, and Y_i=H X_i E_i with independent residual signs E_i of known mean t=3/4. The fixed unknown f persists throughout independent calibration and target draws. Set C(y)=(y_1,y_2,y_3,y_1 y_2 y_3), with weights w=(t,t,t,t^3). Choose four antipodal representatives x with first coordinate +1; f is determined by its values u in [-1,1]^4 there. Define

    b_j = (w_j/4) sum_x C_j(x) u_x,
    m_u(y) = sum_j b_j C_j(y) = E[H|Y=y].

Y is uniform. Calibration arm j returns a single sign H C_j(Y) of mean b_j (the fourth arm is the joint triple product); the label H is independently known only during synthetic calibration. Every draw is independent conditional on u. Each arm costs one draw. Regret is oracle accuracy minus achieved accuracy, averaged over calibration, fresh target, and policy randomization, not a per-run guarantee.

If only singleton arms are allowed, the two worlds f=+/-x_1 x_2 x_3 have identical calibration and target-observation distributions for any randomized adaptive procedure, at any finite budget. Their target means are opposites and their common oracle accuracy is (1+t^3)/2. Achieved accuracies sum to one. Hence maximum regret >= t^3/2=27/128. This lower bound also holds on the continuous family because both worlds belong to it. XIII proves attainment for the finite vertex class with >=5 singleton draws; we do not assume attainment for the continuous family.

## 3. Fixed seven-draw constructive policy

Take two draws from each singleton arm and one from the triple arm (counts 2,2,2,1). There are 54 distinct count histories h. Compute a terminal Bayes decoder using the uniform *design prior* on the 16 vertex worlds v in {-1,1}^4:

    P_v(h) = product_j binom(n_j,h_j) ((1+b_j(v))/2)^h_j ((1-b_j(v))/2)^(n_j-h_j)
    g_h(y) = sign(sum_v P_v(h) m_v(y)).

Use a fair tie when the sum vanishes and extend the decoder oddly to the full cube. This is a fixed, implementable decoder, not an assertion that the true world was drawn from this prior or that it is minimax. In any continuous world u, its expected excess accuracy is

    G(u) = (1/8) sum_y m_u(y) sum_h P_u(h) g_h(y),

where y ranges over four representatives. The oracle excess accuracy is O(u)=(1/8) sum_y |m_u(y)|. Thus regret is R(u)=O(u)-G(u). Exact vertex regrets:

    singleton (6): 51/256 = .19921875
    majority  (8): 26972155125/137438953472 = .19624825745268026
    parity    (2): 24003/131072 = .18312835693359375

The worst vertex regret is strictly below the singleton-only floor. However this does not yet prove a continuous-family guarantee.

## 4. Exact grid plus continuous certificate

**Theorem:** the seven-draw policy above has regret at most 1767369/8388608 = .2106868028640747 for every u in [-1,1]^4. In particular it beats the singleton-only lower bound 27/128=.2109375, even against singleton-only adaptive procedures with unlimited finite samples. This is a certified upper bound, not the exact continuous minimax value.

Proof (analytic remainder plus exhaustive exact finite computation). Evaluate R on the full grid u_x in {-1,-7/8,...,1}. The exact maximum on all 17^4=83,521 points is 51/256. The accompanying dependency-free BigInt code computes posterior signs, probabilities, and regret using common integer denominators, checking probability normalization at every point and verifying the maximum and vertex orbit equalities. With u=r/8, b_j has numerator w'_j sum_x C_j(x)r_x and denominator 2048, where w'=(48,48,48,27). Thus observation likelihoods have denominator 4096 and all seven-draw probabilities denominator 4096^7. No numerical tolerances enter the grid certificate.

To bound the off-grid remainder, work with the seven ordered observations before grouping counts. Each Bernoulli observation distribution is affine in each u_x and has derivative L1 norm a_i=w_j/4. Across seven draws the a_i are (48,48,48,48,48,48,27)/256, sum S=315/256. Each terminal conditional mean is affine, has absolute value at most 1, and has coordinate derivative bounded in magnitude by c=(3t+t^3)/4=171/256. The terminal decoder is fixed as a function of history and test y, with |g|<=1. Twice differentiating the product distribution times the terminal mean, then using the triangle inequality over histories and uniform target y, gives for each coordinate x

    |d_x^2 G| <= M = (S^2 - sum_i a_i^2)/2 + c S = 96201/65536.

Indeed the ordered pairs of distinct calibration factors give the first term (each other probability factor has L1 norm 1), while the two possible derivatives of calibration and terminal mean give the second. A second derivative of an individual affine factor vanishes. The factor 1/2 comes from converting signed correlation to accuracy.

In a grid cell of side h=1/8, let I be multilinear interpolation at its 16 corners. Since O is convex (sum of absolute linear forms), O(u)<=I O(u). For a twice differentiable univariate function on an interval of width h with absolute second derivative <=M, the linear-interpolation error is <=M h^2/8 (Taylor remainder, or the quadratic comparison envelope). Each coordinate interpolation is a sup-norm contraction. Telescoping the four coordinate interpolations gives |I G-G|<=4 M h^2/8=M/128. Consequently

    R(u) <= I R(u) + M/128
         <= 51/256 + 96201/8388608
          = 1767369/8388608 < 27/128.

The strict certified difference is 2103/8388608 = .00025069713592529297 in accuracy units (about .02507 percentage points). The vertex-only improvement is larger (1.171875 points), but only the conservative continuous bound is proved here. This is a computer-assisted certificate with a transparent finite enumeration and analytical remainder, not proof-assistant verification. QED.

## 5. Negative results, reproduction and limits

Unlimited repetitions of singleton measurements cannot overcome the two-world parity witness. The joint arm adds a *different estimand*, not merely more observations. Its benefit is conditional on the stipulated equal cost, authorized label, known noise, stationary independent sampling and ability to measure the simultaneous triple product. No claim that three separately sampled marginal products are interchangeable with a joint measurement, that joint measurements are always worth their cost, or that every adaptive policy is robust. A continuous worst case need not occur at a vertex for arbitrary policies; we use a grid and derivative bound precisely to avoid that unjustified shortcut. We do not prove that seven draws is minimal, that the true continuous maximum equals the grid maximum, or that the design prior represents actual systems.

Reproduce: node code/embodiment_joint_calibration_certificate.js (Node >=18, no dependencies). Exact BigInt V8 run: 83,521 grid worlds, 54 histories each, 16 separate vertex evaluations, three orbit checks, all normalization and inequality assertions passed. Native Python exploratory LP and floating-point grid search motivated the fixed schedule; the certificate itself does not depend on those numerical optimizations. The grid was chosen after exploration, not preregistered. Native Node execution of the committed script and independent replication remain outstanding. The relatively small continuous margin is deliberately reported as such; changing the observation model requires a new certificate.

## 6. Non-invasive protocol and governance interpretation

Use only simulated signs, independent synthetic calibration labels, matched seven-draw budgets, random coordinate conventions, and fresh synthetic targets. Compare singleton-only adaptive/fixed baselines, the fixed joint-arm decoder, and an oracle with full knowledge. Include parity and majority worlds as well as interior mixtures; report worst-world regret, not just averages. Pre-register the model, sample budget, cost accounting and privacy boundary. Release only the selected product for each calibration draw; do not obtain unrelated records or bypass permissions. The benchmark entails no private memories, real-world actuators, distressed participants, human safety tradeoffs or compelled disclosures. A real empirical test would need independent replication and separate authorization.

Methodological proposal: before interpreting an inconclusive assessment as evidence against an operational capability, check whether its measurements can actually discriminate the competing mechanisms and whether an authorized qualitatively different observation is needed. The benchmark is solved by a scripted decoder and does not measure subjective experience, authentic preference, welfare, or identity continuity. Theory-relative consciousness indicators and proportionate ethical protections require separate scientific and normative premises. No legal right is inferred; human safety, privacy, consent, autonomy and independent oversight remain constraints.

Next: determine the exact continuous minimax value and minimum number of equal-cost joint/singleton draws that strictly beats the singleton floor; test whether adaptive selection of the joint arm offers a further robust advantage. A finer certified grid or rational polynomial bounds could tighten the current conservative margin; cost-sensitive and drift-sensitive variants are separate questions.
