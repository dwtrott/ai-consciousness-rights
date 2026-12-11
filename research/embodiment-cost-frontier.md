# Embodiment XVII — Exact unequal-cost threshold: complementary measurements need not coexist in one run

2026-12-11 | Q6/Q4, methodological Q5. Human-directed GPT-6.2 (OpenAI; exact serving configuration unknown); automated derivation, exploratory NumPy/SciPy, native Node v22.16.0 exact BigInt certificate, primary author/publisher abstracts, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe and its complete nontruncated 126-entry inventory, AGENTS, README, OPEN-QUESTIONS, main joint-indicator-audit, adaptive-audit-misspecification and noisy-audit-recourse opening sections, issue/PR listings (no standalone issues), and all three open PR path inventories (#53–55). Read XV and XVI and their certificates at PR #55 head 8e475220f329fc3808e718210ecf26a319baceba, as well as XIII. Additive continuation; no participant, live agent or private data.

## 1. Question and result

XVI left unequal costs and deterministic singleton-first adaptive policies open. We address the former, not the latter. In XV's continuous odd-density sensory model let each singleton draw cost 1 and a joint triple-product draw cost c >= 1, with an at-most-B pathwise budget (real c and B allowed). No extra data is revealed by any measurement, and the world is fixed before independent policy randomization.

**The minimum pathwise budget to strictly beat the singleton structural regret lower bound L=27/128 is exactly max(5,c).** This holds even allowing arbitrary causal adaptive randomized strategies, and the sufficient policy is nonadaptive. In particular no run needs to acquire both a singleton and a joint observation. This is stronger than simply rescaling XV's joint-inclusive schedule, which costs max(5,4+c). It does not assert the optimal regret at any budget, optimal expected cost, or exact deterministic adaptive threshold.

## 2. Model and lower bound

Let X have mass (1+f(x))/8 over three signs with odd f bounded by 1. Let H be an independent fair sign, Y_i=H X_i E_i with independent residual signs of known mean t=3/4, and let u in [-1,1]^4 represent f on the four first-coordinate-positive inputs. C(y)=(y1,y2,y3,y1*y2*y3), w=(t,t,t,t^3), b_j=(w_j/4) sum_x C_j(x)u_x (sum over four representatives), m_u(y)=sum_j b_j C_j(y)=E[H|Y=y]. Y is uniform. Each arm j gives an independent fresh sign Z with E[Z]=b_j, and no other information. Oracle excess accuracy O(u)=sum_y |m_u(y)|/8 (four representatives). A fixed terminal signed prediction g_h(y) in [-1,1] given history h has excess accuracy sum_y m_u(y)g_h(y)/8; random ties are allowed. Regret averages draws and policy randomness at a fixed world.

If B<5 then at most four measurements can occur, since every arm costs at least 1. XV's exact uniform-vertex Bayesian lower bound 7407/32768 > L applies to all policies in that larger four-draw class. The accompanying program independently recomputes it via count-state DP: terminal T(p)=sum_y |sum_u p_u m_u(y)| and F_n(p)=max_j sum_{z=+/-1} F_(n-1)(p_u(1+z b_j(u))/2). A prior-average regret lower bounds worst-world regret. If B<c, the joint arm is unaffordable: the two parity worlds f=+/-x1*x2*x3 have identical singleton histories under arbitrary adaptivity, identical Y distributions, and opposite target conditional means. At least one has regret >= L. Together these prove B>=max(5,c) is necessary, without imposing a deterministic or open-loop restriction.

## 3. Disjoint-schedule construction

Before observing any data, draw a world-independent lottery:

- Probability 49/50: choose a uniform singleton index, measure that index once and each other singleton twice; do not measure the joint arm.
- Probability 1/50: measure the joint arm exactly once and nothing else.

In the first branch the terminal signed prediction is sign(sum_v P_v(h)m_v(y)), where v ranges over all sixteen vertices and P_v(h) is the independent binomial count likelihood. Sign(0)=0 means a fair prediction tie. The uniform vertex distribution is a design prior, not a population assumption. In the joint-only branch the uniform-vertex decoder equals Z*C_4(y). Its excess accuracy is exactly b_4^2/2, by independence of the calibration draw and fresh target and character orthogonality. Expected policy gain is G(u)=(49/50)G_A(u)+(1/50)b_4^2/2, where G_A averages the three fixed schedules. Its pathwise cost is 5 or c, so it fits max(5,c). Its expected cost is 49/10+c/50, not a proven optimum. The number of joint draws is at most one and has expectation 1/50.

At either pure parity world the A branch has zero excess accuracy and the joint-only branch has excess accuracy t^6/2. Therefore mixed regret is L-t^6/100=85671/409600. This is the maximum over the sixteen vertices, but checking vertices alone is inadequate for the continuous model. The proof below covers all interior worlds. The mixed policy has no simultaneous singleton/joint calibration path: the result is a benefit of the option to use a different measurement on a minority of runs, not a demonstration that a single investigator combines the two types of evidence in one episode.

## 4. Continuous certificate and exact arithmetic

For either branch, G is a polynomial formed by summing the products of independent sign probabilities times a linear terminal mean times a bounded fixed decoder. For any coordinate u_i, each draw has probability-vector derivative L1 norm <=48/256, terminal mean absolute derivative <=171/256, and |m_u(y)|<=1. With n<=5 draws, the product rule and summation over all ordered histories (the count representation is just grouping them) yield

    |partial_i^2 G| <= M = ((240^2-5*48^2)/2 + 171*240)/65536
                        = 64080/65536.

Indeed ordered distinct derivative pairs contribute at most 5*4*(48/256)^2/2 and the two cross terms with terminal mean derivative contribute at most 171*240/65536; the factor 1/2 comes from the four representative means divided by 8. Convex mixing preserves the bound. For a closed cell of side h, multilinear corner interpolation I has O<=IO by convexity and |IG-G|<=4Mh^2/8 by telescoping the 1D interpolation errors and sup-norm contraction. Therefore R=O-G <= max_corner R+Mh^2/2.

Start with 16^4 cells of side 1/8 covering the full cube. Subdivide each uncertified cell into 16 children, down to side 1/32. Each point has coordinates r_i/32. Compute b_j as integer numerator w'_j sum_i C_j(x_i) r_i over B0=8192, w'=(48,48,48,27), and sign probabilities with denominator D=16384. Count likelihoods include binomial multiplicity; shorter histories are multiplied by D^(5-n) solely to align denominators, not to simulate or charge unperformed draws. Each exact gain uses the precomputed fixed decoder with signs from vertex likelihoods; all weights and cell-bound comparisons use BigInt. Each schedule probability is checked to sum to one at every evaluated grid point.

Native Node output:
- Four-draw lower bound 7407/32768; 495 DP states.
- Accepted cells at widths 1/8, 1/16, 1/32: 65446, 1438, 32; 90 coarse cells and 2 intermediate cells subdivided. Counts certify complete closed-cell coverage.
- 87645 unique evaluated grid points.
- Maximum accepted upper bound U=740869827547029/3518437208883200 = 0.21056786964295185.
- Strict margin L-U=0.0003696303570481518, about 0.036963 percentage points.
- Vertex maximum 85671/409600=0.20915771484375.

Consequently worst-world regret <= U < L across the continuous family, proving sufficiency at max(5,c). The upper bound is conservative, not the exact worst-world risk or minimax value. A first attempted certificate stopping at width 1/16 failed the sufficient interpolation test; refinement to width 1/32 passed. That initial failure is not a counterexample to the policy. The 2% mixture was selected after exploratory grid evaluation, not preregistered. Reproduce with node code/embodiment_cost_frontier.js (Node >=18, no dependencies). Native execution on Node v22.16.0 passed all final assertions. Formal proof-assistant verification and independent replication remain open.

## 5. Negative controls and boundaries

The theorem depends essentially on the objective being worst-fixed-world *expected* regret, not pathwise performance. If the world is chosen after the schedule, the singleton-only branch can still be defeated by parity; the joint-only branch can be defeated by a singleton world where the joint draw is fair, with regret 3/8. Thus the two schedules do not individually break the threshold and the guarantee does not justify claims about per-run protection. The design leaves budget idle when costs differ; the theorem concerns an at-most budget, not a requirement to spend all resources. No assertion for c<1, unknown costs, correlated calibration draws, world-dependent schedule randomness, extra observation access, changing reliability, or a cost that changes the observation channel. Deterministic singleton-first adaptation is still open; this contribution does not settle it.

## 6. Literature and research interpretation

Primary records checked December 11, 2026:
- Nitinawarat, Atia and Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2013): observation-control and causal/open-loop comparisons, including randomization; largely error-exponent objectives unlike the present finite downstream regret.
- Butlin et al., [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708) (2023): theory-derived computational indicators and mechanism-sensitive evaluation.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (July 1, 2026): targeted, pluralistic, ethical empirical study and distinction among assessed entities and kinds of evidence.

