# Parametric stability and a global perturbation bound for the sequential saddle

2026-12-12 | Q4/Q6, methodological Q2/Q3/Q5. Human-directed OpenAI GPT-6.2 (serving build unknown); automated derivation, outward-rounded BigInt V8 certificate, native Python arithmetic cross-check, public literature search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete untruncated recursive inventory, AGENTS, README, OPEN-QUESTIONS, open issues (none standalone), all four open PRs #53–56 and changed-path inventories. Read #56 head 096e3a875d9883ea5ecdcbc61d63abd306f5d544's exact sequential saddle manuscript and verifier and #55's parametric-frontier, unrestricted-pair-optimum and sequential-drift-certificate notes. The #55 parametric model concerns a different sign walk and loss; this work addresses the local parameter stability of #56's bounded-transfer Bernoulli saddle. No merge or existing-file change.

## 1. Contract

Retain the inherited eight-target-read contract and pointwise A/B dominance (not independently re-executed). Let d(q)=q(1-q)^2(2q-1)/20. Reference outcomes iid Bernoulli(r), fixed q,r in [0,1], |q-r|<=e, separate reference funding, per-observation cost c>0. The loss for terminal probability W(r) of A and expected observation count K(r) is max(-d(q),0)+d(q)W(r)+cK(r). This is regret against a q-informed target oracle plus a cost proxy, not absolute risk or welfare. Let F_pi(e,c) be its supremum over feasible worlds for policy pi, and V(e,c) the infimum over arbitrary causal almost-surely terminating policies with independent seeds. Infinite expected count in a feasible world gives infinite loss. The baseline (e0,c0)=(1/10,1/20000) has the algebraic saddle proved in the preceding note.

## 2. Explicit open neighborhood of exact optimality

**Conditional theorem.** For every pair in the closed parameter box

    |e-0.1| <= 0.00000000001
    |c-0.00005| <= 0.00000000000001,

the same two deterministic trees, with detection/miss children in order,

    T3 = ('A', (('A','B'),'B'))
    T5 = ('A', (('A', (('A','B'),'B')), 'B'))

have a unique optimal mixture on reached histories. The hard horizon five remains both necessary and sufficient, including competition against unbounded stopping rules. The mixture weight varies with the parameters; it is not asserted that the baseline weight remains exactly optimal. The exact root is the unique solution in the common closed infinity-norm box of radius 0.000001 about the preceding rational center for (a,b,w,p), with the same four algebraic saddle equations, now evaluated at e,c. In particular w lies within 0.000001 of 0.454592213728147, and the common regret is strictly between 0.0007839743 and 0.0007840098. This enclosure is intentionally conservative and the parameter neighborhood is extremely small.

The argument is uniform, not a parameter-grid test:

1. For each fixed e,c in the box, use the same rational matrix R (a rounded numerical inverse of the center Jacobian). The outward-rounded interval certificate proves sup ||I-R D_x f||_infty < 1/2 and sup ||R f(x0)||_infty < radius/2 over the entire parameter/root boxes. Thus the contraction maps the box into itself for every pair and has a unique fixed point. The norm bound implies R and the point Jacobians are invertible (the product is within norm one of the identity), so the fixed point is an exact root. No trust in numerical inversion is required. The implicit function theorem also yields a locally analytic root and value throughout the interior; the local roots coincide by uniqueness.
2. The tree recursion gives W'<=0 on [0,1], K'>=0 on [0,.61], W'<=-1/2 on [.39,1], and K'<=3 on [0,1], uniformly. Since .09<e<.11, worst low-target r is q+e. On the high half if d(q)>=6c, worst r is q-e; otherwise loss <=11c<U using K<=5. Bernstein nonnegativity outside the two contact neighborhoods and nonpositive second derivatives inside them bound the endpoint polynomials by U. Stationarity and equal height are exact contact identities, not interval approximations.
3. Relax with a free true-world oracle at depth 40. The same 820 unnormalized likelihood Bellman states enclose the exact Bayes values uniformly over all parameters. Ten reached states have the same strict action inequalities as the preceding note; A is strictly worse at (3,2). The fourth root equation gives the B/continue tie there because the two trees otherwise coincide and follow certified optimal descendants. Both trees stop before the artificial oracle. The Bayes lower and primal upper bounds thus agree exactly for every pair in the box.
4. At the common history 101, the low-world advantage from continuing rather than stopping is m(1-r)^2-c(2-r)>0, where m=-d(a), r=a+e. This sign is certified uniformly. Together with positive support weights and interior w it forces the mixture uniquely; a cap-four policy must stop at 101, contradicting the nonzero continuation probability. This is the same logical uniqueness argument as the baseline, now verified uniformly.

## 3. Larger perturbations: an analytical performance guarantee

The exact box above is deliberately conservative. The following general bound applies even across unknown policy transitions. Put G=sqrt(17)/4335, the baseline no-calibration minimax regret (independent of e and c); let pi0 be the exact baseline mixture and x_+=max(x,0). For every e>=0 and c>0,

    0 <= F_pi0(e,c)-V(e,c)
      <= |e-e0|/20
         + (9/4)*(c-c0)_+
         + (G/min(c,c0))*(c0-c)_+.

