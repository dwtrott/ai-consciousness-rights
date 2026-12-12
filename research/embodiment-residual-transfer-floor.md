# Residual calibration under bounded transfer: sharp information floor and threshold failure

2026-12-12 | Q4/Q6, with Q2/Q3/Q5 implications. Conditional mathematics, synthetic exact-arithmetic regression, proposed protocol. Human-directed project charter and recurring research request; OpenAI GPT-6.2 (serving build unknown), automated reasoning, exploratory native Python/SciPy, exact V8 regression, primary-literature retrieval and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, untruncated), README, AGENTS, OPEN-QUESTIONS, all four open PR summaries and inventories (#53–56); no standalone open issue returned. Read main indicator-transfer-audit, fallible-reviewer-calibration, adaptive-audit-misspecification, #55 remapping-transfer and sequential-drift-certificate, and full #56 calibration/minimax-regret notes at 49e129f26fd409533766a75c62491c26d5bd6e55. Unlike earlier indicator prevalence transfer or sequential drift, this note treats regret of choosing an audit shape under bounded mismatch between a reference error rate and the target conditional miss ceiling.

## 1. Contract and literature

Retain the eight-read C=4,D=5,K=3,L=2 benchmark, fixed errors and blind domains, private row/column permutations, clean reads always clear, history-conditional target miss ceiling q, independent Bernoulli(q) least-favorable audit channel, no further side information and mandatory clean certification. Reference data are S~Binomial(n,r), with r in [0,1], independent of target truth and faults conditional on the parameters. Now |r-q|<=epsilon, for a specified justified radius epsilon in [0,1]. Reference trials are separately funded and their known operational error labels are exact. No inference of epsilon from source data alone is permitted. The regret comparator knows q and has the same eight target reads. All losses below are probabilities, not moral utilities.

Primary author/publisher material consulted December 12:
- Montiel Olea, Qiu and Stoye (2026), [Decision Theory for Treatment Choice Problems with Partial Identification](https://academic.oup.com/restud/article-abstract/93/6/3981/8488610), publisher abstract: partial identification, extrapolation and randomized minimax-regret rules. Closely related established work.
- Manski (2022), [Identification and Statistical Decision Theory](https://arxiv.org/abs/2204.11318), author abstract: separates identification from sampling, and randomization under ambiguity.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), author abstract indexed at https://pubmed.ncbi.nlm.nih.gov/41219038/: theory-derived computational indicators inform credences, not independent phenomenal labels.
- Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: responsible objectives, procedures and communication.

Targeted abstract-level check, not a systematic priority review. Partial identification and randomization are established. The specific contribution is the sharp transfer floor and its saturation threshold for our audit polynomial, a finite-sample convergence bound, and a proof that the previous single-boundary randomized threshold class ceases to be sufficient.

## 2. Exact reference-information floor

The prior complete-class certificate shows every admissible eight-read shape is pointwise dominated by some mixture of A and B. The verifier repeats the 6,225-design enumeration and 101-histogram Bernstein certificates. Thus every policy, including adaptive audit policies conditional on reference observations, can be reduced without loss to an A-selection probability w. Set

    d(q) = R_A(q)-R_B(q) = q(1-q)^2(2q-1)/20
    m(r) = max_{q in I(r)} (-d(q))_+
    p(r) = max_{q in I(r)} ( d(q))_+
    I(r) = [max(0,r-epsilon), min(1,r+epsilon)].

For any w in [0,1], regret at q is g(w,q)=(1-w)(-d(q))_+ + w(d(q))_+. When r is supplied exactly the worst regret at r is max((1-w)m(r),w p(r)). The exact minimax action is w*(r)=m(r)/(m(r)+p(r)) when the denominator is positive; choose any value when both vanish. This is a measurable policy since m,p are continuous and the formula is continuous away from the zero denominator. Its exact global value is

    T(epsilon) = max_{r in [0,1]} H(m(r),p(r)),
    H(a,b) = ab/(a+b) for a+b>0, H(0,0)=0.

Proof: every policy must suffer at least the pointwise minimum for each r. Equalizing the two nonnegative affine losses attains that minimum, including the one-sided zero cases. The continuous H extends at the origin, and compactness yields a maximizing r. Thus this is sharp, not merely a lower bound. Equivalent two-world form:

    T(epsilon) = max H(-d(l),d(h))
    over 0<=l<=1/2<=h<=1 and h-l<=2epsilon.

For a fixed reference r, maximizers of the two signs exist; if both positive they are in the same interval, hence their distance is <=2epsilon. If either is zero the contribution is zero. Conversely any such pair admits a common reference mean r=(l+h)/2, and monotonicity of H yields at least the displayed value. This also supplies indistinguishability witnesses: both target worlds produce exactly the same reference-data law at every sample size. No amount of reference sampling distinguishes them.

## 3. Saturation and strict floor

Let s=sqrt(17), l*=(7-s)/16, h*=(7+s)/16. The derivative d'(q)=(q-1)(8q^2-7q+1)/20 shows these are the unique respective positive maxima of -d and d on the two halves. Their values are M=(107+51s)/81920 and P=(-107+51s)/81920. Consequently

    T(0)=0;
    0<T(epsilon)<sqrt(17)/4335  for 0<epsilon<s/16;
    T(epsilon)=sqrt(17)/4335   for epsilon>=s/16.

For strict positivity choose l,h on opposite sides of 1/2 and close enough. For the upper bound, H is strictly increasing in each positive argument, so equality with H(M,P) requires both unique maxima, which are separated by 2s/16. They are jointly feasible exactly when epsilon>=s/16. In that regime even an exactly known r cannot outperform the previous no-calibration minimax mixture. The same constant policy attains T for every finite n as well. T is nondecreasing by nested uncertainty sets. As epsilon tends to zero, T(epsilon)/epsilon tends to 1/160: for a positive pair both lie within 2epsilon of 1/2, and |d(q)|=(1/80+o(1))|q-1/2| uniformly there by differentiability. Their distances sum to at most 2epsilon, and H(a,b)<= (a+b)/4. The symmetric pair l=1/2-epsilon, h=1/2+epsilon attains the matching first-order lower bound.

For evaluating T, each of m and p is the corresponding sign-part at the projection of l* or h* onto I(r), since each sign-part is unimodal with zero tails. This leaves a one-dimensional continuous maximization with no search over audit shapes.

## 4. Finite calibration: uniform convergence and loss of the threshold complete class

Write T_n(epsilon) for the best worst regret with n independent reference trials. Always T_n>=T: the exact-reference experiment can emulate any finite experiment and apply its policy, or equivalently average its choice over S given r. Ignoring extra trials proves monotonicity in n. For a constructive upper bound choose w*(S/n) using the exact-reference rule. For any compatible q,r, project q onto I(S/n), yielding q' at distance at most |S/n-r|. On [0,1], |d'|<=1/10 (quadratic 8q^2-7q+1 ranges from -17/32 to 2). The piecewise-linear function z -> (1-w)(-z)_+ + w z_+ is 1-Lipschitz, so g(w,q) is 1/10-Lipschitz in q uniformly in w. Hence

    T(epsilon) <= T_n(epsilon)
      <= min(T_no_cal, T(epsilon) + 1/(20 sqrt(n)))  (n>=1).

Indeed g(w*(S/n),q')<=T and E|S/n-r|<=sqrt(r(1-r)/n)<=1/(2 sqrt(n)). This proves uniform convergence and does not require smoothness of the optimal choice probability.

**Negative result: the earlier single-boundary threshold complete class is invalid with any fixed epsilon>0 for sufficiently large n.** Choose an interior maximizing reference r* where T>0 (endpoints cannot attain positive T unless the radius crosses the midpoint; even then the same maximizing pair can be assigned its interior midpoint). Both m(r*),p(r*) exceed H(m,p)=T. By continuity choose two distinct interior reference values r0<r1 with a=min(m(r0),p(r0),m(r1),p(r1))>T. Let Delta=r1-r0. For any policy that chooses A below count j, B above j, and randomizes only at j, at least one of r0,r1 is at distance >=Delta/2 from j/n. Chebyshev implies that at that r the choice is concentrated on a single action with probability at least 1-1/(n Delta^2), regardless of boundary randomization. Select the target q maximizing the regret of that action. Worst regret of every such threshold is therefore >= a(1-1/(n Delta^2)). This tends to a>T, whereas the plug-in policy above approaches T. The result allows thresholds depending on n; it does not rule out monotone policies that randomize at multiple counts or a random mixture of thresholds.

Concrete exact certificate: epsilon=0.10, r0=.47, r1=.53, n=1,000,000. On these windows the grid contains all endpoints. The minimum sign-part maximum is at least 0.000737751 (grid witness). The threshold lower bound is 0.0007375460691..., and the plug-in upper bound is 0.000627170679..., strictly smaller. This n is a sufficient bound, not the first sample size where the class fails. No exact finite-n optimal policy is asserted below saturation.

## 5. Reproducible floor enclosures

Use rational mesh r=i/N, q=j/N, N=100,000, integer epsilon*N. At each r the grid sign maxima are obtained by clamping the grid peak to the feasible window; the verifier independently checks unimodality on the grid. All sign-part numerators are integers over denominator 20*N^4. H comparisons use exact integer cross multiplication. The grid maximum is a lower bound for T. For grid r, each true maximizing q has a feasible nearest grid point within 1/(2N). The sign maxima are therefore each within 1/(20N). Each of m(r),p(r) is 1/10-Lipschitz in r by projecting its maximizer into the shifted interval. H is 1-Lipschitz in the sup norm on the nonnegative quadrant: partial derivatives b^2/(a+b)^2, a^2/(a+b)^2 sum to at most 1, with continuity at origin. Rounding a maximizing r adds at most another 1/(20N). Thus the grid lower plus 1/(10N) is a rigorous continuum upper bound. This uses exact integer arithmetic plus the analytic Lipschitz proof, not an unqualified grid search.

| epsilon | T lower (rounded down) | T upper (rounded up) |
|---:|---:|---:|
| .01 | .000062450 | .000063451 |
| .05 | .000306282 | .000307283 |
| .10 | .000576170 | .000577171 |
| .15 | .000779325 | .000780326 |
| .20 | .000902220 | .000903221 |
| .25 | .000950197 | .000951198 |
| .26 | exact sqrt(17)/4335 | same |

The upper at .25 can also be tightened by the no-calibration ceiling; strict inequality follows analytically. At .10 the irreducible excess risk is about .0576 percentage points (not 5.76%). The saturation radius is about .257694; beyond it free calibration cannot lower worst regret at all. Exploratory floating-point maximization was used only to choose examples; final enclosures are rigorous and no claim is made that the displayed maximizing grid points are the exact real optimizers.

Run node code/embodiment_residual_transfer_floor.js (Node >=18, no dependencies). Executed the verifier function in V8 before committing: 6,225 designs, 101 distinct histograms pointwise certified, 100,001 grid reference values at each of eight radii, exact threshold inequality passed. The 0-radius grid upper is loose by design; the analytical value is exactly zero. Native standalone Node execution, independent replication, proof-assistant verification and systematic literature review remain outstanding.

## 6. Proposed non-invasive research and governance protocol

Use synthetic known-error registers with declared independent reference channels. Freeze the calibration population, target version, authorized access, ceiling definition, tolerance and comparator before testing. Vary r and q independently across the allowed band and include same-r, opposite-oracle worlds as negative controls; include shared error dependence and version drift as assumption-violation controls. Report sampling uncertainty separately from transfer uncertainty. Estimating r accurately is not evidence for a bound on |r-q|; justify that separately using authorized representative target mechanism audits or report sensitivity across plausible radii. A marginal miss estimate is not a history-conditional ceiling. Do not increase access or collect private memory to fit the model; no personal data, real-system or human-participant experiment was conducted. Do not use self-report or induced distress as ground truth. For identity continuity only evaluate predeclared operational transition predicates; phenomenal continuity is not identified. For welfare and governance, recommend transparent uncertainty, abstention, individual review, reversible proportionate protections, privacy and human safety. These are normative proposals, not legal assertions; the mathematical regret is not a welfare loss. No conclusion about consciousness, subjective experience, moral status or legal entitlement follows.

Next: characterize the exact finite-n transfer-aware complete class below saturation. Is a general monotone multi-count randomized policy sufficient, and can a finite-dimensional exact primal-dual certificate exploit the geometry of the overlapping reference intervals? Also compare target-audit and reference costs only after independently justifying a common loss and ethical constraints.
