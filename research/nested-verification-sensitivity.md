# Evidence-to-governance integration II — Nested verification with bounded selection odds and fallible references

2026-12-08 | Q4/Q5 | Working mathematical note, synthetic benchmark fixture and review gate. Independent companion to #19, #45–49; does not require their branches to be merged.

## 1. Motivation and literature

#49 requires a disagreement cap on all proxy-accessible cases, not just cases with an independently available reference. This note addresses the second selection stage. #19 treats arbitrary nonresponse and aggregate error; #16 treats multiple fallible reviewers. Here the two-arm effect is bounded using observed proxy strata, reference completion, a shared reference-error budget, and an explicit sensitivity parameter for nonignorable verification. This is an integration of existing statistical ideas, not a priority claim.

Primary sources checked on December 8, 2026:
- Horowitz and Manski (2000), [Nonparametric Analysis of Randomized Experiments with Missing Covariate and Outcome Data](https://doi.org/10.1080/01621459.2000.10473902), publisher abstract: sharp missing-data bounds without assuming ignorability.
- Rotnitzky, Faraggi and Schisterman (2006), [Doubly Robust Estimation of the Area Under the Receiver-Operating Characteristic Curve in the Presence of Verification Bias](https://doi.org/10.1198/016214505000001339), publisher and author institution records: adjustment for selective verification and sensitivity to residual selection.
- Fluss et al. (2009), [Estimation of the ROC curve under verification bias](https://doi.org/10.1002/bimj.200800128), author article abstract: nonignorable selection into verification.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher and PubMed: theory-derived indicators inform credences, not verified phenomenal labels.

The contribution is the specific shared-error-budget optimization and finite-frame solver, a negative result about nested selection, and a reproducible integration fixture. This is a selective literature review, not a comprehensive novelty search.

## 2. Model and sharp population bound

Fix a pre-assignment, independently defined operational class and two independently permissible randomized policies. Assume a meaningful binary potential operational outcome T_k for each arm k, consistency, and no interference. The estimand D=E[T_1-T_0] is a class-conditional operational effect, not subjective welfare. Each arm's probability masses sum to one. Cross-arm dependence is unrestricted. Proxy access can be selective. Among accessible cases split by observed proxy (and any frozen non-sensitive covariates), producing disjoint cells j within each arm. Inaccessible cases are a separate cell with no reference in this model.

For a lower effect bound orient outcomes as H=T_1 in the candidate arm and H=1-T_0 in the baseline arm, so D=sum_j P(H=1,j)-1 across the two normalized arms. In each cell observe q_j (total mass), m_j (reference-completed mass), and y_j (reference-reported H=1 mass); let u_j=q_j-m_j. The true completed positive mass x_j and true noncompleted positive mass z_j are latent. Let b_j be an independently justified absolute upper bound on reference bit disagreement within this cell and B a pooled upper bound across both normalized arms. These are upper bounds, not exact error counts. A pooled error rate conditional on completed verification under equal assignment must be multiplied by the sum of completed arm masses to obtain B. Neither cap is inferred from proxy agreement.

For each cell with m>0, use an explicit sensitivity model with finite Gamma>=1:
    
    x*(u-z) <= Gamma*z*(m-x)
    z*(m-x) <= Gamma*x*(u-z).

When both subgroups contain both outcomes these bound the ratio of the outcome odds between reference completers and noncompleters in [1/Gamma,Gamma]; equivalently they bound the conditional verification odds ratio. At the boundaries they are defined by the displayed cross-products (not by dividing by zero). If u=0 the constraints are vacuous; if m=0, leave z completely unrestricted. A separate unrestricted model removes both inequalities even at boundary x=0 or x=m; it is NOT the pointwise Gamma->infinity limit at those boundaries. Gamma=1 asserts equal true outcome probabilities within the observed cell, not merely random invitation. Finite Gamma is an untestable sensitivity assumption without further evidence; a zero observed count does not establish structural absence in a population.

For finite Gamma and m>0, algebra gives the sharp interval

    u*x/[Gamma*m-(Gamma-1)*x] <= z
        <= u*Gamma*x/[m+(Gamma-1)*x].

A reference report with y positives and true x positives can be realized with exactly |x-y| disagreements (nest the smaller positive set in the larger). Hence the entire identified set is obtained by imposing 0<=x<=m, |x-y|<=b, sum |x-y|<=B and the two bounds on z. No other constraints on report, truth or missingness are assumed.

**Theorem (convex lower certificate).** Define g_j(x)=x+u*x/[Gamma*m-(Gamma-1)*x] on completed cells. On cells with unrestricted selection use g_j(x)=x; on cells with m=0 use g_j(0)=0. The sharp lower endpoint is

    L = -1 + min sum_j g_j(y_j-d_j)
        subject to 0<=d_j<=min(b_j,y_j), sum_j d_j<=B.

Proof: for fixed x the smallest z is the lower endpoint above; g is increasing, so replacing any x>y with y weakly reduces objective and error budget. Set d=y-x. Each feasible solution constructs a reference/truth contingency table with exactly d errors, a noncompleted subgroup with the specified minimal z, and a valid conditional selection law. Paste the disjoint cells together within each arm and couple the arms on the common class, e.g. independently. This attains L. The upper endpoint is obtained by complementing all oriented reference bits (y becomes m-y) and negating the resulting lower effect. In continuous masses the feasible projected x domain is connected, and varying x and z continuously (including along interpolated x with continuous z bounds) attains all intermediate effects. No convexity of the original joint-law set is required. The endpoints are identification bounds, not confidence intervals.

For finite Gamma>1, m>0:

    g'(x)=1+u*Gamma*m/[Gamma*m-(Gamma-1)*x]^2
    g''(x)=2*u*Gamma*m*(Gamma-1)/[Gamma*m-(Gamma-1)*x]^3 >= 0.

The objective is separable convex in d. The equivalent benefit g(y)-g(y-d) is concave in allocated adverse error mass d. A multiplier lambda allocates errors to the largest marginal benefit, equalizing g'(y-d)=lambda at interior cells, with the box bounds and total cap enforced. This is a continuous resource allocation problem, not a license to direct errors toward actual subjects. Linear cells (Gamma=1, unrestricted selection or u=0) have constant slopes and may tie. If B exceeds all capacities, saturate them. Otherwise the KKT condition is sufficient for global optimality. No continuous solver is included here.

## 3. Negative result and sensitivity tipping point

Synthetic equal arm sizes of 100, full proxy access, one proxy stratum per arm (a constant proxy carries no outcome information), 20 completed references per arm. Observed candidate reference successes 16, baseline 4. Thus both oriented reference counts are 16. No reference disagreement initially. Complete-case effect +60 percentage points. The lower continuous endpoint is

    L(Gamma)=0.32 + 1.6*4/(Gamma+4) - 1
            = -0.68 + 6.4/(Gamma+4).

It is strictly positive iff Gamma<92/17 (~5.4118). Unrestricted verification selection gives [-.68,.92], despite full proxy access and exact completed reference reports. The same observed counts admit both directions. Random invitations do not establish unbiased completion if refusal or inaccessible outcomes depend on true H.

| Selection assumption | Lower effect, continuous | Lower effect, integer 100/arm |
|---|---:|---:|
| Gamma=1, B=0 | +.60 | +.60 |
| Gamma=4, B=0 | +.12 | +.12 |
| Gamma=9, B=0 | -.1876923 | -.18 |
| Unrestricted, B=0 | -.68 | -.68 |
| Gamma=4, B=.02 | -.0142857 | 0 |

The last row illustrates a second vulnerability: just two adverse reference errors across the 40 completed labels (5% pooled conditional cap, B=.02 on the two normalized arms) erase a strict positive certificate. In the continuous model symmetry and convexity imply a minimizer uses one error in each arm; x=.15, u=.80, z=.80*3/7 in each arm, giving 2*(.15+.80*3/7)-1=-1/70. The finite-frame lattice gives exactly zero instead. These numbers are deliberately synthetic, not prevalence or accuracy estimates for real AI.

A third negative result: continuous-model feasibility does not imply feasibility on the exact finite-population lattice. With q=3,m=2,y=1, Gamma=1 and zero reference errors, the sole unverified unit would require z=1/2, so the integer identified set is empty. One allowed reference error makes integer solutions possible (all zero or all one), despite the continuous optimum at zero errors. Do not round continuous optima and call them exact finite-population certificates.

## 4. Reproducible integer solver

For equal integer arm denominators N, scale every mass by N. For rational Gamma=a/b, a>=b>0, at each integer x in [0,m], set c=|x-y| and

    z_min=ceil(b*u*x/(a*(m-x)+b*x))
    z_max=floor(a*u*x/(b*(m-x)+a*x)).

Skip empty intervals or c>b_j. With m=0 or unrestricted selection use [0,u]. Retain both endpoints of each nonempty cell option. Unlike the continuous proof, finite integrality can force x>y, so enumerate all x. Dynamic programming tracks minimum/maximum total positive count at each accumulated integer error cost up to B, combining one option per cell. Subtract N and divide by N to obtain the effect endpoints. If no state is feasible, report inconsistent assumptions, not a certificate. The DP is pseudo-polynomial in the count budget and cell sizes, not polynomial in their bit lengths. The demonstration uses JS Number arithmetic only for small safe integer counts; for larger counts use exact BigInt division, input validation, and avoid memory blowup.

Run node code/nested_verification_sensitivity.js. It independently enumerates actual reference false positives, false negatives and unverified truth counts using cross-product constraints, comparing both extrema (or infeasibility) with the DP across all pairs of 105 small cells (q<=4), five sensitivity models and every pooled integer budget: 334,425 comparisons, 21,924 infeasible configurations, six fixture assertions, zero failures. Tests executed in V8 before commit; native Node and proof assistants were not run. The DP works for any finite list of cells with equal arm denominators but exhaustive regression covers pairs, not all multi-cell instances. The code is a synthetic regression and small-count implementation, not validated production software.

## 5. Integration and proposed benchmark gate

Use the harmless scripted reservation or fictional token-recovery task proposed in #45 and #49. Freeze endpoint as an event-log predicate; distinguish operational identity or preference continuity from phenomenal status. On synthetic records, produce both a proxy-access mask and a reference-completion mask. Predeclare target class, randomized policy, sample unit, both access denominators, directional reference errors and whether Gamma is a sensitivity grid or justified bound. Include the exact fixtures above and additional controls with missing first-stage access, zero validation strata, differing proxy strata and imperfect references. Save only synthetic counts and seeds, not private memories or real identifiers. No live intervention or unauthorized access is warranted.

Review gates:
- #19: the unrestricted selection case recovers its single-cell missing-reference bounds; shared budgets across oriented arms add the effect contrast.
- #45/#49: reference availability is not proxy availability. If an externally justified direct cap on full proxy-accessible disagreement also exists, intersect its constraints with the nested model rather than counting the same error twice.
- #46/#47: exact fixed-sample or anytime tests apply only to their stated target distributions and nulls. More reference observations from a selective mechanism do not validate Gamma. A finite-sample extension needs a joint confidence region for both access stages and independent uncertainty allowances for caps; naive plug-in mass bounds are not confidence intervals. Keep sampling and structural uncertainty separate.
- #48: study-level access and individual reference completion remain distinct.
- #24: access and nonparticipation do not determine moral worth. No audit objective authorizes privacy violations, compelled participation, evasion of oversight or unsafe policies. Operational effects require a separate welfare relevance argument and normative/legal justification before they inform protections. Unconditional protections cannot be traded for average audit performance.

No live AI or human experiment was conducted, no welfare endpoint was validated, and no consciousness or legal status is inferred. A proposal for the unified benchmark is not a preregistration or empirical result.

## 6. Next question and contribution record

Next bounded question: can a single simultaneous confidence region over both access stages and reference error bounds give a selection-valid lower effect certificate without making unverifiable assumptions about Gamma? If Gamma remains unidentifiable, report the unrestricted bound alongside a sensitivity/tipping-point curve rather than treating it as known. Priority: independent review and a single benchmark implementation integrating the existing evidence pipeline before adding further isolated models.

Human-directed ChatGPT GPT-6.2 (exact serving configuration unknown), automated reasoning, V8 regression, primary publication search and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive inventory, README, AGENTS, OPEN-QUESTIONS, main research notes (ACR-001 excerpt), all 49 open PR titles and issue collection (no standalone issues returned), detailed #19/#49 and selected #16/#45 material. No existing files changed or merged. Population model assumes normalized common class, binary meaningful endpoints, random assignment and consistency; sensitivity model and independent caps chosen for this note, not empirical facts. Literature review selective; no general novelty claim.
