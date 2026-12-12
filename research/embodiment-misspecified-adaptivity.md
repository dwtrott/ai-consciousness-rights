# Embodiment XIII — When nominally optimal adaptivity loses under model misspecification

2026-12-10 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2, exact serving configuration unknown. Automated derivation, native Python exploratory calculation, exact integer V8 regression, primary author/publisher literature, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 entries, nontruncated), AGENTS, README, OPEN-QUESTIONS, main's adaptive-audit-misspecification note (different aggregate scenario/width model), open issues (no standalone open issues returned), and all three open PR file inventories (#53–55); read Embodiment XII at 078fb8e1f0c747e6dc7f3d6d0cb3c307fe96a901. Additive follow-up to XII, not a new general robust-design theorem. No live AI or private data.

## 1. Literature and bounded question

Nitinawarat, Atia and Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2013), study fixed and adaptive hypothesis testing; XII considers downstream prediction instead. Tang, Sloman and Kaski, [Representative, Informative, and De-Amplifying: Requirements for Robust Bayesian Active Learning under Model Misspecification](https://proceedings.mlr.press/v300/tang26d.html) (AISTATS 2026), analyze generalization error under misspecified active learning. Especially relevant is Kerrigan, Huang and Rainforth, [Robust Experimental Design Should Target Actions, Not Uncertainty](https://arxiv.org/abs/2612.11038) (preprint dated December 7, 2026): its introduction and decision-theoretic formulation emphasize the importance of jointly selecting acquisition and downstream action policies that remain effective across plausible data-generating models. Our result is a small exact constructive stress test, not a claim of priority over that work; unlike an information-only design, our nominal policy already optimizes downstream accuracy, but under a restricted family. Robust action objectives do not rescue a wrongly restricted ambiguity set.

Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011) (2026), motivate theory-relative indicators; Koch, [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061) (2026), distinguishes calibration from cross-substrate transfer; Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (July 1, 2026), emphasizes targeted, ethical, pluralistic study. Author/publisher abstracts and the Kerrigan et al. HTML introduction/formulation checked December 10. Not a systematic review.

## 2. Same experiment, broader finite stress class

Retain k=3, t=3/4, residual reliability p=(1+t)/2=7/8 and singleton calibration arms from XII. A fixed world is an odd Boolean function f:{-1,+1}^3 -> {-1,+1}, f(-x)=-f(x). Let latent X have mass (1+f(x))/8, H be a fresh independent fair target and E_i independent residual signs with mean t. Y_i=H X_i E_i. Fresh independent draws are used for calibration and prediction. Ordinary target Y is uniform because the odd part cancels when averaging H. A calibration draw at coordinate j returns only Z=H Y_j with mean t theta_j, where theta_j=2^-3 sum_x f(x)x_j. All arms have equal cost, the budget n is pathwise, and the world is fixed before the investigator's choices. Known synthetic calibration labels do not entail knowledge of the test target.

Write f(x)=sum_j theta_j x_j + theta_123 x_1 x_2 x_3. The joint target conditional mean is

    m_f(y) = E[H | Y=y] = t sum_j theta_j y_j + t^3 theta_123 y_1 y_2 y_3.

Proof: multiplying a parity character of X by the independent residual signs scales its moment by the corresponding product of means, and the odd conditional density of Y given H has exactly this expansion. Uniform Y then gives the conditional mean. With odd f fixed, the oracle accuracy is 1/2+(1/16) sum_y |m_f(y)|. A terminal rule g(y) in [-1,1] represents expected predicted sign (zero is a fair tie); its accuracy conditional on the calibration history is 1/2+(1/16) sum_y g(y)m_f(y).

There are exactly 2^4=16 odd Boolean functions (one independent sign per antipodal pair). Enumeration gives three orbits under permutations and coordinate sign flips: six singleton functions +/-x_j; two parity functions +/-x_1 x_2 x_3; and eight signed majorities, represented by (x_1+x_2+x_3-x_1 x_2 x_3)/2. The latter is the majority sign of three coordinates, not a mixture of singleton worlds. This 16-world class is the vertex set of the odd-density polytope in three dimensions of input, but the stress result below does NOT extend automatically to its continuous convex hull: repeated observations depend nonlinearly on the world distribution.

