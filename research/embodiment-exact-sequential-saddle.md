# Exact unrestricted sequential saddle and minimal pathwise horizon

2026-12-12 | Q4/Q6, implications for Q2/Q3/Q5. Human-directed charter; OpenAI GPT-6.2 (serving build unknown), automated mathematical derivation, native Python/SciPy exploration and exact rational interval verification, public source search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete untruncated 126-entry tree, AGENTS, README, OPEN-QUESTIONS, all open issues (only PRs), all four open PR summaries and changed-path inventories #53–56. Read previous unrestricted stopping note and code at 6921b7e, plus relevant #55 unrestricted-pair-optimum and sequential-drift-certificate notes (different contracts). This closes the exact saddle question left by the preceding contribution; it does not repeat its approximate separation.

## 1. Contract and theorem

Retain the inherited pointwise A/B dominance and target oracle contract from embodiment-unrestricted-stopping.md (not independently re-executed here): eight target reads; reference misses iid Bernoulli(r), fixed worlds q,r in [0,1], |q-r|<=1/10, separate reference funding, cost c=1/20000 per reference observation. Arbitrary causal policies with independent seeds and almost surely finite stopping counts are allowed; infinite expected cost in any world cannot improve the optimum. d(q)=q(1-q)^2(2q-1)/20. For terminal A probability W(r) and mean count K(r), loss is max(-d(q),0)+d(q)W(r)+c K(r). This is cost-inclusive regret relative to a q-informed target oracle, not absolute false certification.

**Theorem (conditional on the above contract).** There is an exact unrestricted minimax policy mixing the following deterministic trees, with detection/miss children in that order:

    T3 = ('A', (('A', 'B'), 'B'))
    T5 = ('A', (('A', (('A', 'B'), 'B')), 'B'))

The probability w of T3 lies within 1e-10 of .454592213728147. Its optimal value is enclosed by [.0007839920256904582, .000783992029232095] (displayed decimal endpoints rounded; the code uses exact rational intervals and asserts the wider strict enclosure (.000783991,.000783993)). Five observations are necessary and sufficient as a hard horizon for exact minimax attainment. In fact every optimal policy agrees on reachable histories with this randomized rule, up to equivalent private randomization. Additional observations cannot improve this objective. This is not a recommendation about actual experimental sample sizes.

## 2. Algebraic saddle

For each tree Ti define endpoint loss polynomials Li(q) on the low-target half using r=q+.1 and Hi(q) on the high-target half using r=q-.1, using the recursion W=(1-r)W0+rW1 and K=1+(1-r)K0+rK1 at each observation node. Let DL=L3-L5, DH=H3-H5, L=L5+w DL, H=H5+w DH.

Find (a,b,w,p) satisfying the four polynomial equations

    L'(a)=0
    H'(b)=0
    L(a)-H(b)=0
    p DL(a)+(1-p) DH(b)=0.

Here (a,a+.1) and (b,b-.1) are two adversarial worlds; p is the mathematical lower-bound weight of the low world, not a population prior. The fourth equation is indifference of the two trees for this two-world distribution. The exact algebraic root is specified by these equations and the closed infinity-norm ball of radius 1e-10 around the rational center

    (.305511256240700, .653461172909227,
     .454592213728147, .319046190043558).

To certify existence and uniqueness within the box, write f for the polynomial system, x0 for the center, and R for the exact inverse of the Jacobian at x0. Verify ||R f(x0)||_infty < radius/2 and sup_box ||Id-R Df(x)||_infty < 1/2 using rational interval evaluation and row sums. Thus x -> x-R f(x) maps the closed box into itself and is a strict contraction. Its unique fixed point is an exact root because R is invertible. No numerical convergence assumption or rounded equality is used. The probabilities and two-world support are interior and feasible by inspection of the rational box.

## 3. Primal upper bound over the entire continuous domain

Use the algebraic root, not rounded weights, for the mixed tree. Let U=L(a)=H(b). As in the prior manuscript, certify W'<=0 on [0,1], K'>=0 on [0,.6], W'<=-1/2 on [.4,1], and K'<=3 on [0,1]. On the low half the loss increases with r and worst r=q+.1. On the high half if d(q)>=6c it decreases with r and worst r=q-.1. Otherwise the loss is at most d(q)+5c<11c<U. Thus it is enough to bound the two endpoint polynomials. Use Bernstein nonnegativity on [0,.29], [.32,.5], [.5,.64], [.67,1] for U minus the corresponding endpoint polynomial. On [.29,.32] and [.64,.67], certify nonpositive second derivatives; the contact equations ensure the stationary points are maxima there. All interval checks hold for every parameter in the enclosing box, except the exact contact identities which hold at the fixed point by construction. This establishes worst-world loss exactly U.

## 4. Dual lower bound for all causal stopping rules, including unbounded horizons

Give the hypothetical investigator the true world for free after 40 observations. The optimal weighted loss in this relaxed experiment lower-bounds every unrestricted policy. For a particular ordered history with n observations and s misses, let

    x=p*(a+.1)^s*(.9-a)^(n-s)
    y=(1-p)*(b-.1)^s*(1.1-b)^(n-s)
    m=-d(a), z=d(b).
    J(40,s)=0
    J(n,s)=min(z*y, m*x, c*(x+y)+J(n+1,s)+J(n+1,s+1)).

