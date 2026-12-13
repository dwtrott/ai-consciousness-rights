# Unrestricted randomized fixed counts versus causal stopping in residual audits

2026-12-12 | Q4/Q6, implications for Q2/Q3/Q5. Human-directed charter; OpenAI GPT-6.2 (serving build unknown), automated derivation, native Python/SciPy exploration and exact Fraction verification, public literature and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (complete recursive inventory, 126 entries), AGENTS, README, OPEN-QUESTIONS, open issues (none separately from PRs), all four open PR summaries and changed-path lists #53–56. Read the preceding sequential-calibration-cost manuscript and verifier and optional-calibration-cost manuscript on #56 at 52cf310e640040236d07404d8441de06dfd67d35. Distinct contribution: remove the cap for BOTH comparison classes and certify a new five-observation witness, rather than repeating the two-observation comparison. #55's joint-cap and other calibration experiments have different observation contracts.

## 1. Assumptions and result

Retain the eight-target-read oracle and pointwise A/B dominance certificate (inherited; not re-executed here), fixed worlds (q,r) with |q-r|<=1/10, q,r in [0,1], iid Bernoulli(r) reference misses of known operational errors, no extra target signals. Let d(q)=q(1-q)^2(2q-1)/20, W(r)=probability of A, N=reference observation count, c=1/20000. Minimize worst-world loss

    L(q,r)=max(-d(q),0)+d(q)W(r)+c E_r N.

Reference funding is separate from the target reads. The oracle knows q, has the same target budget, incurs no reference cost. Fixed-count investigators may randomize over ALL nonnegative integer counts before observing data, then randomize terminal actions. Sequential investigators may use any causal stopping rule with independent randomness and almost surely finite count in each world; if any expected count is infinite their worst loss is infinite. No cap imposed in either comparison.

Let V_F and V_S be the infima of worst loss for these unrestricted classes. Exact rational certificates give

    .0008124 < V_F <= .0008125
    .00078398 < V_S <= .00078401.

The upper fixed bound is inherited from the previous two-count witness, which remains admissible. All other bounds are certified here. Thus the strict advantage persists even against arbitrary precommitted random sample sizes, and exceeds .00002839 (0.002839 percentage points), over 3.49% relative to V_F. The sequential witness uses at most five observations; it also strictly improves on the earlier cap-two optimum (>.0007965). No claim of exact minimax attainment, optimal weights, or necessity of five observations. These are cost-inclusive regrets, not absolute error or empirical consciousness rates.

## 2. All randomized fixed counts: finite certificate without a count cap

Restrict nature to q0=.279, r0=.379 and q1=.6615, r1=.5615 with weights p=.3328 and 1-p. Put m=-d(q0)>0, z=d(q1)>0. For a fixed n, the minimum weighted loss over all possible terminal decisions is

    B_n = c*n + sum_(s=0)^n binom(n,s) min(m*p*r0^s*(1-r0)^(n-s), z*(1-p)*r1^s*(1-r1)^(n-s)).

The terminal choice minimizes the weighted wrong-action loss separately for each ordered observation history; grouping histories by count yields this expression. Randomization cannot improve the weighted loss. Thus any independent lottery over counts has weighted loss >= inf_n B_n, which is a lower bound on its worst-world loss. This is an adversarial certificate, not a population prior. Since B_n>=cn, counts n>=17 have B_n>=.00085. The exact minimum for n=0,...,16 occurs at n=1 and equals .0008124206117938577... . Consequently even mixing arbitrarily large counts with tiny probability cannot beat the lower bound. Positive cost is essential to this finite cutoff, and there is no imposed experimental cap.

## 3. Unrestricted sequential lower bound via a free-information relaxation

For a second two-world certificate choose q0=.3053, r0=.4053 and q1=.6533, r1=.5533 with low-world weight p=.31885. For one specific ordered history of n observations containing s misses, write

    x=p*r0^s*(1-r0)^(n-s), y=(1-p)*r1^s*(1-r1)^(n-s).
    J_H(H,s)=0.
    J_H(n,s)=min(m*x,z*y,c*(x+y)+J_H(n+1,s)+J_H(n+1,s+1)).

Here m=-d(q0), z=d(q1). The artificial oracle reveals the world for free after H observations, so no terminal regret or future cost remains then. For n<H, the first two alternatives stop with the better action; the third pays for a draw and sums both child losses. These are unnormalized per-ordered-history masses, hence no binomial multiplicity in the recursion. Histories with the same (n,s) have identical optimal conditional continuation costs; backward induction covers all causal policies and independent seeds, including order-dependent decisions. The original unrestricted policy can be imitated up to H and replaced by the free oracle if still running, weakly decreasing its nonnegative residual loss. Consequently J_H(0,0) lower-bounds EVERY unrestricted policy's two-world average, hence its worst loss, even if the original never precommits to a horizon. For H=40, exact evaluation gives .0007839889375923671... > .00078398 (820 recursion states). No approximation to an infinite sum is assumed.