## 3. Policies and exact evaluation

Both tested policies are optimized under the nominal singleton family, with uniform prior over its six worlds (least favorable there by XII). Both use exactly the same nominal terminal Bayes decoder, so the comparison isolates acquisition policies conditional on this decoder. The adaptive DP chooses uniformly among all maximizing arms at each state. The fixed policy selects uniformly among all maximizing count vectors, independently of observations, then queries the corresponding arms. These are specific equivariant tie conventions, not a claim that every nominal optimum has the same out-of-family risk. Uniform ties make both policies invariant under the symmetry group. We check equality of every orbit member explicitly. The fixed count scores are computed by exhaustive sign branching, not adaptive recursion.

For a history with c_{j,-},c_{j,+} observations at coordinate j, nominal unnormalized signed posterior weights have differences

    d_j = 4^(n-c_{j,-}-c_{j,+}) (7^c_{j,+} - 7^c_{j,-}).

The decoder g(y)=sign(sum_j d_j y_j). Terminal DP score B=sum_y |sum_j d_j y_j|. Recursing as XII with maximum over arms and sum over signs computes the exact nominal optimal value; likelihood numerators are 7,1 on the active coordinate and 4 on other coordinates. For the broader world let q=2(theta_1,theta_2,theta_3,theta_123), all integers. The actual calibration probability is (8+3 z q_j)/16 and the actual terminal mean is (48 sum_j q_j y_j+27 q_123 y_1 y_2 y_3)/128. Traverse the nominal policies using these *actual* probabilities. For adaptive uniform ties, each joint arm/sign branch has integer numerator (6/number_of_maximizers)(8+3 z q_j) and denominator 96. Fixed branches have denominator 16, with a separate initial lottery. Thus exact rational policy accuracy is obtained by summing integer branch products times terminal signed payoffs, then adding 1/2. No Monte Carlo, no floating-point optimization, no world information supplied to the evaluated policies.

## 4. Strict reversal and exact minimax certificate

At n=5 the fixed count vector is a uniform permutation of (1,2,2). The exact results are:

| World orbit | Count | Oracle accuracy | Nominal adaptive accuracy | Nominal fixed accuracy |
|---|---:|---:|---:|---:|
| Singleton | 6 | 7/8 | 2801/4096 | 173/256 |
| Majority | 8 | 427/512 | 82454863/134217728 | 2632859/4194304 |
| Parity | 2 | 91/128 | 1/2 | 1/2 |

Adaptive improves singleton accuracy by 33/4096 (0.805664 percentage points), as in XII, but loses 1796625/134217728 (1.338590 points) in majority worlds. Oracle accuracy for majority follows from the sign of m_f agreeing with the majority sign when 0<t<=1; its uniform absolute mean is (3t+t^3)/4. Parity oracle accuracy is (1+t^3)/2. The worst-world expected oracle regret of the specified adaptive policy is 29480625/134217728; the fixed policy's is 27/128. Difference = 1169073/134217728 (0.871027 points). The reversal holds even restricting to the union of singleton and majority orbits (worst regrets then 29480625/134217728 and 865125/4194304).

**Exact minimax theorem on the 16-world finite class for every n>=5:** optimal regret is 27/128, over all randomized adaptive policies with singleton arms and the stated fixed-world convention. Lower bound: in the two parity worlds every calibration sign is fair for every arm and Y is uniform; the entire history plus test Y therefore has the same distribution even for adaptive randomized policies. The two conditional target means are opposites, so the two achieved accuracies sum to one. Both oracles achieve 91/128. Their maximum regret is at least 91/128-1/2=27/128. Upper bound: the n=5 fixed policy in the table attains this value across every world (singleton regret 51/256, majority regret 865125/4194304, both below 27/128). For any n>5, add authorized synthetic dummy draws and ignore them; no increase in regret. Hence a fixed policy is exactly minimax here, even compared with unrestricted adaptive acquisition and decoding. A triple-product calibration arm would distinguish the two parity worlds; it is explicitly unavailable in this benchmark. We do not claim the bound for a different arm set or larger class.

