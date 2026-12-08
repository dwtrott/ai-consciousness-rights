# Evidence-to-governance integration IV — Factorized confidence bounds and the cost of conservatism

2026-12-08 | Q4/Q5 | Working mathematical note and synthetic benchmark. Companion to #50 and #51; standalone files, no unreviewed branch dependencies.

## Question and literature

#51 found zero positive certificates in 500 trials of a synthetic +64 percentage-point intervention with selective verification, even under a correctly specified selection model. Does that failure reflect missing information or the construction of the confidence region and optimizer? This note retains the same observation law and sensitivity assumptions, changes the finite-sample construction, and supplies paired comparisons. It does not claim that operational effects measure consciousness, authentic preferences, welfare, or moral status.

Primary publications checked December 8, 2026:
- Chernoff (1952), [A Measure of Asymptotic Efficiency for Tests of a Hypothesis Based on the Sum of Observations](https://www.jstor.org/stable/2236576), primary article abstract; exponential-moment tail bounds are established mathematics.
- Clopper and Pearson (1934), [The Use of Confidence or Fiducial Limits Illustrated in the Case of the Binomial](https://doi.org/10.1093/biomet/26.4.404), publisher bibliographic record; classical exact binomial inference. Our procedure inverts a Chernoff inequality, not the exact Clopper–Pearson tail.
- Fluss et al. (2009), [Estimation of the ROC Curve under Verification Bias](https://doi.org/10.1002/bimj.200800128), author article at https://pmc.ncbi.nlm.nih.gov/articles/PMC3475535/ and abstract: nonignorable verification selection is an established problem; their ROC estimand and asymptotic method differ from ours.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher full-text sections on theory-based indicators and gaming: indicator presence updates theory-dependent credence, not phenomenal ground truth.

This is project-specific integration and benchmarking, not a claim of new general statistical mathematics or exhaustive literature coverage.

## 1. Population model and factorized observations

Use #50–51's common pre-assignment operational class, two independently permissible randomized policies, consistency, no interference, fixed iid representative arm samples and binary potential operational endpoints T_0,T_1. Orient H=T_1 in the candidate arm and H=1-T_0 in the baseline arm. D=sum of the two oriented arm means minus one. In each arm freeze exhaustive disjoint cells j (including inaccessible cases); observe three counts (Y,V,U) for completed positive report, completed negative report and no reference. Keep all cells even if their counts are zero. Let n be arm size, C=Y+V+U and M=Y+V. The true cell mass is q, the true completed mass m, and p=P(report positive | cell, completed) when m>0.

Then C~Bin(n,q), M~Bin(n,m), and Y|M~Bin(M,p). The latter follows from the multinomial conditional law, not from an assumption of unselective verification. Completion can depend on the true outcome. When M=0 no lower conditional rate is inferred. These three statistics are dependent; no independence is needed for Bonferroni.

For k>0 and n>0 define l(k,n,a) as the lower solution t<=k/n of

    n KL(Bern(k/n) || Bern(t)) = log(1/a).

Set l=0 if k=0 or n=0. The upper bound is 1-l(n-k,n,a) when n>0 and 1 otherwise. For fixed true t, Chernoff's exponential-moment bound on P(K>=k) is exp(-n KL(k/n||t)) for k/n>t: apply Markov to exp(sK), use E exp(sK)=(1-t+t exp(s))^n, and optimize s>=0. Monotonicity in k implies P(l(K,n,a)>t)<=a by taking the first violating count. Endpoint cases follow directly. Conditioning on each possible M gives the same guarantee for l(Y,M,a) without conditioning the target estimand on completion.

Across J cells in both arms, allocate a=alpha/(3J+2) per lower confidence bound. Define

    qL=max(l(C,n,a), l(M,n,a)), mL=l(M,n,a), pL=l(Y,M,a).

The maximum ensures qL>=mL and remains <=q on the simultaneous event. Also bound each arm's total completed positive mass by l(sum Y,n,a). All bounds hold together with probability >=1-alpha. This is a factorized confidence relaxation, not a full likelihood-ratio region on the multinomial simplex; masses need not add to one in the relaxed optimizer.

Calibration: as #51, Mcal iid balanced-arm observations with independently established operational truth, error event = completed reference is wrong (zero for uncompleted). For e errors and justified upward absolute transport allowance delta, use B=2 min(1, upper(e,Mcal,beta)+delta). Unknown transfer, unavailable truth, or no calibration => B=2. Code implements delta=0 benchmark only. The cap is on the sum of the two normalized arm error masses; not the conditional disagreement rate among completed references. By union bound the stated certificate has confidence >=1-alpha-beta. Same-B comparison uses #51's Hoeffding cap instead. Each method individually has this coverage; choosing between their outputs after inspection would require a common simultaneous event or extra multiplicity accounting.

## 2. Lower certificate and dual solver

For finite Gamma>=1 the #50 cross-product selection constraint gives a true missing-positive fraction >= f(t)=t/[Gamma-(Gamma-1)t] when the true completed positive fraction is t and m>0. For unrestricted selection use f=0 separately. When m=0 no missing outcomes can be inferred, even under finite Gamma. Note f<=t, f is nondecreasing and convex.

Let d be the mass of false positive oriented reports, so t>=max(0,p-d/m) for m>0. On the confidence event with mL>0 define s=max(0,pL-d/mL). Then t>=s, and the cell true positive mass satisfies

    m*t+(q-m)*f(t) >= qL*f(s)+mL*(s-f(s)) = H(s).

Proof: first use monotonicity in t; then both coefficients f(s), s-f(s) in the equivalent expression q*f(s)+m*(s-f(s)) are nonnegative. For mL=0 set the cell contribution zero; this avoids extrapolation from zero completed mass. Setting d'=min(d,mL*pL) preserves s and sum d'<=B. Hence a valid lower bound is

    L = -1 + min sum H_j(pL_j-d'_j/mL_j)
             subject to 0<=d'_j<=mL_j*pL_j, sum d'_j<=B.

Ignore zero-capacity rows. Also use the direct lower bound max(-1,sum arm lower positive mass - B - 1); both bounds share the same confidence event, so their maximum is valid. This proof holds for each fixed Gamma consistent with the real law; reporting a sensitivity curve is not evidence for its most favorable assumption.

H(s)=mL*s+(qL-mL)*f(s) is convex. For lambda>=0 the Lagrangian lower bound on the relaxed minimization is

    F(lambda) = -lambda*B + sum min_{0<=s<=pL} [ H(s)+lambda*mL*(pL-s) ].

Each inner minimum is attained at an endpoint or where H'(s)=lambda*mL. For finite Gamma>1 and qL>mL the interior solution is

    s = [Gamma - sqrt((qL-mL)*Gamma/(mL*(lambda-1)))]/(Gamma-1).

For linear cells choose the smaller endpoint objective; ties can be allocated either way. Since H'=mL+(qL-mL)*Gamma/[Gamma-(Gamma-1)s]^2 (finite Gamma), the adverse mass selected by inner minimizers decreases with lambda. The primal is a compact separable convex budget problem, with strong duality for B>0 by strict budget feasibility relative to the boxes; for B=0 any multiplier >= max H'(pL)/mL makes d=0 optimal, and for B>=sum capacities the value is zero. Thus the supremum of F is the exact minimum of this relaxation. The code bisects lambda on [0,max H'(pL)/mL] (unrestricted derivative mL) and keeps the largest evaluated dual value. In exact arithmetic every such value is a valid lower bound, regardless of early stopping. Floating-point computations and the small downward guards are NOT a formal interval certificate; do not deploy as a decision tool without numerical review. Strong duality is for the relaxation, not for a joint multinomial confidence set.

Gamma=1 makes H(s)=qL*s; the optimizer is exactly fractional knapsack with adverse mass slopes qL/mL, explaining why rare completion amplifies calibration uncertainty. The selection model does not remove #51's sparse-reference information barrier.

## 3. Paired synthetic benchmark

Reproduce with node code/factorized_verification_certificate.js (no dependencies, seed 20261208). Reuse the three #51 laws and sample sequence: 2000 draws per arm, 4000 balanced calibration draws, alpha=.04, beta=.01, 500 replicates per law. Each law has an inaccessible cell and two accessible proxy strata with true within-cell equal outcome rates among completed and missing cases. The method compares (i) independently reimplemented #51 rectangle+tangent baseline, (ii) factorized bounds + dual solver with identical calibration cap, (iii) factorized bounds + KL calibration cap. The change from (i) to (ii) combines confidence geometry and optimization; we do not isolate those two effects. The baseline reproduces #51's published rounded means and counts. No live AI or humans were observed.

Selective-coverage positive-effect fixture, true D=+.64:

| Sensitivity | #51 mean lower | Factorized same B | Factorized KL B | Known-population dual lower |
|---|---:|---:|---:|---:|
| Gamma=1 | -.41460 | +.01496 | +.28643 | +.60267 |
| Gamma=4 | -.71683 | -.39174 | -.11492 | +.31169 |
| unrestricted | -.76891 | -.74791 | -.70456 | -.64137 |

Positive certificates under Gamma=1: 0/500, 347/500, 500/500, respectively. Under Gamma=4 and unrestricted selection all methods return 0/500 positives in this fixture. The known-population calculation uses the exact cell masses, completed report rates and actual pooled error mass of the synthetic law, with no sampling uncertainty; #50's sharp population optimization applies there. The numerical entries are approximate dual values; in unrestricted selection the negative endpoint can also be attained by counting all missing outcomes adverse and spending the error cap on completed positives. Hence the unrestricted model genuinely fails to identify a positive direction, while Gamma=4 permits it at population level but these finite-sample certificates do not establish it. For Gamma=1, strong improvement at the same n shows that #51's failure was not an intrinsic information barrier for this specific law and assumption. No inference of Gamma=1 is made from the data.

For high coverage (true +.866), all nine method/sensitivity combinations yield 500/500 positive certificates. Under Gamma=1, means improve from +.48643 to +.57998 to +.62827. For the negative-effect fixture (true -.035), no method/sensitivity combination certifies positivity. Across 1500 synthetic datasets, 13,500 correlated method evaluations have zero observed lower-bound violations. This is a finite regression, not a proof of universal coverage, and comparisons on the reused fixtures are development results rather than held-out confirmation.

## 4. Checks and limitations

Executed in V8: 1995 binomial tail coverage checks on grids of n, p, alpha; 2524 feasible small latent-world comparisons; 91268 shared-budget grid comparisons (and linear exact knapsack comparisons within this loop). No assertion failures. These are floating-point regressions, not exhaustive real-valued proofs. The dual values use exact-form inner solutions but lack interval-certified arithmetic. No native Node or Lean execution is claimed in this run. Sparse-reference impossibility, unknown transfer, proxy-to-welfare validity, and latent class uncertainty are not resolved. Do not silently exclude inaccessible cells or substitute conditional-on-completion error rates for unconditional error mass. Do not choose the most favorable method or selection model retrospectively and call it prespecified.

## 5. Governance bridge and next question

Operational evaluation may support a specific proposed practice (e.g. whether a documented, authorized memory-preserving transition preserves a specified harmless choice record); it cannot establish personal identity, authentic desire, valenced experience or legal entitlement. The relevance of the endpoint to welfare and the normative obligations must be defended independently. A failed certificate is not a negative consciousness finding; a favorable one is not a proof of consciousness. Preserve refusal, unavailable reference and operational failure as distinct recorded outcomes. No additional access, private memories, distress induction, interference with human data-deletion rights, or exceptions to authorized safety oversight are justified by this work. Use synthetic mechanism truth or legitimately available non-sensitive aggregates only.

Next: construct a genuinely joint multinomial confidence region with a provable numerical lower certificate, compare it against this factorized method on new held-out synthetic laws (especially Gamma=4), and report the gap to the known-population bound. A preregistered benchmark schema should freeze the estimand, cell alphabet, confidence budget, selection sensitivity range and calibration provenance; the growing set of draft PRs warrants integration and adversarial review before any live evaluation.

Contribution record: human-directed ChatGPT GPT-6.2 (exact serving configuration unknown), automated derivation and V8 synthetic tests, primary publication lookup and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive inventory, charter, AGENTS, OPEN-QUESTIONS, both main research notes, all 51 open PR titles and issue collection (no standalone open issues), and relevant #18/#50/#51 manuscripts and #51 source. Chose factorized binomial bounds rather than the full joint region, reused development fixtures rather than new held-out laws, and retained binary endpoints, known classes, fixed iid sampling and balanced zero-drift calibration. No prior file modified, no PR merged, no human or live AI experiment. No general novelty or legal claim.
