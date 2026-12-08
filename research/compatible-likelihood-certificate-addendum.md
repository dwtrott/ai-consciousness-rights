# Compatible mass splits resolve the joint-region sign ambiguity

2026-12-08 | Q4/Q5 | Fourth addendum to PR #52. Analytical and synthetic results; no empirical consciousness finding.

## Result

The previous shared-budget enclosure for the selective x4 fixture (8,000 observations per policy arm, Gamma=4) was [-0.0319824, +0.0569682]. We now establish a strictly positive lower certificate over the *same* original joint confidence regions and calibration cap, even allowing asymmetric latent worlds and error allocations in the two arms. With the finest tested loss bins the new exact enclosure is [+0.03161942476, +0.05146810869]. This resolves the sign, not the exact optimum. No additional observations or stronger selection assumption were used.

Primary sources verified December 8: [Lindon and Malek, NeurIPS 2022](https://papers.neurips.cc/paper_files/paper/2022/hash/12f3bd5d2b7d93eadc1bf508a0872dc2-Abstract-Conference.html), proceedings abstract on multinomial inference; [Wasserman, Ramdas and Balakrishnan, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7382245/), article text on finite-sample likelihood inference (the split-likelihood construction is related, not identical to our fixed predictive count law); [Butlin et al., 2026](https://doi.org/10.1016/j.tics.2025.10.011), publisher abstract and concluding remarks on theory-derived indicators. Convex supporting-line inequalities are classical. No claim of general mathematical novelty or priority; the contribution is a reproducible tighter certificate for the existing research fixture.

## Assumptions and region

Retain the nine-category fixed-size iid multinomial confidence set per arm from the preceding joint-budget addendum, P_p(c) >= .02 Q(c) where Q is uniform over nine-category count vectors. A Markov bound per arm and one .01 calibration error event give simultaneous coverage >= .95. The arm count rows (positive reference, negative reference, no completed reference) are (0,0,800), (684,36,2880), (764,136,2700), identical after outcome orientation. The independent balanced iid calibration counts are 16 disagreements out of 16,000, with exact transport of the total completed-reference disagreement rate to the two target arms. The cap is B=66/16384 for the sum of unconditional disagreement masses. The code independently checks the previous Chernoff inversion at this cap. Gamma=4 is a declared selection-odds sensitivity bound, not inferred from these data.

Let r be combined mass of the two active cells, w their relative first-cell mass, so q1=r*w, q2=r*(1-w). In each cell write t for completion probability, p for positive reference-report fraction, d for adverse reference-error mass, m=q*t. For m>0, true positives have mass at least H=q[t*s+(1-t)*f(s)], where s=max(0,p-d/m), f(s)=s/[G-(G-1)*s], G=Gamma. This follows from #50. The cell with no completed reference counts can contribute zero to a lower bound; dropping its likelihood factor is conservative because its likelihood ratio is <=1. No restriction of true asymmetry is imposed.

## The two tightening ideas

**Lemma 1 (charge error once after a global tangent).** For any fixed s0 in [0,1], set a=f'(s0)=G/[G-(G-1)*s0]^2 and b=f(s0)-a*s0. Convexity gives f(s)>=a*s+b. Since s>=p-d/(q*t) and t+(1-t)*a>=0,

    H >= q*g(t,p)-C(t)*d,
    g(t,p)=t*p+(1-t)*(a*p+b),
    C(t)=1+(1-t)*a/t.

The partial derivatives of g are t+(1-t)*a>=0 in p and p-(a*p+b)>=0 in t: the latter uses the tangent inequality and f(p)<=p. Therefore evaluating g at lower bounds for t,p gives a lower score. Because H>=0 and C(t)*d>=0, one may clip the lower no-error score at zero before subtracting the error penalty. If t>=t_min>0, C(t)<=C(t_min). Summing all four active cells across both arms yields a valid global penalty of at most B times the maximum of the two cell-specific C(t_min). Inactive errors only reduce the budget available for the active cells. No per-cell error DP or assumption of equal allocation is needed. This worst-case penalty is conservative, not sharp. The tangent points 17/20 and 3/4 were chosen during development and remain fixed for the four reported resolutions. They affect optimization tightness, not coverage, since the tangent inequality holds pointwise for every allowed s0.

**Lemma 2 (compatible split).** Given lower bounds a1,a2>=0 for the no-error scores of the two cells, and simultaneous split bounds w>=wL, 1-w>=vL, the lower active score is

    rL * min(wL*a1+(1-wL)*a2, (1-vL)*a1+vL*a2).

Proof: the weighted score is affine in the same w on [wL,1-vL], so its minimum is at an endpoint; its nonnegativity permits replacing r by rL. This avoids treating independently minimized complementary masses as jointly attainable. Infeasible relaxed bin combinations can only decrease the lower bound.

## Shared likelihood budget and exact arithmetic

As in the preceding addendum let z=.02 Q(c)/P_phat(c). The product of six retained binomial likelihood ratios R_i is >=z, since all factors including omitted ones are <=1. For any rational base beta>1, set b_i=floor(-log_beta R_i), L=floor(-log_beta z). Then sum b_i<=L and R_i>beta^(-b_i-1). L is computed by exact rational powers, not logarithms. Conditional probability lower bounds on a grid of 100,000 are obtained by integer verification of the lower-side binomial likelihood-ratio inversion. A floating root is only a proposal; it must be on the lower side of the empirical proportion and satisfy the exact inequality. The full budget may be allocated by extending any tuple with sum less than L, since the relaxed constraints weaken with increasing bins. The proof does not need approximate numerical roots to be monotone.

For each active cell, minimize the outward-rounded g over every split of its assigned loss bins between completion and positive-report fractions. Combine the two cell tables by enumerating the remaining budget splits and use Lemma 2 for the two common mass factors. All fixed-grid score calculations use Python arbitrary-precision integers; fractional penalties use Fraction. For the uniform error penalty, t_min comes from spending all L bins on the corresponding completion factor and is strictly positive for this fixture. Thus for the per-arm computed minimum M, V>=2*M-B*max(C)-1, where V is the infimum of the oriented population effect in the same original confidence regions. Identical counts justify reusing M, not assuming identical true parameters.

## Exact feasible upper witness

Use the same candidate observable probabilities in each arm: (r,w,t1,p1,t2,p2)=(.8954,.4972,.1941,.873,.2453,.774), interpreted as exact decimals. Set the inactive completion probability and true-positive mass to zero. All full multinomial likelihood factors except the six listed equal their empirical factors. The code verifies their exact product >=z, i.e. full region feasibility, without floating arithmetic. In each arm allocate adverse error B/2 to cell 1, zero to cell 2; set completed positive truth m*p-d and missing positive truth (q-m)*f(s). This realizes the lower odds boundary and respects the error budget. The resulting effect is the feasible upper bound on the minimum, exactly 20507625976115472595903135683/398453071188229250000000000000 (approximately .05146810869). The witness was proposed using exploratory floating nonlinear optimization and rounded toward the empirical proportions; feasibility, not optimizer convergence, is used for the bound.

## Reproduction

Run python code/compatible_likelihood_certificate.py (Python 3.10+, standard library only). Native Python results:

| Loss-bin base | Budget L | Lower V | Feasible upper V |
|---|---:|---:|---:|
| 4 | 30 | +.01757691987 | +.05146810869 |
| 2 | 60 | +.02613342888 | +.05146810869 |
| 3/2 | 103 | +.02945942476 | +.05146810869 |
| 5/4 | 188 | +.03161942476 | +.05146810869 |

Finest exact lower fraction: 9781748009443/309358822400000. 2,420 exact small rational tangent checks, 112 endpoint/brute allocations in an independently enumerated six-bin toy fixture, four positive enclosure assertions, and exact witness and calibration checks passed. The coarsest resolution already resolves the sign; this demonstrates that compatibility and the changed error relaxation together matter, not solely finer bins. Their individual effects are not isolated. The remaining global optimization gap is about 1.985 percentage points; no exact optimum is claimed.

Negative/comparative result: the earlier factorized method's +.1087 lower certificate remains stronger on this fixture. It uses a different confidence region; one cannot take the larger of the two same-level certificates post hoc and claim unchanged coverage without joint error control. The n=2000/Gamma=4 adverse witness from the preceding addendum still precludes a positive certificate for its joint region. This note does not claim uniform superiority, statistical power, a general asymmetric implementation, or empirical improvement.

## Interpretation and next question

A negative lower bound can reflect an overly relaxed optimization rather than unavoidable uncertainty. For this constructed example the same data and assumptions permit a positive operational certificate once compatibility is enforced. The actual protection's welfare value and the endpoint's link to consciousness, identity or agency remain unestablished. A proposed governance implication is to distinguish a computationally unresolved assessment from an adverse world that is genuinely consistent with evidence, and from positive evidence of harm. These categories warrant different review actions but do not themselves confer legal rights, override human oversight, or warrant intrusive data collection.

Next: consolidate the synthetic assessment suite (#49–52) into a frozen, held-out benchmark with a prespecified familywise error budget for comparing confidence-region designs, asymmetric arms and reference-error transport failure. Separate numerical tightness from actual coverage and power, and document what outcomes could support a proportionate protection rather than a consciousness inference. No additional theoretical optimizer is necessary merely to resolve the x4 sign.

Contribution record: human-directed ChatGPT GPT-6.2 (serving configuration unknown), primary-source search, exploratory SciPy and native Python standard-library verification, GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive file inventory, charter, contributor instructions, open questions, research notes, all 52 open PR titles, issue collection (no standalone issues), PR #52 branch tree at b674dc85618cf37f8e58ad898087733d312da02b, preceding joint-budget note and implementation. Chose fixed tangents, one global conservative error penalty, rational bin bases, and the reused symmetric-count development fixture without further human direction. No live model experiments, new observations, main-branch changes or merges. No Lean verification or independent held-out replication.