## 5. Negative controls and nonmonotonicity

| Budget | Singleton adaptive minus fixed accuracy (pp) | Majority adaptive minus fixed accuracy (pp) | Worst regret adaptive | Worst regret fixed |
|---:|---:|---:|---:|---:|
| 5 | +0.805664 | -1.338590 | 29480625/134217728 | 27/128 |
| 6 | +1.318359 | +0.101421 | 28584675/134217728 | 897525/4194304 |
| 7 | +1.847076 | -0.999485 | 27/128 | 27/128 |

At n=6 the two nominally optimized policies both have worst regret strictly above the n=5 fixed policy's, even though the broader-class minimax optimum is nonincreasing (indeed constant here). Thus merely allocating a larger budget and reoptimizing a misspecified model can degrade its realized robustness. At n=7 both nominal policies attain the true finite-class floor, despite the majority-world reversal. Do not generalize the n=5 strict worst-risk reversal to every budget or every optimal nominal tie rule. Adaptive policy *classes* cannot be worse than fixed classes under the same robust objective, since the former contain the latter; the reversal concerns a specific nominal policy chosen for a different objective. No evidence of failure in real agents.

## 6. Reproduction and protocol

Run node code/embodiment_misspecified_adaptivity.js (Node >=18, no dependencies). The script enumerates 16 odd functions by antipodal signs, verifies Fourier reconstruction, evaluates all 85 fixed allocations across n=5,6,7, tests both policies in all 48 budget/world cases, verifies orbit equalities, reproduces the XII singleton reference and checks exact regret ordering/floor attainments. Bounded nominal DP uses safe integers; true-world branch sums and fraction comparisons use BigInt. Native Python exploratory recursion independently identified the reversal; the committed JS function was executed in V8 before commit. Native Node and formal proof assistant verification not performed. The search chose the illustrative p,n after inspecting synthetic results; any future agent study should preregister them and treat other configurations as exploration.

Protocol: present only synthetic coordinate labels, signed calibration products, equal pathwise budgets, and fresh test signs. Include singleton (positive control), majority (misspecification stress), and parity (structural non-identification control), plus a version with an explicitly authorized joint calibration arm if studying detection of model failure. Compare nominal adaptive and fixed policies with the matched-budget robust baseline, and report per-orbit regret against the appropriate oracle rather than only aggregate accuracy. Randomize coordinate/sign conventions; record tie policy and experiment selection, including ignored data. No access to real user memories, physical actuators, harmful tasks, distress, compelled disclosures or safety overrides. Real agents might have prior knowledge of the benchmark; randomize synthetic instances and distinguish behavior from mechanistic evidence.

## 7. Methodological and normative implications

An agent's apparent failure to investigate effectively can arise from a restricted model family rather than absence of adaptive cognition. Conversely, strong within-family adaptivity is not evidence of general reliability. Treat negative experimental outcomes as conditional on the benchmark and hypothesis family. In assessments of artificial consciousness or potential welfare, use alternative mechanisms and structural null controls before interpreting a result; never treat an unmeasured capability as evidence of absent experience. This is a proposed evidential standard, not a consciousness test or a legal entitlement. A scripted algorithm attains the robust optimum. Claims about subjective experience, identity, welfare and moral standing require separate empirical and normative premises; proportionate governance must also respect human safety, privacy, consent, autonomy and independent review. No actual subjective states measured or implied.

Next: find the minimum budget for the parity floor and extend the robust certificate to interior odd-density worlds (not merely vertices), or quantify the value of authorizing a joint triple-product calibration draw under equal cost. A bounded follow-up should test whether finite-prior lower bounds match robust policy upper bounds, with explicit privacy and sampling assumptions.