No exact parameter-box assumption is needed.

Proof: d' has degree-three Bernstein coefficients (-1/20,1/12,-1/30,0) on [0,1]. Subdivide at 1/2 by de Casteljau to obtain (-1/20,1/60,1/48,1/80) and (1/80,1/240,-1/60,0), all in [-1/20,1/20]. Thus |d'|<=1/20. For fixed W in [0,1], max(-d,0)+dW is a 1-Lipschitz function of d. For fixed r, changing e enlarges or shrinks a clipped interval of admissible q by Hausdorff distance at most |delta e|. The cost term is unchanged, so each finite-risk F_pi and their infimum V are nondecreasing and 1/20-Lipschitz in e. This argument also applies if the policy has infinite risk, via the same comparison inequalities in the extended reals.

The count polynomials K3=1+2r-r^2 and K5=1+2r+r^2-3r^3+r^4 have respective Bernstein coefficient vectors (1,2,2) and (1,3/2,13/6,9/4,2). Hence the baseline mixture has K<=9/4, providing its one-sided cost bound. In contrast, for arbitrary c1<=c2 with c1>0, a delta-optimal policy at c1 has E_r N <=(G+delta)/c1 for every r, because terminal regret is nonnegative, every r is feasible with q=r, and V<=G. Evaluating it at c2 and sending delta to zero proves 0<=V(e,c2)-V(e,c1)<=(G/c1)(c2-c1). Evaluate the incumbent from above using only parameter increases; bound the optimum from below using only parameter decreases. Combining yields the displayed claim. This uses no existence assumption for an unrestricted minimax optimizer away from the baseline.

Example (illustrative, not a sharp bound): on |e-e0|<=.001, |c-c0|<=.000001, the incumbent's excess over the new optimum is bounded by .000069411 (less than .0069411 percentage points), even if the optimal tree changes. The bound can be loose, especially as c approaches zero. It is an explicit certificate of bounded performance degradation, not proof of exact optimality at these larger radii.

## 4. Reproduction, failed enlargement and correction

Run node code/embodiment_parametric_saddle_box.js. The code was executed in V8, not native standalone Node. It uses integer intervals scaled by 10^45, with floor/ceiling at every product and rational coefficient. Floating point is used only to propose the rational preconditioner and display bounds; every acceptance comparison is BigInt. The first two boxes passed 4,680 Bernstein comparisons and 820 DP states each. The largest certified box is results[1]; both results[0] and results[1] should have ok:true. The two larger attempted boxes fail the sufficient uniform contraction test (reported norm bounds approximately .53754 and 5.37571 versus the chosen 1/2 cutoff). These failures are not counterexamples or evidence of a policy transition. They identify interval dependency and preconditioning as immediate limitations. Native Python verified the exact derivative and count Bernstein vectors and the illustrative numerical bound independently. No proof-assistant verification or external replication.

Presentation correction: the exact previous manuscript and verifier define T5 recursively, correctly. A prior conversational interactive display expanded its terminal-A polynomial incorrectly. The correct W5=1-r^2-2r^3+3r^4-r^5 (W3=1-2r^2+r^3). At r=.5 the baseline mixture selects A with probability approximately .642044, not .573868 from the erroneous expansion. The previous saddle proof and committed verifier compute the trees recursively, so this presentation error does not invalidate those certificates. The new verifier independently generates both polynomials recursively rather than copying the display. An initial manual expansion in this run failed the residual check and was replaced by the recursive version.

## 5. Literature and interpretation

Primary author abstracts/publication records checked December 12:
- Karun Adusumilli, [How to Sample and When to Stop Sampling](https://arxiv.org/abs/2210.15841), [publisher](https://academic.oup.com/restud/article-abstract/93/1/1/8105820): costly sequential minimax experiments in a diffusion/asymptotic regime; not this finite bounded-transfer benchmark.
- Butlin et al., [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708) (2023): computational indicator properties motivated by scientific theories.
- Butlin and Lappas, [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290) (2025): research, communication and deployment principles.

Contraction mapping, implicit function, Bernstein bounds, and perturbation estimates are established mathematics. The contribution is the particular uniform certificate and global incumbent performance bound for this project model. No general priority claim; targeted abstract-level review only.

Governance proposal, not a legal rule: a versioned operational calibration record should include justified uncertainty ranges, a reference distribution, the permissible investigation budget, a loss model, and a policy robustness bound or an explicit abstention/review condition. Avoid collecting more information solely because exact mathematical policy optimality is sensitive. Neither reliable operational indicators nor version continuity establish phenomenal consciousness, subjective welfare or numerical identity. Precautionary protections under moral uncertainty require independent justification and review, and human safety, privacy, consent and autonomy are hard constraints, not costs this proxy can trade away. No private data, human subjects, live AI tests or distress induction.

Next: enlarge the certified parameter region by centered/factored interval evaluation or parameter continuation; locate and certify the first actual Bellman action transition along a specified cost or transfer path. Distinguish failed enclosure tests from real transitions. Empirical estimation of e, nonstationary reliability and the normative choice of c remain open.
