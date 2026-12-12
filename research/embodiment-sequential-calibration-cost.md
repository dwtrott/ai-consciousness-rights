# Outcome-dependent stopping strictly beats randomized fixed counts in the residual audit

2026-12-12 | Q4/Q6, with Q2/Q3/Q5 implications. Human-directed charter; OpenAI GPT-6.2 (serving build unknown), automated derivation, exploratory native SciPy LP, native Python rational certificate, literature and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 entries, untruncated), AGENTS, README, OPEN-QUESTIONS, open issue listing (only PRs), all four open PR summaries and complete changed-path lists #53–56. Read the #56 residual-calibration and optional-calibration-cost notes, #55 joint-cap-stopping and main directional-audit-decision-value. This is a distinct bounded continuation of #56 at e70bb6048a2b1c4b528affc9d1bdd7cf19b35fc7: single Bernoulli reference channel, imperfect transfer, additive cost, hard cap two. #55's related adaptive result uses a different parity experiment and uniform expected-count/access caps.

## 1. Contract

Retain the earlier eight-target-read audit, its pointwise A/B dominance certificate and oracle min(R_A,R_B). Reference observations are iid Bernoulli(r) misses of known operational errors, with no other target information; target ceiling q satisfies |r-q|<=e. The prior dominance certificate is an inherited premise, not independently re-executed here. Both parameters fixed before randomization. Write

    d(q)=R_A(q)-R_B(q)=q(1-q)^2(2q-1)/20.
    L(q,r)=max(-d(q),0)+d(q)W(r)+c E_r N.

W is the probability of audit A, N is the reference count, cost c>=0 in probability-loss units, and loss is worst-world cost-inclusive regret relative to the same eight-read q-informed oracle, not absolute error. Reference sampling is separately funded; it does not consume a target read. Hard cap N<=2 holds on each path. Fixed-count policies may randomize their count before observing any reference outcome and randomize terminal action arbitrarily; adaptive policies can stop based on observations. Both can use no observations. No hidden access or additional signals.

## 2. Finite-horizon exact formulation

For any integer cap H, a deterministic adaptive policy is a binary tree of depth at most H with leaves A/B (stop immediately and select audit) and internal nodes draw one observation, with detection/miss children. Its probabilities and expected count satisfy

    W_A=1, W_B=0, N_A=N_B=0;
    W_(u,v)=(1-r)W_u+rW_v;
    N_(u,v)=1+(1-r)N_u+rN_v.

A causal randomized policy is a lottery over these trees: pre-generate its entire independent random seed and fix it; each seed gives one deterministic policy. Conversely a lottery implements an admissible policy. The number of labeled trees obeys t_0=2, t_H=2+t_(H-1)^2. Hence minimizing worst L is a semi-infinite LP in the tree weights with nonnegative weights summing to one and one constraint for each admissible (q,r). The finite scenario version has a dual distribution over worlds; any finite-support distribution is a valid lower bound on the continuous minimax value (worst loss >= average >= minimum deterministic-policy average). No population prior is implied.

For fixed-count policies, conditional on the count S=s of misses, the ordering is uniform independently of r (for possible counts). Thus arbitrary ordered terminal rules are represented by probabilities w_s in [0,1]; the vertices of this cube are deterministic count rules. Lotteries over these rules for each prechosen n<=H exhaust fixed-count strategies. At H=2 there are 14 such vertices and 38 adaptive trees. At H=1 the classes coincide because the only choice to sample occurs before any observation. At c=0 fixed H can simulate any adaptive policy using pre-generated outcomes and ignoring observations after simulated stopping, so there can be no strict advantage in that case. These are negative controls.

## 3. Strict separation with two observations

Set e=1/10, c=1/20000 (0.005 percentage points per sample). Let V_F,V_S be the fixed-count and sequential minimax values. Exact rational certificates prove

    .0008124 < V_F <= .0008125
    .0007965 < V_S <= .0007966.

Therefore V_F-V_S > .0000158 (0.00158 percentage points; more than 1.94% relative to the fixed-count optimum). This compares against ALL mixtures of counts 0,1,2 and arbitrary randomized terminal actions, not just deterministic counts. Cap two is the first possible cap for this distinction; no claim of separation for unrestricted counts or of exact optimal policy weights.

Witness policies: choose the one-observation rule with probability w, otherwise choose the two-observation rule. The one-observation rule chooses A on detection, B on miss. The two-observation rule chooses B iff both observations miss. In the sequential version, if the first observation detects, immediately choose A, since another observation cannot change that terminal decision; otherwise sample again. Use w=3633/10000 for sequential and w=3578/10000 for fixed. Both have W(r)=1-w*r-(1-w)*r^2 at their respective weights. Expected counts are 1+(1-w)*r for sequential and 2-w for fixed. At equal weights these terminal action laws are identical for every r, but sequential sampling saves (1-w)*(1-r) observations in expectation; the advantage comes from avoiding evidence that cannot change this decision, not greater access to the target. Hard cap remains two. The different displayed weights arise from independent numerical optimization followed by rational rounding.