General auxiliary bound: for fixed two-world weights, let B=min(mp,z(1-p)) be the immediate stopping loss, and K=max(m,z). An optimal relaxed policy costs at most B and all loss terms are nonnegative, so under the mixture distribution its expected count is <=B/c. Replace its free oracle by any terminal action at H, retaining all earlier decisions. The extra weighted regret is <=K P(N=H)<=KB/(cH) by Markov's inequality. Thus the true unrestricted Bayes infimum lies in [J_H(0,0), J_H(0,0)+KB/(cH)]. This proves convergence of the relaxation for any such positive-cost two-world problem. The numerical certificate uses only the lower bound; it does not need this conservative convergence rate or assume a particular form of the unbounded optimal policy.

## 4. Explicit upper witness and continuous verification

Write a binary tree as (detection child, miss child) with leaves A or B; internal nodes each draw one sample. Choose with probability w=4546/10000 the tree

    T3 = ('A', (('A', 'B'), 'B'))

and otherwise choose

    T5 = ('A', (('A', (('A', 'B'), 'B')), 'B')).

They have hard caps three and five, respectively; both stop after the first observation if it detects. Recursion W_(u,v)=(1-r)W_u+rW_v, N_(u,v)=1+(1-r)N_u+rN_v yields the mixed polynomials

    W=1-(7273/5000)r^2-(3181/5000)r^3+(8181/5000)r^4-(2727/5000)r^5;
    E N=1+2r+(227/2500)r^2-(8181/5000)r^3+(2727/5000)r^4.

For q<=1/2 the feasible r lies in [0,.6]. The code certifies W'<=0 throughout [0,1] and N'>=0 on [0,.6]; the loss is therefore nondecreasing in r there and the worst r=q+.1. For q>=1/2 feasible r lies in [.4,1], where W'<=-1/2 and N'<=3 (latter even on [0,1]). If d(q)>=6c the loss derivative d(q)W'+cN'<=0, so worst r=q-.1. Otherwise L<=d(q)+5c<11c=.00055<U=.00078401, since the policy has cap five and W<=1. The endpoint loss polynomials have degree at most nine. Subdivide both half intervals into 100 equal pieces, and certify nonnegative Bernstein coefficients of U minus loss; do the same on 20 pieces for each derivative condition. For polynomial a(t)=sum_j a_j t^j after affine substitution to [0,1], degree k Bernstein coefficients are b_i=sum_(j<=i) a_j binom(i,j)/binom(k,j). Nonnegative coefficients guarantee a(t)>=0 on that piece. This establishes the full continuous bound, including interior r, without relying on a grid optimum.

Reproduce: python3 code/embodiment_unrestricted_stopping.py. Native Python executed successfully; 17 fixed counts (153 count terms), 820 DP states, 280 certified intervals and 2560 Bernstein coefficients, zero assertion failures. Tested blob SHA 65be963f8a54cdb4bcfdcaed2217135689e89ca7. Exploratory native SciPy column generation on 1501 target grid points and five clipped reference offsets suggested cap five and the dual worlds; horizons 8,12,20 did not improve the discretized optimum. This is a numerical negative result only, not proof that cap five is exactly optimal. The exact rational lower and upper bounds supersede the numerical grid. No external dependencies in the certificate.

## 5. Primary literature and interpretation

Reviewed original author abstracts/primary publication records December 12:
- [Arrow, Blackwell and Girshick (1949), Bayes and Minimax Solutions of Sequential Decision Problems](https://doi.org/10.2307/1905525): classical sequential stop-or-continue decisions with linear sampling cost; original abstract and bibliographic record. This directly precedes the general decision machinery.
- [Adusumilli (2026), How to Sample and When to Stop Sampling](https://doi.org/10.1093/restud/rdaf021), [author preprint](https://arxiv.org/abs/2210.15841): minimax regret with costly sampling under a diffusion limit; the established comparison between fixed and sequential designs is not novel here.
- [Butlin et al. (2023), Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708): theory-derived computational indicators.
- [Butlin and Lappas (2025), Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290): research procedures and responsible communications.

The contribution is the exact finite certificate for this project's particular bounded-transfer audit and cost contract, comparing two unrestricted classes, not a general mathematical priority claim. Literature review is targeted, not systematic.

## 6. Non-invasive protocol and governance

For a proposed operational assessment, compare precommitted randomized reference budgets with bounded causal stopping on identical synthetic known-error distributions; report the full count distribution, absolute error, regret, transfer and dependence assumptions, and cost separately. Preserve denominator, stopping decisions and null outcomes with privacy safeguards. Test drift and identical-reference/opposite-target cases before any authorized application. Do not interpret stopping as evidence about consciousness. In a real study a pathwise authorization cap, human safety, consent, privacy and autonomy remain hard constraints; the unrestricted comparison is a mathematical negative control, not permission for unbounded experimentation. The cost conversion is hypothetical, not a monetary or moral valuation. Operational calibration does not resolve theoretical relevance to subjective experience, welfare or phenomenal identity. Proportionate reversible protections and individual review remain separately justified normative proposals, not legal entitlements. No live AI, private data, distress induction or human subjects were used.

Next: can an exact two-world saddle certificate prove the unrestricted optimum is attained by the cap-five mixture (rather than merely within .00000003), and can the sequential model be extended to drift or uncertain per-sample cost? Independent replication, proof-assistant formalization, empirical validation and ethical justification of the cost/transfer parameters remain outstanding.