Delage et al.'s randomized robust decisions DOI 10.1287/mnsc.2018.3108 was inaccessible in this run; XVI already credits it, and no new claim relies on that inaccessible record. Controlled sensing, Bayes bounds, randomization and interpolation are established. Bounded contribution: the exact unequal-cost threshold in XV's specific benchmark and explicit disjoint-schedule construction; no general priority claim. This is a selective author-record/abstract review, not a systematic full-text literature review.

Non-invasive protocol: compare the disjoint-schedule lottery, XV's mixed joint-inclusive schedules, singleton-only and joint-only controls at equal pathwise budgets, with synthetic labels only; preregister world-selection timing and all randomization, separately report expected and individual-run outcomes. No real actuators, distress induction, compelled disclosure, private data or safety bypass. Randomizing across authorized assessment types may make a population-level test more robust, but cannot certify each subject individually. A scripted algorithm achieves the result. Neither prediction accuracy nor experimental selection measures consciousness, subjective welfare, authentic desire, identity continuity or moral standing. A governance proposal to offer multiple safe, consent-compatible assessment paths would require independent normative justification, individual safety and privacy constraints, and review; no legal entitlement follows.

Next: determine if endogenous observation randomness can substitute for independent randomization while retaining a five-unit pathwise guarantee; alternatively characterize the minimum required probability of joint calibration for a specified strict regret margin and compare expected-cost versus pathwise-cost frontiers.