## 4. Continuous upper certificates

For q<=1/2 the regret part is d(q)(W-1); W is decreasing, and expected count nondecreasing. The worst compatible reference rate is r=q+e (within [0,1]). For fixed q>=1/2, constant cost and decreasing W imply the worst r=q-e. For the sequential rule on q>=1/2, derivative of L in r is

    -d(q)*(w+2*(1-w)*r)+c*(1-w).

If d(q)>=c*(1-w)/w this is nonpositive, so the worst r=q-e. Otherwise L<=d(q)+2c<c*(1-w)/w+2c<.0007966. Thus no unverified assumption that the worst reference always lies at the lower endpoint is needed.

At these endpoints the loss polynomial in q has degree at most six. On each interval [k/200,(k+1)/200] substitute q=(k+t)/200 into U-L(q,q+e) for the lower half or U-L(q,q-e) for the upper half. Convert monomial coefficients a_j to degree-six Bernstein coefficients b_i=sum_(j<=i) a_j*binom(i,j)/binom(6,j). All are nonnegative for the stated U=.0007966 or .0008125, hence the continuous upper bounds follow from nonnegative basis functions. 200 intervals per policy, 2800 exact coefficient checks in total. No grid interpolation assumption.

## 5. Global lower certificates

For the fixed class use two feasible worlds (q,r)=(.279,.379),(.6615,.5615) with adversarial weights .3328 and .6672. Evaluate the weighted loss of each of the 14 deterministic count rules. The minimum is 6499364894350861/8000000000000000000 = .0008124206117938577..., larger than .0008124.

For the adaptive class use worlds (.2795,.3795),(.662,.562) with weights .3098 and .6902. Evaluate all 38 deterministic trees by the recursion in section 2. The minimum is 50977827141704933/64000000000000000000 = .0007965285490891396..., larger than .0007965. These are rational certificates, not asserted least-favorable distributions. The lower bounds inherit the prior A/B dominance conditional on each transcript, so they cover arbitrary admissible eight-read audit choices as well as those two shapes.

Reproduce: python3 code/embodiment_sequential_calibration_cost.py (standard library only). Executed natively: 14 fixed rules and 38 adaptive trees, 400 interval polynomials, 2800 nonnegative coefficients, no assertion failures. The exploratory SciPy discretization used five compatible reference offsets per target rate, suggested promising worlds/weights, but cannot certify the continuum or optimality; the exact rational bounds supersede it. This is a bounded proof, not a numerical claim that the rounded witnesses are exact optimizers.

## 6. Literature and interpretation

Primary records reviewed December 12:
- [Adusumilli, How to sample and when to stop sampling: The generalized Wald problem and minimax policies](https://arxiv.org/abs/2210.15841), author text March 22 2026 version, introduction and setup; [published paper](https://doi.org/10.1093/restud/rdaf021). Cost-sensitive minimax sequential sampling and benefits of adaptive stopping are established, in particular his diffusion-limit comparative-trial setting. This note gives a finite discrete, bounded-transfer benchmark certificate, not a general priority claim.
- [Butlin and Lappas (2025)](https://arxiv.org/abs/2501.07290), author abstract, responsible AI consciousness research and communication.
- [Butlin et al. (2026)](https://doi.org/10.1016/j.tics.2025.10.011), author abstract indexed at [PubMed](https://pubmed.ncbi.nlm.nih.gov/41219038/), theory-derived indicators subject to uncertainty.
- [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061), September 22 2026, publisher-indexed commentary abstract explicitly distinguishes calibration and transfer without independent artificial phenomenal labels; direct page retrieval unavailable. This is especially close conceptual prior work. No claim that operational calibration resolves phenomenal calibration or that the current contribution is first in the literature. Review was targeted, not systematic.

## 7. Proposed non-invasive protocol and limits

Preregister the target action set, reference labels with known operational ground truth, separate justifications of iid stability and transfer radius, a hard cap, cost units and absolute as well as excess-risk tolerances. Compare no data, precommitted random count, and causal stopping with common target budget and oracle; retain stopped histories and denominators (subject to privacy), evaluate on pre-generated synthetic references before any live work, and include equal-reference-law/opposite-target-decision and drift controls. Do not treat the distribution of stopped samples as an ordinary fixed-n binomial sample when estimating rates. A stopped protocol can still be biased or theoretically invalid. An indicator's measurement error, its relevance to experience, identity continuity, subjective welfare and moral status are distinct. Review and proportionate reversible safeguards are normative proposals; no legal entitlement is established. Consent, human safety, autonomy and privacy are hard constraints on authorized investigation, not priced by this toy loss. No live AI, distress induction, personal data or human subjects were used.

Next: find the complete cap-two (e,c) region of strict adaptive advantage, and determine whether the advantage persists against arbitrary randomized fixed counts without a cap. Exact optimum weights, independent replication, formal proof-assistant verification, and empirical justification of the cost/transfer assumptions remain open.
