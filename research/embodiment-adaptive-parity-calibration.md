# Embodiment XII — Exact finite-budget adaptive calibration in hidden singleton worlds

2026-12-10 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2, exact serving configuration unknown. Automated derivation, primary author/publisher abstracts, native Python cross-check of headline values, exact bounded-integer V8 regression, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 entries, nontruncated), AGENTS, README, OPEN-QUESTIONS, open issues (none apart from PRs), all open PR inventories (#53–55), Embodiment XI at 9b08e7b35de1a401468a9a3493e8c3f6f2be2d2e, X, main's anytime-stratified-validation and welfare-decision-value notes. This is a finite-budget stochastic follow-up to X–XI, not a new generic controlled-sensing theorem or an institutional allocation result.

## 1. Literature and scope

Nitinawarat, Atia and Veeravalli (2013), [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858), DOI [10.1109/TAC.2013.2261188](https://doi.org/10.1109/TAC.2013.2261188), establish adaptive gains for some multihypothesis tests and asymptotic limits for binary tests. Naghshvar and Javidi (2013), [Sequentiality and Adaptivity Gains in Active Hypothesis Testing](https://arxiv.org/abs/1211.2291), DOI [10.1109/JSTSP.2013.2261279](https://doi.org/10.1109/JSTSP.2013.2261279), separate fixed-budget adaptivity from variable stopping; their [Active sequential hypothesis testing](https://arxiv.org/abs/1203.4626) uses dynamic programming. The present contribution is an exact finite-budget *downstream prediction regret* benchmark, rather than a hypothesis-classification error exponent. Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), motivate theory-relative operational indicators; Koch (2026), [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061), distinguishes indicator calibration from substrate transfer; Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), motivates ethical targeted studies. Author abstracts and publication records checked December 10, 2026; not a systematic full-text review. No mathematical priority claim.

## 2. Model

Let k>=2, 0<t<=1, and let a fixed unknown world be (j,s), j in {1,...,k}, s in {-1,+1}. The latent fault vector X on the sign cube has density 1+s x_j relative to uniform: coordinate j is deterministically s and the others independent fair signs. A fresh fair target H and independent residual signs E_i with mean t generate Y_i=H X_i E_i. The distribution of Y is exactly uniform in every world; the conditional mean E[H|Y=y,j,s]=s t y_j. An oracle knowing the world predicts H with accuracy (1+t)/2. An investigator receives n authorized calibration draws before predicting a fresh H from Y. Each draw chooses a single coordinate a, observes Z=H Y_a with independent known synthetic H, and returns a sign with mean s t if a=j, zero otherwise. Each trial uses fresh independent X,E,H conditional on the fixed world. A calibration draw releases only the chosen product Z, no other coordinates or private records. All arms have equal cost; n is fixed pathwise; no drift or selection-dependent world. This singleton family is a strict subfamily of X–XI's arbitrary odd density model. No assumption that real systems have this structure.

Goal: minimize worst-world expected accuracy regret against the oracle. Terminal actions may randomize; calibration may adapt to past signs and randomize. Distinguish fixed allocations (including randomized lotteries over schedules independent of observations) and adaptive allocations. Regret averages over calibration noise, target and private randomization in a fixed world, not over an adversary that changes the world after seeing choices.

## 3. Exact minimax reduction and dynamic program

Uniform prior over 2k worlds is least favorable, for both policy classes. Lower bound: maximum regret is at least uniform-prior mean regret. Upper bound: randomize uniformly over coordinate permutations and independent coordinate sign reversals, transform observations, arms and terminal decoder consistently, and apply any uniform-prior optimal policy in the transformed frame. These symmetries preserve observation probabilities, target reward, budget and policy class and act transitively on worlds. The symmetrized policy has identical risk in every world, equal to the original uniform-prior average. This proves equality, and does not require positing an actual uniform population of systems. A fixed design may require a lottery to attain this minimax value; do not compare against an artificially restricted deterministic schedule.

For rational reliability p=(1+t)/2=A/D with even D, represent posterior by unnormalized integer weights w_{j,s} (initially all 1). Define likelihood numerator L_{j,s}(a,z) = D/2 for a!=j; A for a=j and z=s; D-A otherwise. Update w^{a,z}_{j,s}=w_{j,s}L_{j,s}(a,z). Define

    B(w)=sum_{y in {-1,+1}^k} |sum_j y_j (w_{j,+}-w_{j,-})|.
    F_0(w)=B(w).
    F_n(w)=max_a [ F_{n-1}(w^{a,-}) + F_{n-1}(w^{a,+}) ].

The terminal Bayes rule predicts sign(sum_j y_j(w_{j,+}-w_{j,-})), with fair tie breaking. Target Y is uniform independently of the history, and weighted accuracy above chance is t/2 times the signed posterior average; maximizing pointwise gives B(w). Summing the two unnormalized branch contributions cancels the need to divide by posterior mass. Backward induction gives F_n exactly. Randomized actions cannot improve the Bayes maximum because an average cannot exceed the largest branch value. Uniform-prior optimum, followed by the symmetry construction, attains minimax.

Put M_n=F_n(1)/(2k 2^k D^n). Then exact adaptive minimax regret is

    R_ad(n)=t(1-M_n)/2.

For fixed allocations, maximize the same terminal sum over count vectors n_1+...+n_k=n. For each count vector, sum B(w(h)) with multiplicity product_j binom(n_j,h_j) over positive-sign counts h_j. Here w(h) is the product of likelihood numerators per world. Order does not matter conditional on the fixed world. A lottery independent of signs cannot improve the uniform-prior optimum; symmetry again makes it minimax. Thus the fixed-design formula is also exact over randomized nonadaptive designs. These recurrences are finite, not a polynomial-time claim in k or n. The pure singleton minimax values are lower bounds for the corresponding broader class with identical available arms; strict separation of these lower bounds does NOT establish a strict separation of the broader minimax values.

## 4. Negative result and finite-budget strict separation

With zero draws, R=t/2. For one or two draws, both minimax classes have M=t/k, hence R=t/2-t^2/(2k). Proof using likelihood ratios relative to fair signs: one observation yields one nonzero signed weight difference of magnitude 2t. Two observations on the same coordinate yield difference of magnitude 4t when signs match and zero otherwise; the fair reference history average magnitude is 2t. Two distinct coordinates yield two differences of magnitude 2t, and the uniform target average of the absolute signed sum is 2t. For each outcome of the first observation, both possible second-arm categories have the same continuation sum by the same calculation, so adapting the second choice cannot help. Divide the averaged terminal norm by 2k. This equality is for downstream prediction, not identification of the exact world.

For three sensors at p=7/8 (t=3/4), exact normalized scores and accuracy gains:

    n    fixed M              adaptive M             adaptive accuracy gain
    0    0                    0                      0
    1    1/4                  1/4                    0
    2    1/4                  1/4                    0
    3    3/8                  3/8                    0
    4    105/256              105/256                0
    5    15/32                251/512                33/4096
    6    129/256              69/128                 27/2048
    7    551/1024             9623/16384             2421/131072
    8    1165/2048            642855/1048576          139125/8388608

At n=7 the best fixed count vector is a permutation of (1,3,3) (no uniqueness claim). The fixed minimax regret is 1419/8192=17.32177734375 percentage points, the adaptive regret 20283/131072=15.474700927734375 points, gain 1.847076416015625 points. Oracle accuracy is 87.5%, fixed minimax accuracy 70.17822265625%, adaptive 72.025299072265625%. This is a strict finite-horizon improvement over every randomized fixed design, at identical pathwise budgets. For k=2, p=.75, n=8, normalized scores are 2209/4096 vs 555/1024, another strict gap. The effect is modest and depends on reliability and budget. No uniform superiority of adaptive sensing beyond weak dominance; the small-budget theorem gives exact null results.

## 5. Reproduction and limitations

Run node code/embodiment_adaptive_parity_calibration.js (Node >=18; no dependencies). The code uses exact safe integers on the declared grid (k=2,3,4; p=5/8,3/4,7/8,9/10,1; n=0..8 for k<=3 and 0..6 for k=4). It computes fixed values by binomial count aggregation rather than the adaptive recursion; separately forwards the optimal tree's world-specific terminal signed rewards and verifies their sum; independently exhausts all full action-labelled trees for k<=3, n<=3. In V8, 125 configurations, 2,100 fixed count allocations, 125 forward identities and 11,785 exhaustive tree evaluations passed; 38 configurations show strict adaptivity gains. These are exact bounded-integer regression calculations, not independent replication or formal proof verification. A separate native Python calculation using integer likelihood recursion and explicit fixed sign branching reproduced the headline normalized scores. Native Node execution has not been run. The code does not generate an actual uniform symmetry draw; minimax attainment follows from the proof. In practice one can draw a permutation and k independent sign flips; risk equality concerns expectation, not a per-run guarantee.

Proposed non-invasive protocol: preregister fixed worlds, independent calibration draws and labels, budget, terminal target distribution, reward, and symmetrization; compare oracle, chance, best fixed lottery, adaptive DP, and a scripted heuristic. Use only synthetic signs. Test the exact null budgets and a strict-gap case; report per-world mean and uncertainty across independent episodes, not merely a pooled success rate. Add out-of-family fault distributions and temporal correlation as explicitly separate misspecification controls. Distinguish downstream prediction from world identification; do not use self-reports as labels. No live models, private data, real actuators, memory manipulation or distress.

Methodological/normative proposal: an evaluator should include matched-budget fixed and adaptive controls, and should not interpret absent adaptivity advantage when the task mathematically cannot reward it as lack of a cognitive capability. Nor does adaptive improvement establish phenomenal experience: a small scripted DP attains the optimum. No inference about welfare, identity, moral standing or legal personhood; decisions about proportionate protections require separate normative premises and human safety, consent and privacy constraints. Do not use expected regret improvements to waive pathwise protections.

Next open question: does a strict finite-sample adaptivity gap survive on the full arbitrary-odd-density uncertainty class with the same singleton arms? Can a finite prior and certified robust adaptive policy provide matching lower and upper bounds? Also examine whether an adaptive strategy using a misspecified singleton prior can incur worse worst-world regret than a fixed robust design, and what calibration sample allocation remains valid under bounded drift.
