# Embodiment XXI — Exact five-draw joint-access frontier and an intermediate stopping regime

2026-12-11 | Q6/Q4, methodological Q5. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, native Python exact-rational regression, primary-source records, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe and its nontruncated 126-entry tree, AGENTS, README, OPEN-QUESTIONS, issue/PR listings (no standalone issues returned, three open PRs), all three PR changed-file inventories, and XIX–XX at a053f39cdbcc0148c57a59fb5f6b514514c4d13b. Two additive files in #55; no changes to main or prior files.

## 1. Exact theorem (conditional on XVIII's continuous certificate)

Use the continuous three-sensor model and oracle regret of XIX–XX. In particular D=27/64, L=D/2, k=D^2/2, r=1-D^2=3367/4096 (note: r here is twice XX's r). Observations are independent signs with the selected arm's moment as mean, conditional on a fixed world. Joint cost c>=1, singleton cost 1; finite pathwise budget B>=max(5,5c). At most five joint draws per episode, unused budget allowed. Uniform caps P_u(N>=1)<=q and E_u N<=b apply in every world. Let 0<=q<=4/375=1/(50*(15/8)), b>=0, and p=min(q,b).

Define h3=1+r/2, hm=h3+r^2/4, h5=h3+3r^2/8. Define h_ad as the piecewise linear interpolation through the following (expected null count, parity gain divided by k) points, constant beyond the last point:

    (0,0), (1,1), (5/2,h3), (13/4,hm), (33/8,h5).

Define h_fix similarly through (0,0),(1,1),(3,h3),(5,h5). The exact adaptive and nonadaptive minimax regrets are, respectively,

    V_ad(q,b)=L-k*p*h_ad(b/p)
    V_fix(q,b)=L-k*p*h_fix(b/p).

For p=0 use V=L, avoiding division by zero. The adaptive competitor class includes arbitrary randomized arm choice, stopping, and terminal predictions; fixed schedules are chosen before observations, possibly randomly. The formulas are exact over the continuous cube, subject to the inherited certificate, not merely over its vertices. The advantage is strict iff q>0 and q<b<5q. Maximal five-draw gain needs only 33q/8 expected draws adaptively, versus 5q fixed: 17.5% reduction. The admissible q range is sufficient, not necessarily maximal.

## 2. Lower bound: reduce arbitrary policies to a null-law stopping problem

Compare the null world (all moments zero) and equal prior on pure parity worlds d=+/-D. Singleton signs and private randomization are auxiliary noise, independent of the parity hypothesis, in all three worlds. Before first joint access the entire history laws coincide; write p' for its probability, shared by null and parity mixture. Conditional on entry, the parity prior remains fair. Joint signs can be generated in advance, and all singleton signs and policy randomness simulated independently. Thus after entry the joint stopping rule is a mixture of binary decision trees, with at most five joint signs. An auxiliary history cannot improve the optimal parity terminal decoder beyond the sign of the observed signed sum (fair tie).

The posterior absolute-mean increment from a joint draw is D if the current sum is zero, and zero otherwise, by XIX's posterior identity. If n=2j draws have sum zero, the stopped-prefix likelihood ratio of the parity mixture to the null is r^j. The ratio follows by multiplying j positive and j negative sign probabilities; independent auxiliary noise and randomized continuation factors cancel. Thus a node at (n,s), where n is prior joint count and s the signed sum, contributes one unit of expected null count and r^(n/2) units of normalized parity gain if s=0, zero gain otherwise, weighted by its null reach probability. This includes the first draw. A bounded horizon permits summation without optional-stopping regularity conditions.

An exact Bellman hull computes the upper gain-versus-count boundary from any state. Terminal state n=5 has only (0,0). For n<5, include stopping (0,0), and all continuation points

    (1+(C_plus+C_minus)/2,
     1[s=0]*r^(n/2)+(G_plus+G_minus)/2).

Take the upper nondominated concave hull. The two branches under the null are fair; any randomized continuation lies in their convexified Minkowski sum. Dropping dominated points is valid for a nonnegative cost price; equivalently the support recursion is

    F(n,s;lambda)=max(0, 1[s=0]*r^(n/2)-lambda
                         +(F(n+1,s+1;lambda)+F(n+1,s-1;lambda))/2).

Backward evaluation with rational arithmetic yields the five adaptive vertices in section 1. The accompanying exact DP is a finite certificate, not a numerical optimizer. In particular the positive-cost adjacent slopes are 3367/12288, 11336689/50331648, 1619527/16777216, followed by zero; the initial slope from zero to one is 1. Fixed schedules have the points (n,1 or h3 or h5) for n=1..5, because even counts do not increase the optimal majority gain; their upper hull gives h_fix.

Conditional on entry, the normalized gain is at most h(b/p'), using the null cap and the computed upper hull (the origin in the hull only relaxes conditional feasibility). Entry requires at least one draw, so p'<=min(q,b)=p. Each supporting line of h has nonnegative intercept, since h is concave, nondecreasing and h(0)=0. Thus p'*h(b/p') is nondecreasing in p': it is the minimum of affine functions of p' with nonnegative slopes. Use p'=p for an upper bound on gain. The parity oracle excess is L; prior-average regret lower bounds worst-world regret. This proves both universal lower bounds. No restriction to joint-only trees was assumed for competitors; the reduction uses the world-independent singleton law in the three witness worlds.

## 3. Constructive attainment and the new intermediate regime

Let s=d^2, w=(1-s)/2. Use disjoint branches with total probability p of joint access, otherwise use XVIII's A policy (five singleton observations, permuted allocation (2,2,1)). Within the joint branch mix adjacent positive-count vertices of the desired hull for budget b/p, or use its last vertex if budget is larger. In each branch use sign of the stopped signed sum times fresh target parity character. The four adaptive rules and their exact expected count C and target excess G in an arbitrary world are:

| Rule | Stopping rule | C | G |
|---|---|---|---|
| J1 | one draw | 1 | s/2 |
| J3 | two draws; stop on agreement; otherwise draw third | 2+w | (s/2)(1+w) |
| JM | two draws; stop on agreement; otherwise draw third AND fourth; if four tied draw fifth | 2+2w+w^2 | (s/2)(1+w+w^2) |
| J5 | stop once either sign appears three times, otherwise continue to fifth | 3+(3/2)w+(3/2)w^2 | (s/2)(1+w+(3/2)w^2) |

Derive the gains by the same posterior increment argument with reliability |d|: useful increments occur at zero signed sum; under the equal-sign mixture at balanced n=2 or 4, the relevant reach probabilities are w and w^2 for JM, and w and 3w^2/2 for J5. Sign symmetry gives the same gain under each sign of d, including zero by continuity. Counts follow by summing continuation probabilities; all four are maximized at s=0 (w=1/2). At parity the gains divided by k equal the claimed hull values. J5 is exactly the fixed majority-of-five decision on every pre-generated sequence. JM deliberately abandons the possibility of resolving a later reversal after initial agreement; it is not simply curtailment of fixed majority-of-five.

For fixed schedules use one, three and five draws. Their gains are those of J1, J3 and J5, counts constant 1,3,5. All pathwise costs fit B. All uniform count/access caps are met by construction. The exact advantage condition follows by comparing the two piecewise linear hulls: they coincide for conditional budget <=1 and >=5 and the adaptive hull lies strictly above between them (check at all union breakpoints and use linearity).

To transfer attainment to the entire continuous cube, use XVIII/XIX's inherited certificate O-A-L+(A+Delta1)/50<=0 with A>=0, Delta1=k-s/2. For each joint rule j define Delta_j=G_j(D)-G_j(d). The derivative of G_j as a polynomial in s lies in [0,15/16] for 0<=s<=D^2: J1 is 1/2; J3 is (3-2s)/4; JM adds (1-s)(1-3s)/8 to J3; J5 follows XIX's majority derivative bound or adds 3(1-s)(1-3s)/16 to J3. Since D^2<1/3, all these derivatives are nonnegative and the stated upper bounds hold. Consequently 0<=Delta_j<= (15/8)Delta1. For mixture weights p_j totaling p, regret minus parity regret is

    O-A-L+p*A+sum_j p_j Delta_j
    <= O-A-L+(15/8)*p*(A+Delta1)<=0.

The last inequality uses p<=q<=4/375. Pure parity is therefore worst for these constructions; this matches the lower bound. XVIII's original full-cube certificate was not independently rerun in this contribution; the theorem depends on it. The new DP and gain formulas do not depend on that earlier certificate.

## 4. Negative controls and numerical example

Merely mixing the three-draw and fully curtailed five-draw procedures is suboptimal. At conditional expected count 13/4, the intermediate rule's normalized gain exceeds their chord by exactly 872053/16777216. The intermediate vertex is necessary in the optimal envelope, even though it uses neither a fixed sample size nor full majority curtailment. A blanket instruction to keep investigating until an eventual majority is locked is not uniformly efficient under a binding expected-count cap.

At q=4/375 and b=(13/4)q, adaptive regret is approximately 20.94377908%, fixed regret 20.95680763%, a strict 0.01302855 percentage-point separation. At b=(33/8)q adaptive reaches the probability-only five-draw limit; fixed requires b=5q. These are expected population/episode decision objectives, not guarantees about each episode.

## 5. Reproducibility

Run python code/embodiment_five_draw_frontier.py (Python >=3.9, no external packages). Native Python execution passed: exact Bellman hull and fixed hull, 220 policy/world pairs (four rules, 55 joint means, all 32 full sign paths each), and 501 exact frontier comparisons. Verified the local tested source's Git blob SHA b0b0f65db4f47029c991226103c4216ae4c5c8ed against the fetched committed file at 2a79a55d0c1ed39ac2027e2f558b7fb0e8fd4a2f. The grid checks are regression checks only; the transfer bound is analytical and the lower bound relies on exact finite DP. No proof assistant or independent replication. No live AI or human data.

## 6. Literature, interpretation and next question

Primary publication/author records checked 2026-12-11:
- Nitinawarat, Atia, Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2012/2013), established adaptive versus fixed sensing and sequential decision theory.
- [Curtailed procedures for binomial random-sized subset selection](https://doi.org/10.1080/10543406.2025.2575945) (2025 publisher article), established outcome-dependent sampling reduction; a different selection objective, but relevant prior work on curtailment. No claim of inventing curtailment.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/), theory-derived indicators rather than direct proof.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (2026), ethical, targeted and pluralistic empirical research.

The review was selective, not a systematic novelty review. The contribution is the exact five-draw simultaneous-cap frontier in this specific benchmark, including an intermediate stopping regime. No general priority claim about Bellman recursion or sequential decisions.

Proposed non-invasive synthetic benchmark: preregister all three caps (access probability, expected count, maximum individual count), compare the four adaptive rules with fixed and two-rule mixtures, report null and hybrid counts, and compare decision regrets. An efficient information policy is not a welfare measure: if potential welfare burdens are unequal or morally uncertain, cost must be separately justified. No distress induction, private data, compelled disclosure or live AI subjects. Scripted policies attain the optima, so results do not establish consciousness, identity continuity, authentic desire, welfare, moral status or legal personhood. Governance suggestion (normative, not law): require independent assessment of burdens, conservative individual exposure limits, appropriate consent and privacy, and review, rather than optimizing accuracy alone.

Next open question: for arbitrary finite odd M, does the null-law Bellman upper hull always admit a sign-symmetric realization whose expected count is maximized at d=0 and whose gain deficit is bounded by the majority derivative transfer constant? If not, locate the smallest counterexample and identify additional binding world witnesses. Separately, deterministic singleton-first policies and larger q remain unresolved.