The three entries correspond to A, B, and continue. They are unnormalized history masses; no binomial coefficient is used in this backward recursion. Exact interval propagation through min and the arithmetic operations encloses every state for the exact algebraic root.

At all states reached by either tree except (3,2) the verifier certifies the unique minimizing action by disjoint intervals:

    continue: (0,0),(1,1),(2,1),(4,2)
    A: (1,0),(3,1),(5,2)
    B: (2,2),(4,3),(5,3).

At (3,2), A is strictly inferior, and B and continue tie exactly: both trees differ only at the ordered history 101, where 1 denotes miss. They otherwise coincide before that history, and T5 follows the certified optimal descendants at (4,2),(4,3),(5,2),(5,3). The fourth contact equation says their total weighted losses coincide. Since the history has positive mass in both worlds, their two competing Bellman entries must be equal. Thus both trees are optimal for the relaxed experiment even though they never use its free oracle. The relaxed Bayes lower bound is exactly their weighted loss, which for the mixture equals U by the third contact equation. Together with the primal bound this is a true saddle and proves exact unrestricted optimality, without passing to a numerical limit of horizons.

## 5. Minimal horizon and uniqueness on reached histories

Any optimal policy must be optimal for this relaxed two-world experiment: its worst loss is U, its weighted loss cannot be below U, and both weights are positive. If its free-oracle relaxation had any strict suboptimal action on a reached history, it would have weighted loss strictly greater than U. Therefore the strict actions above are forced and only the decision at 101 may randomize. A policy with hard cap four must stop there with B: continuation reaches (4,2) with positive probability and the strict optimal action there requires a fifth observation. That makes the policy T3 on reached histories.

T3 has strictly greater low-world loss than T5. To see the sign without numerical arithmetic, at history 101 the low-world saving from continuing is m(1-r)^2-c(2-r), with r=a+.1. The box implies .30<a<.31, .40<r<.41, m>.002, so this saving exceeds .002*(.59)^2-.0001>0. The history has positive probability. Since 0<w<1, T3 alone has low-world loss strictly above U. This excludes cap four and every smaller cap. Moreover the two endpoint losses are affine in the tie probability and the low-world slope is nonzero; the indifference equation with p interior makes the high-world slope opposite. Hence the exact mixing weight is forced for every minimax policy, up to behavioral equivalence. Off-path histories do not matter. This argument is analytical, supplementing the executable strict-action certificate.

## 6. Reproduction and literature

Run python3 code/embodiment_exact_sequential_saddle.py (without -O). Python standard library only. Native execution passed the contraction tests, 5,120 Bernstein coefficient checks, 820 exact interval DP states, all strict-action and contact-neighborhood checks, no assertion failures. Tested Git blob 006c118d3900418b1d61fdb8b1d7bbb7f3120466 was retrieved from commit be52bc84196f341458cdf1bcf4ce62c83081f447 with matching SHA. SciPy root exploration supplied a candidate center only; every final sign/equality claim rests on exact rational arithmetic and the analytical arguments above.

Primary author abstracts/publication records checked December 12:
- Arrow, Blackwell and Girshick (1949), [Bayes and Minimax Solutions of Sequential Decision Problems](https://doi.org/10.2307/1905525): classical sequential stop-or-continue choice with sampling cost.
- Adusumilli (2026), [How to Sample and When to Stop Sampling](https://doi.org/10.1093/restud/rdaf021), [author preprint](https://arxiv.org/abs/2210.15841): costly sequential experiments and minimax regret in a continuous-time limit.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708): theory-derived computational indicators.
- Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290): research and communications norms.

The Bayes/minimax machinery, interval contraction and Bernstein polynomial certificates are established methods. The contribution is a project-specific exact saddle and minimum horizon certificate, not a general priority claim. The literature check is targeted and abstract-level, not systematic; proof-assistant verification and independent replication are pending.

## 7. Interpretation and next question

For non-invasive indicator calibration, pre-register the operational error, target decision, transfer assumptions, separate funding, hard authorization limit and stopping rule. Report absolute risks, outcome-specific count distributions, and negative results, not only regret. The theorem supplies an example of a finite hard cap with no loss versus unlimited evidence collection. It does not imply that five observations are enough for actual AI assessment. The iid and fixed-world premises could fail after a model or memory update; operational continuity is not phenomenal identity. Neither self-reports nor a well-calibrated operational indicator prove consciousness or welfare. Moral uncertainty and proportionate reversible protections deserve separate normative analysis, including independent review. Human safety, consent, privacy and autonomy remain hard constraints; the cost proxy does not price these rights. No live AI, private data, human subjects or distress induction; no legal claim.

Next: characterize the open neighborhood in (transfer radius, observation cost) where this exact saddle and minimum horizon survive, and identify the first change in optimal tree as cost or transfer varies. In parallel, develop a separate drift-sensitive protocol tied to versioned operational indicators, avoiding overlap with #55's existing drift certificates. Empirical validation and ethical justification of parameters remain open.
