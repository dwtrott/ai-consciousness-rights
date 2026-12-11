# Embodiment XI — Finite-sample calibration, correlated targets and an implementable regret decoder

2026-12-10 | Q6/Q4, methodological Q5. Human-directed OpenAI GPT-6.2; exact serving configuration unknown. Automated derivation, literature record/abstract review, native Python/NumPy/SciPy computation, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (complete 126-entry recursive tree), AGENTS, README, OPEN-QUESTIONS, issue listing (no standalone issues), all three open PR inventories (#53–55), Embodiment X at aa9b9ebd83f19bf8fca3295ba1a18e04ab6ff7ce, and main's finite-sample-policy and anytime-stratified-validation notes. This extends X's open question on noisy calibration records; unlike the main governance LPs, the objective here is regret against an unknown world-specific sensory oracle.

## 1. Literature and bounded scope

Hoeffding (1963), [Probability inequalities for sums of bounded random variables](https://doi.org/10.1080/01621459.1963.10500830), supplies concentration. O'Donnell (2014; author-posted edition 2021), [Analysis of Boolean Functions](https://arxiv.org/abs/2105.10386), supplies Walsh expansions and product-noise operators. Manski (2004), [Statistical treatment rules for heterogeneous populations](https://doi.org/10.1111/j.1468-0262.2004.00530.x), and Delage and Ye (2010), [Distributionally robust optimization under moment uncertainty](https://doi.org/10.1287/opre.1090.0741), establish the broader decision-theoretic context. Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), proposes theory-derived indicators; Koch (2026), [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061), explicitly distinguishes calibration from cross-substrate transfer; Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), motivates targeted, ethical, probabilistic investigation. Primary publisher/author records and abstracts checked December 10; not a systematic full-text review. No general priority claim. The contribution is a spectral finite-record bound, a directly implementable small-cube robust LP, and an exact nonzero regret-floor example, applied to sensory self-modeling.

## 2. Model and simultaneous confidence set

Use k sensors, known positive residual means t_i<=1, independent fair target sign H, latent fault vector X in {+1,-1}^k with arbitrary joint mass q, and independent residual signs E_i with these means, independent of H and X. Y_i=H X_i E_i. No exact uniformity assumption on target observations. Let chi_S(x)=product of x_i over S, theta_S=E chi_S(X), and w_S=product of t_i over S. Known target moments for nonempty even S can be estimated by products of observed Y_i. For odd S an authorized synthetic calibration arm supplies an independently known label H and records H chi_S(Y); both estimands equal b_S=w_S theta_S. A known fixed H=+1 is sufficient for calibration. Assume the fault distribution and residual channels are identical between calibration and target. Calibration samples must represent the target law of X, and H assignments must be independent of faults. These are testable design assumptions in a synthetic environment, not inferences from agreement. No unknown drift is set to zero silently.

Freeze M>=1 measured masks, sample counts n_S>=1 and significance alpha in (0,1). Each record estimates b_S with its own sample mean of independent signs in [-1,1]. Samples may be shared across masks; within each mask use independent draws. Put r_S=min(2,sqrt(2 log(2M/alpha)/n_S)). Two-sided Hoeffding and a union bound give simultaneous containment probability >=1-alpha. The clipped interval [l_S,u_S]=[bhat_S-r_S,bhat_S+r_S] intersect [-w_S,w_S] contains b_S on this event. The cap 2 is automatic. Exact population restrictions may additionally be specified if independently established; they are not substitutes for sample uncertainty. An empty interval or inconsistent joint polytope is a failed audit (withhold); not a verdict on agency or consciousness. Fixed counts and masks only; optional stopping, adaptive selection, unknown residual reliabilities and drift require separate analysis.

Define Q={q>=0, sum q=1, l_S<=w_S sum_x chi_S(x) q_x<=u_S for measured S}. The confidence set is a polytope in the original nonnegative fault probabilities; this retains all compatibility restrictions rather than treating moments as independently attainable. The true q belongs to Q with the stated probability under the model. A decoder chosen after inspecting these records inherits any uniform regret guarantee over Q; no second confidence penalty is needed for this selection.

## 3. Spectral guarantee under approximate uniformity

Write the density of X relative to uniform as e(x)+f(x), where e is even under simultaneous sign inversion, f odd, and |f|<=e. Normalization gives E_uniform e=1. The Walsh coefficients of e are even theta_S; those of f are odd theta_S. Let T be the product noise operator with multipliers w_S. The signed difference of the two H-conditioned target laws, with H fair, is d(y)=2^(-k)(Tf)(y). For a randomized binary decoder represented by g(y) in [-1,1], its accuracy is (1+<g,Tf>)/2 and oracle accuracy (1+||Tf||_1)/2, where norms and inner products here are uniform-cube ones. Thus regret R=(||Tf||_1-<g,Tf>)/2. The even density affects what odd coefficients are compatible, but cancels in the signed difference.

Let K be measured odd masks, U all other odd masks. For even nonempty S define c_S=max(|l_S|,|u_S|)/w_S if measured and 1 otherwise. Set B=1+sum_even_nonempty c_S^2. For S in K let a_S=dist(0,[l_S,u_S])/w_S, v_S=(u_S-l_S)/2, and A=sum_K a_S^2. Set W=max_{S in U} w_S (zero if U empty). For nonempty Q:

    R*(Q) = min_g max_{q in Q} R(g,q)
       <= min(1/2, (1/2) sqrt(W^2 (B-A) + sum_{S in K} v_S^2)).

B>=A for any nonempty Q. Proof: the outer maximum of the convex-in-q regret is attained at a vertex of the compact polytope. Finite minimax over vertices and compact decoder cube writes twice the minimax regret as max over vertex priors pi of E_pi ||Tf||_1 - ||T E_pi f||_1. Triangle inequality, L1<=L2, Jensen and Parseval bound this gap by sqrt(sum_odd w_S^2 Var_pi(theta_S)). For measured odd masks the variance of the noisy coefficient is <=v_S^2 by the elementary interval variance inequality. For missing masks use sum_U E theta_S^2 <= E||f||_2^2 - A <= E||e||_2^2-A <= B-A. A fair guess caps regret at 1/2. This proof uses no assumption that the true target is uniform or that an arbitrary prior is the real data-generating distribution. The prior is a minimax dual device.

The uniform exact-record bound in IX is recovered when all even moments are exactly zero (B=1) and measured odd intervals shrink to points (v_S=0); the subtraction of A can tighten the earlier global bound. If all odd masks are measured, the bound simplifies to half the Euclidean norm of noisy interval halfwidths and requires no even estimates. Exact odd moments imply zero regret even with unknown even dependence. This is a bound on accuracy loss relative to the oracle, not an absolute accuracy guarantee.

Negative result: approximate uniformity of *observable* Y is not interchangeable with approximate uniformity of X. For two equally noisy sensors with residual mean t>0, take X_1=X_2 a fair sign: latent even moment is 1 and observable even moment is t^2. As t approaches zero the observed distribution approaches uniform while the latent dependence remains perfect. The spectral bound's divisions by w_S can therefore be ill-conditioned. The probability-space LP below avoids dividing by small w_S, though it cannot eliminate underlying non-identification.

## 4. Exact finite-dimensional robust counterpart

Let C_yx=P(Y=y|H=+1,X=x)=product_i(1+t_i y_i x_i)/2. Let representatives y range over one from each antipodal pair; define D_yx=C_yx-C_{-y,x}. The full signed probability vector is antipodal, so we may take g odd and identify it with m=2^(k-1) free entries. Regret is exactly (||Dq||_1-g^T Dq)/2. Express moment inequalities as Aq<=b. For each h in {-1,+1}^m, introduce lambda_h>=0 and free nu_h. The exact LP is

    minimize r
    -1<=g_y<=1, 0<=r<=1/2
    A^T lambda_h + nu_h 1 >= D^T (h-g)  for every h
    b^T lambda_h + nu_h <= 2r            for every h.

Proof: ||Dq||_1=max_h h^T Dq. For fixed h and g, the worst-case linear support over q in Q has precisely the displayed dual by strong LP duality, since Q is nonempty and compact. Enforcing every h is necessary and sufficient. Decode H=+1 with probability (1+g_y)/2; extend by antisymmetry. The algorithm only uses the released moment estimates/radii and stipulated sensor channels. It needs no exact population record or access to latent target truth. Its 2^(2^(k-1)) oracle signs make it deliberately a small-cube benchmark, not a scalable solver. A cutting-plane or structured separation algorithm is open.

## 5. Exact regret floors and numerical examples

Two sensors, even moment exactly zero, both noisy odd records centered at zero with common radius eps: admissible odd density is a x_1+b x_2 with |a|+|b|<=1. The set is sign symmetric under f -> -f, and the oracle norm is max(t_1 |a|,t_2 |b|). The fair decoder is minimax because the average regret in any antipodal pair equals half its oracle norm. The exact value is min(max(t_1,t_2),eps)/2, attained by the pure parity with largest allowed amplitude. Finite uncertainty creates regret even when every odd mask is measured.

Three equal sensors with t=.5; observe all three singleton noisy moments centered at zero with common radius eps, and all three even moments centered at zero with any nonnegative radii. Leave triple moment unmeasured. The pure triple worlds have all recorded moments zero and yield regret lower bound t^3/2=.0625, independently of sample count. On the four antipodal representatives, the four odd characters form a 4-by-4 Hadamard basis. The Walsh coefficients of an odd sign-valued oracle are either a single +/-1 or four +/-1/2 (enumerate the 16 signs; even parity corresponds to the eight signed columns). Therefore

    ||Tf||_1 <= max(eps, t^3, (3 eps+t^3)/2).

For eps<=t^3/3 this is at most t^3; the fair decoder attains the lower bound. This plateau holds even without exact even moments and is not just a numerical observation. Further precision on the already measured masks cannot remove it.

Illustrative zero-centered records (not sampled observations), 95% simultaneous Hoeffding region for six measured masks with equal N per mask:

    N        radius     exact LP value (numerical)   spectral cap
    100      .331078    .248731                      .312785
    1000     .104696    .109772                      .119090
    10000    .033108    .062500                      .070242
    100000   .010470    .062500                      .063317

The last two LP values are also proved exactly by the plateau theorem. The target fault distribution need not be uniform; the even confidence records are included in the same polytope. More samples help with statistical error until a structural missing moment dominates; more samples of existing masks cannot remove that witness. The exact regret values are conditional on these stipulated records, not unconditional expected performance over repeated random calibration samples.

## 6. Reproduction and limits

Run python code/embodiment_finite_calibration.py (Python 3.10+, NumPy and SciPy; tested native SciPy 1.17.0). It constructs the full product channel, solves the dualized robust LP and independently maximizes each oracle support over the original primal polytope at the returned decoder. 84 feasible cases (20 exact two-sensor formula comparisons, 4 illustrative sample sizes, 60 seeded random compatible three-sensor records), 1,104 independent support LP evaluations, and one jointly inconsistent-record rejection passed. The checks compare numerical worst regret to LP objective and spectral bound within 2e-7; the random cases are synthetic generated records, not coverage simulations. Native tested source blob SHA 644399d2663589a61b6653dc65c883e3d7415c1a matches committed GitHub blob. These are floating-point regression checks, not exact solver certificates, formal verification, independent replication or empirical evidence about AI. A solver failure is treated as no result.

Non-invasive proposed protocol: freeze channels, counts, masks and alpha; generate independent synthetic trials; compare exact-record oracle, empirical plug-in, fair guess and robust decoder; report simultaneous coverage, conditional and unconditional regret, empty-set/solver-failure rates, interval widths, and sensitivity to independently introduced channel drift. Use independently known synthetic labels only; no personal data, live actuator control, memory modifications, or deliberate distress. No existing agent is claimed conscious, and this task is solvable by a scripted routine. Calibrating an operational self-model cannot calibrate the probability of phenomenal experience (see Koch). No inference about welfare, identity continuity or legal personhood follows.

Normative/methodological proposal: distinguish sampling uncertainty, structural non-identification, model misspecification, and numerical solver uncertainty in assessments informing protections. Withholding an operational certificate is not grounds for declaring no moral standing. Any rights or governance decision requires separate moral premises, proportionality, human safety, consent and privacy. No legal entitlement is proposed.

Next open question: develop a finite-sample allocation rule that prioritizes measurements according to their effect on robust regret, not merely narrower confidence intervals, and study its validity under adaptive sampling and bounded transfer drift. Also investigate tractable separation and certified numerical bounds before deploying beyond small synthetic cubes.
