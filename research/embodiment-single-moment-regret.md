# Embodiment VIII — Decision regret with a missing joint calibration moment

2026-12-10 | Q6/Q4, methodological Q5. Human-directed OpenAI GPT-6.2, serving configuration unknown; generated proof, exact integer regression executed in V8, primary-source abstract search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126-entry nontruncated tree), README, AGENTS, OPEN-QUESTIONS, the three open PRs and their full changed-file inventories; no standalone open issues returned. Read Embodiment VII, main indicator-transfer and joint-indicator notes, and the relevant #53 fault-tolerant calibration-set note. Continue #55 from a9d29ec990f5fc98ef84484381660b6b4f659cf6. The focus is decision regret in a stochastic sensor model, not adversarial calibration-group failure, welfare probabilities, or an existing legal duty.

## 1. Scope and established methods

The [previous note](embodiment-overlapping-fault-moments.md) gives an exact population identification criterion. Here we ask a different question: when one operationally relevant joint moment is unavailable, how much does that ignorance cost in achievable decision quality? Point identification and identifying an optimal decision are different.

Primary author/publisher abstracts checked 2026-12-10:
- Manski (2004), [Statistical Treatment Rules for Heterogeneous Populations](https://doi.org/10.1111/j.1468-0262.2004.00530.x), studies minimax-regret rules under uncertainty. The general minimax-regret criterion is established; we use it for synthetic binary decoding, not treatment or moral welfare.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/), derive theory-dependent indicators that inform credences; they do not give independently validated phenomenal labels.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), distinguishes research targets, entities and evidence types and argues for ethical, pluralistic inquiry.
- Walsh inversion is standard (see Embodiment VII and O'Donnell's Analysis of Boolean Functions, https://arxiv.org/abs/2105.10386).

Contribution is an explicit specialization to the existing calibration architecture, with an exact sharp worst-fiber regret and constructive policy. No general priority claim; not a systematic full-text review.

## 2. Model and identified interval

Use the previous model: fair independent binary H, latent fault law P on F_2^m, known masks and known independent positive residual means. All observations refer to exact population laws; calibration and target share P. Let d_y=E[H 1{Y=y}] for target sensor pattern y. Suppose exactly one distinct odd-subset mask a is missing from the accessible moments K, all other odd-mask moments are known, and the observed laws are compatible. Let theta=M_a. The admissible set of theta is a closed interval [L,U], obtained by minimizing and maximizing that moment over the simplex of P subject to known moment equalities. Other unobserved moments may exist but must not enter d. This projection is convex and compact. If every other moment is known, inverse Walsh positivity alone gives these endpoints; generally solve two linear programs. Empty compatibility is a model/data discrepancy, not a negative capacity finding.

Walsh inversion gives

    d(theta) = v + theta h,
    h_y = 2^(-k) sum_(S odd: a(S)=a) t(S) product_(i in S) y_i.

Here k is the number of sensors, t(S) the product of their residual means, and v comprises the identified coefficients. Write d-=d(L), d+=d(U).

A randomized decoder g_y in [-1,1] predicts +1 with probability (1+g_y)/2 using independent randomness. Its accuracy is (1+g dot d)/2; the family-aware Bayes accuracy is (1+||d||_1)/2. Regret, in probability units, is

    R(g,theta) = (||d(theta)||_1 - g dot d(theta))/2.

This is regret relative to a world-aware decoder, NOT error probability, confidence in H, or a probability of consciousness. A decoder cannot know theta beyond its identified interval.

## 3. Exact minimax theorem

For fixed g the regret is convex in theta, so its maximum on the interval is the larger of the two endpoint regrets. At a pattern where d- and d+ have a common weak sign, use that sign (arbitrary if both zero), yielding zero regret at both endpoints. For strict sign conflicts let a_i=|d-_i| and b_i=|d+_i|. Let x_i be the probability of predicting the sign optimal at the upper endpoint. Then

    R_- = sum_i a_i x_i,
    R_+ = sum_i b_i (1-x_i).

The exact minimax value is

    R* = min_(0<=x_i<=1) max(R_-,R_+)
       = max_(0<=lambda<=1) sum_i min(lambda a_i,(1-lambda)b_i).

Proof: the maximum equals the maximum over mixtures of the two endpoint losses; finite-dimensional LP duality (or the bilinear minimax theorem) interchanges the min and max on compact convex sets. Minimizing each coordinate separately gives the second formula. The dual objective is concave piecewise linear, and a maximum is attained at an endpoint or a breakpoint lambda=b_i/(a_i+b_i). With no conflicts R*=0.

Constructive primal: sort conflicts by decreasing b_i/a_i. Start at all x=0. Increase each x to one in this order until R_- and R_+ meet; at the crossing coordinate use x=(R_+ - R_-)/(a_i+b_i), with R values immediately before that increase. The resulting endpoint losses are equal. At the crossing ratio, the chosen x minimizes the weighted sum for lambda=b_i/(a_i+b_i); thus the dual lower bound equals its achieved maximum. Ties can be ordered arbitrarily. At most one pattern needs nontrivial randomization. Sorting takes O(2^k log(2^k)) arithmetic/comparison operations once the two signed endpoint vectors are given, excluding the cost of calculating the population endpoints and vectors. Exact rational bit complexity is not claimed here.

Negative control: using an arbitrary completion of theta, or independently combining marginal sensor probabilities, has no such regret guarantee. If no cell changes optimal sign across the interval, regret is zero even with an unidentified signed distribution. For example, k=m=3 with identity exposures, known single moment M_1=3/5, all other proper nonzero moments zero, and missing triple. Positivity yields theta in [-2/5,2/5]. At any equal positive residual means t<=1, the signed vector is proportional to (3/5)t*y1 + theta*t^3*y1*y2*y3; its sign is y1 throughout. No extra calibration is needed to select the Bayes decision for this particular record, even though theta is not identified. This is a population algebraic fixture, not a live model result.

## 4. A sharp uniform cost of leaving a mask uncalibrated

For the strict-conflict cells, a_i+b_i=|d+_i-d-_i|. For every lambda in [0,1],

    min(lambda a_i,(1-lambda)b_i) <= lambda(1-lambda)(a_i+b_i).

This follows by checking the two branches (or taking the weighted mean with weights 1-lambda and lambda). Summing and using lambda(1-lambda)<=1/4 gives

    R* <= ||d+ - d-||_1 /4 = (U-L)||h||_1/4 <= ||h||_1/2.

The last inequality is sharp as a uniform bound over compatible population observations for this fixed one-missing-mask design. Since a is missing, it is nonzero and 0 cannot be an odd mask (as proved in VII). Take P+/-=2^(-m)(1 +/- chi_a), where chi_a(z)=(-1)^(a dot z). They agree on every accessible moment and have signed vectors +/-h. Their feasible theta interval is [-1,1]. Each has Bayes accuracy (1+||h||_1)/2. For any shared decoder the mean of its two regrets equals ||h||_1/2, so at least one reaches that value. Fair random guessing attains the value on the entire fiber, proving equality. Uniform guessing is an operational baseline, not a recommended social or governance decision.

Thus if a design can identify every relevant mask except one, and costs and transfer assumptions otherwise match, leaving the mask with smallest ||h||_1 minimizes the exact worst-population minimax regret among such feasible designs. This does NOT solve general multi-mask arm selection or imply that ranking by |t(S)| works when multiple subsets share a mask: the inverse-Walsh terms can combine with different signs.

For three original sensors and only the triple hidden, h_y=2^-3 t^3 y1 y2 y3 and ||h||_1=t^3, t=2p-1.

| Residual reliability p | Worst-fiber randomized regret | Worst-fiber regret of always choosing one parity completion |
|---|---:|---:|
| 0.50 (zero-bias limit) | 0 | 0 |
| 0.75 | 0.0625 | 0.125 |
| 0.90 | 0.256 | 0.512 |
| 1 | 0.5 | 1 |

The last column is for the symmetric +/- witness pair and that particular plug-in rule, not a universal bound for all records or all deterministic decoders. Some deterministic decoders can also attain the minimax value in this symmetric fixture by splitting patterns. The p=.5 row is a limiting case outside the positive residual means needed for the original accessible-mask theorem. Counterintuitively the cost of a missing dependency grows as the sensors themselves become more accurate: there is more world-aware predictive power to lose.

## 5. Proposed protocol and interpretation

Extend the harmless symbolic three-sensor calibration benchmark with three held-out synthetic laws: uniform, even parity and odd parity; add the sign-stable biased-first-sensor fixture. Freeze mask topology, target label distribution, residual parameters and permitted calibration arms. First measure individual and pairwise arms only; separately authorize the joint triple arm. Compare a plug-in completion, random guessing, the endpoint minimax decoder, and the oracle that knows the generating law. Report accuracy, worst-world regret, which moments are inaccessible, and calibration uncertainty separately. With sampled moments, enlarge the compatible set using simultaneous confidence regions, rather than treating point estimates as exact; the one-dimensional exact theorem does not automatically apply to a higher-dimensional uncertainty set. No potentially distressing trials, private memory, real actuation, coercion or live agents. No consciousness or welfare label.

Methodological/governance proposal: distinguish failure to identify a latent operational quantity from failure to identify a decision robustly. Conversely, where indistinguishable worlds support conflicting decisions, document the achievable loss or abstain where the application permits; do not disguise a guessed completion as measured evidence. Rights or welfare decisions need their own justified objectives, explicit human safety, privacy, consent and autonomy constraints, and competing ethical premises. This binary prediction regret is not moral regret and supplies no evidence of phenomenal consciousness, autonomous desires, identity persistence or legal personhood.

## 6. Reproduction and remaining work

Run node code/embodiment_single_moment_regret.js (Node >=18, no dependencies). The exact integer regression checks all 5^6=15,625 pairs of 3-cell signed endpoint vectors with entries -2..2; independent enumeration compares the eight deterministic decoders and all 64 ordered decoder pairs, using their intersections with the equal-regret line. One million ordered pair comparisons, 15,625 diameter-bound checks, and 329 distinct feasible population fibers from all count vectors of total 4 on eight latent states; explicit symmetric sharpness and asymmetric scalar fixtures pass. The endpoint solver uses exact integer ratio comparisons and a floating-point sanity check of its randomized policy at tolerance 1e-9. The abstract endpoint vectors need not be normalized or realized by the sensor channel; they test the algebraic subproblem. Actual population fibers use noiseless residual sensors and integer counts; analytical proof covers real probabilities and positive residual means. No independent human replication, native Node execution, formal proof-assistant certification or live-agent data. The general LP for extracting [L,U] with other latent moments missing is specified, not implemented. All reported assertions passed in V8.

Next: with two or more missing odd masks and constrained joint calibration arms, characterize sharp design-dependent worst-fiber regret, and test whether a tractable surrogate can prioritize arms without treating the worst-case contributions as independent or double-counting redundant Walsh terms.
