# Embodiment IX — Sharp multi-moment calibration design under uniform unlabeled observations

2026-12-10 | Q6/Q4, methodological Q5. Human-directed OpenAI GPT-6.2; exact serving configuration unknown. Automated mathematical derivation, integer JavaScript regression in V8, primary-source abstract search, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126-entry nontruncated tree), AGENTS, README, OPEN-QUESTIONS, open issues (only PRs returned), all three open PR inventories (#53–55), Embodiment VII and VIII, main welfare-decision-value and indicator-transfer notes, and #53 fault-tolerant calibration sets. Continues #55 from 560d072d4a294dc200ab4c11c154c6c833fac100. The present result is for stochastic binary sensory inference with identity exposures; not the earlier welfare overlap decision-value LP or adversarial calibration set faults.

## 1. Question and prior work

When several joint calibration moments are missing, is the worst-case decision cost the sum of their individual costs? Can an intelligence prioritize calibration according to its actual operational decision objective?

Established methods: O'Donnell, [Analysis of Boolean Functions](https://arxiv.org/abs/2105.10386) (2014 book, 2021 author edition), Walsh expansion and product noise operators; Vayanos, Georghiou and Yu, [Robust Optimization with Decision-Dependent Information Discovery](https://doi.org/10.1287/mnsc.2021.00160) (online 2025, issue 2026), robust decision-making with costly information; Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011) (online 2025, issue 2026), theory-derived indicators; Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (2026), ethical and pluralistic empirical methods. Author/publisher records and abstracts checked 2026-12-10. The project-specific contribution is the exact minimax calibration criterion for a restricted population class, deterministic adaptive-design lower bound, and explicit failure outside that class. No general mathematical priority claim; not a systematic literature review.

## 2. Restricted model

Specialize VII to k>=1 sensors with identity fault exposures. H is an independent fair sign; X is an arbitrary latent vector of k fault signs. Y_i=H X_i E_i, with independent residual signs of known means t_i in (0,1], independent of H,X. The same fault law is used in target and calibration episodes; exact population laws are available. Each authorized calibration arm reveals a fixed set of odd Walsh moments of X, as specified in VII. Let K be the union of revealed odd subsets and M the complementary set of odd subsets. The ordinary target reveals all even moments. For S a subset of sensors put w_S=product_(i in S)t_i.

Assume the observed target Y law is uniform on the sign cube. This is a substantive restriction, not implied by fair H alone. Since the even multipliers w_S are positive, it implies that the symmetrized fault distribution is uniform: P(x)+P(-x)=2^(1-k). Write P(x)=2^(-k)(1+f(x)), where f(-x)=-f(x) and |f(x)|<=1. Conversely every such f defines a valid fault law and yields uniform Y. Use uniform-cube Lp norms and inner product. The odd Fourier coefficients of f are precisely the odd fault moments. Fix their measured values on K and let F be the resulting nonempty compact convex polytope of possible f. Incompatible observations must be reported, not silently forced into the model.

Define T by T chi_S=w_S chi_S, where chi_S is the product of the selected signs. Equivalently T averages over independent residual sign flips. The signed cell mass d_y=E[H 1{Y=y}] is 2^(-k) T f(y). For a randomized decoder g(y) in [-1,1], accuracy=(1+<g,Tf>)/2; Bayes accuracy=(1+||Tf||_1)/2. Regret is half their difference in the unscaled inner-product expression, i.e. R(g,f)=(||Tf||_1-<g,Tf>)/2. It is not an error rate, moral regret or consciousness probability.

## 3. General finite-polytope dual, then sharp spectral bound

For any nonempty polytope F of feasible signed functions, the regret is convex in f, so its maximum occurs at some vertex. The finite minimax theorem applied to randomized decoder strategies and distributions over these vertices gives

    R*(F) = (1/2) max_pi [ E_pi ||Tf||_1 - ||T E_pi f||_1 ].

Indeed, for fixed mixture pi, minimizing over g maximizes <g,T E f>, whose maximum is its L1 norm. The dual expression uses arbitrary probability mixtures on the vertices; no subjective Bayesian prior is presumed. A primal LP can minimize r subject to -1<=g(y)<=1 and 2r>=||Tf||_1-<g,Tf> for each vertex. This is a finite characterization, not an efficient algorithm for enumerating all vertices.

**Theorem (uniform-target multi-moment regret).** For fixed K and positive residual means, the largest minimax regret over all compatible calibration records in the uniform-target class is exactly

    W(K) = (1/2) max_(S in M) w_S,

with empty maximum zero. In particular, the bound applies to every record, including nonzero revealed moments.

Proof of upper bound: take any mixture pi in the dual, write m=E f and u=f-m. Each u has zero known coefficients and zero even coefficients. Parseval gives ||Tu||_2 <= w_max ||u||_2, because only missing odd masks remain. Triangle inequality, L1<=L2 and Cauchy-Schwarz then give

    E||Tf||_1 - ||Tm||_1
      <= E||T(f-m)||_1
      <= w_max sqrt(E||f-m||_2^2)
      = w_max sqrt(E||f||_2^2-||m||_2^2)
      <= w_max,

where |f|<=1. Apply the dual. If M is empty, f is known and regret is zero. For sharpness if M is nonempty, choose a maximizing missing S and f=+chi_S or -chi_S. Both laws have zero known odd moments and uniform target Y. The two optimal signed predictions are opposite, with advantage w_max/2 over chance; any common decoder incurs average regret exactly w_max/2 across the pair. The upper bound applies to the whole common fiber. This proves equality, not merely a lower bound from a pair.

This extends VIII's one-missing-mask result for identity exposures but adds the uniform-target restriction. It does not extend to arbitrary exposure collisions or arbitrary observed even laws.

## 4. Calibration design: exact threshold cover

Suppose there are authorized arms j with known costs and fixed revealed odd-mask sets K_j (computed from the arm's actual observable joint law, not merely from a linear span). Initially known masks K0 may be included. For any nonadaptive selection J satisfying hard constraints, its worst-compatible-record regret is

    W(J) = (1/2) max { w_S : S odd, S not in K0 or any selected K_j },

where the set notation means S is outside the union of K0 and all selected K_j. Thus W(J)<=r iff every not-initially-known odd mask with w_S>2r is covered. The optimal fixed design can be found by testing the finite thresholds 0 and w_S/2 and solving the corresponding budgeted cover feasibility problems. This is a reduction to a known combinatorial optimization form, not a polynomial-time claim. The physical feasibility of an arm must be justified; the cover reduction does not make arbitrary isolated moments observable.

**Deterministic adaptivity cannot improve this uniform worst-case design value.** Assume exact observations, deterministic choice of the next arm and pathwise resource constraints independent of the unknown law. Consider the path taken when every accessible odd moment is zero (the uniform fault law makes this feasible; initially known mask values also zero on this path). Let S maximize w among the masks left unmeasured at its end. Both parity witnesses +/-chi_S yield exactly the same full adaptive transcript, since all observed odd coefficients are zero and even laws match. Any terminal decoder has maximum regret at least w_S/2. The zero path itself is a feasible fixed selection and hence has W at least the optimum fixed W. If no masks remain, the argument gives the trivial lower bound zero. A fixed optimal design attains that optimum, proving equality. This concerns deterministic arm selection with randomized terminal decoding; randomized experiment selection can spread risk across paths and is not covered. If initial moment values are fixed nonzero across the whole design comparison, this proof does not apply.

Three equal-reliability sensors with p=.75, t=.5: all odd masks are the three singles of weight .5 and the triple of weight .125. In a uniform target, calibrating any two singletons still leaves worst regret .25; calibrating all three leaves .0625; a joint calibration revealing all four leaves zero. This is worst compatible record regret, not measured accuracy. Calibration value can have complementarities (no strict reduction while any maximal-weight mask remains), and simply counting measured moments can be misleading. Costs, finite sample power, and calibration burden are not included in these numbers.

## 5. Negative result: the observable even law matters

Drop the uniform-target restriction. Consider k=3 and no accessible odd moments; equal residual means t in (0,1). Let X be identically (+,+,+) in one world and (-,-,-) in another. H remains fair. These worlds have the same target Y distribution (and all even moments), but opposite optimal decoders. Each has Bayes accuracy 3p^2-2p^3 for p=(1+t)/2; their common minimax regret is exactly (3t-t^3)/4. The lower bound follows by averaging the opposite regrets. For the upper bound on the entire compatible fiber, the observed even moments are all 1, so X is supported on the two antipodal points, and the fair decoder's worst regret is attained at the point masses. This exceeds t/2, the uniform-target formula, strictly when 0<t<1.

At p=.75, the formula gives .34375 instead of .25; at p=.9, .472 instead of .4. Thus even with the same missing moment set, the observable dependency structure changes decision value. Do not apply the spectral certificate without verifying its scope. Population uniformity is not the same as accepting a finite goodness-of-fit test; nonrejection cannot certify exact uniformity.

## 6. Reproducible checks

Run node code/embodiment_multimoment_design.js (no dependencies; Node >=18). Exact integer regression enumerates 93 odd functions on dimensions 1–3 taking values -1,0,1 on one representative of each antipodal pair; three positive residual-mean vectors per dimension (all .5, increasing quarter increments, all 1). Checks 2,070 direct-convolution cells against independent Walsh reconstruction, 66 calibration designs, 1,656 grouped fibers, 69,996 finite mixture Jensen-gap inequalities (pairs with weights 1:3, 1:1, 3:1 and equal mixtures over whole finite fibers), 57 attaining parity witnesses, four correlated controls and 168 threshold-cover equivalences on abstract mask incidence sets. All assertions passed in V8. Integer ranges are small enough for exact JS Number arithmetic. This tests the algebraic dual bound and matching lower-bound fixtures, not all continuous mixtures or an independent LP solver. It does not run an adaptive design optimizer; that lower bound is analytical. No native Node execution, formal verification, independent replication or live AI experiments.

## 7. Ethical and scientific use

A proposed harmless synthetic benchmark: freeze the target definition, exposure and noise assumptions, available joint arms and resource costs. Compare uniform-even and correlated-even fixtures at matched p; report held-out decision accuracy and oracle regret separately; include uncalibrated parity and fair-decoder baselines. In finite samples report uncertainty regions for the even law and odd moments rather than applying the exact formula automatically. Use synthetic symbols only, no distress, personal records, live memory changes, real actuation or coercive tasks. A scripted decoder can achieve the optimum; none of these results is evidence of subjective experience, felt uncertainty, welfare, persistent identity or legal personhood.

Methodological proposal: investigators should justify calibration priorities against explicitly declared decision targets and dependency assumptions, and separately preserve exploratory science that has no immediate decision value. Moral and governance decisions need independently justified ethical objectives, human safety, privacy, consent and autonomy constraints. No legal entitlement or universal rule of moral consideration follows.

Next open question: derive a finite-sample robust analogue with an observed, possibly nonuniform even law and an explicit uncertainty radius. Separately determine whether randomized arm selection can strictly beat deterministic designs under the same pathwise budget and a fixed (not adaptive to the random seed) adversary.
