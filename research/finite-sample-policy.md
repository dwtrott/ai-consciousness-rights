# Evidence-to-governance bridge III — Finite-sample robust policy certificates with fallible references

2026-12-07 | Q4/Q5 | Mathematical note and reproducible synthetic tests. Standalone continuation of [#42](https://github.com/dwtrott/ai-consciousness-rights/pull/42), [#41](https://github.com/dwtrott/ai-consciousness-rights/pull/41), and [#18](https://github.com/dwtrott/ai-consciousness-rights/pull/18).

## 1. Question and prior art

Can an institution choose a mixture of independently permissible policies from finite validation data, with a simultaneous out-of-sample lower guarantee across operational classes, without estimating the entire latent confusion tensor? #42 assumes known cell masses and a justified error budget; #18 gives finite-sample bounds for frozen classification rules, not joint policy optimization. Here we add joint uncertainty in cell masses and reference errors, preserve class-conditional interpretation, and compress the transport dual to linear size in the explicitly specified cell alphabet.

Primary publication pages or author abstracts checked December 7:
- Hoeffding (1963), [Probability inequalities for sums of bounded random variables](https://doi.org/10.1080/01621459.1963.10500830), supplies the concentration inequality.
- Mohajerin Esfahani and Kuhn (2018; online 2017), [Data-driven distributionally robust optimization using the Wasserstein metric](https://doi.org/10.1007/s10107-017-1172-1), establishes a directly relevant general framework for finite-sample distributionally robust decisions and tractable reformulations.
- Obradovic (2024), [Measuring diagnostic test performance using imperfect reference tests](https://filipobradovic.com/publication/imperfect_ref_2022/), DOI 10.1016/j.jeconom.2024.105842, establishes partial identification and inference under imperfect references.
- Butlin et al. (2026; online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), proposes theory-derived indicators that inform credences, not verified phenomenal labels.

No priority or general mathematical novelty claim. The bounded contribution is the specific joint TV/error ambiguity model, exact class-positivity test, compressed conditional-policy LP, selection-valid confidence argument and reproducible tests, applied to commitments under uncertainty. Literature review selective.

## 2. Population and sampling assumptions

Freeze an exhaustive finite alphabet of observable cells i=1,...,I, encoding report y_i and validation-only reference r_i (one of W>=2 operational labels or missing). Include zero-count possible cells; exclude structural impossibilities only with independent justification. Freeze K independently authorized policies and their known scores s_iwk in [0,1], independent of r_i conditional on y_i. Scores represent stipulated operational fulfillment, not consciousness or moral worth. The policy draws independently of the latent case and uncertainty process; nature does not observe the realized draw and adapt the law. Scores and feasible menu are assumed known, not estimated.

Let q_iw be a candidate joint law of observable cell and true operational label, m_i=sum_w q_iw, and c_iw=1{r_i answered and r_i != w}. A target sample of N iid units provides empirical frequencies mhat. A separate calibration design with independently verified operational labels yields B iid units and E answered-reference errors (missing references count as zero in this *unconditional* error event). It need not be independent of the target sample for the union bound, but each sample must satisfy its own iid assumptions. Suppose a justified allowance delta bounds target error mass minus calibration error mass. Unknown transfer requires the vacuous cap 1, not delta=0. This is not a calibration design for unobservable phenomenal experience.

With confidence errors alpha and beta in (0,1), define

    rho = min(1, sqrt((I log 2 + log(1/alpha))/(2N)))
    e = min(1, E/B + sqrt(log(1/beta)/(2B)) + delta)

and e=1 when B=0. The ambiguity set Q comprises nonnegative q summing to one, TV(m,mhat)<=rho, and sum_iw c_iw q_iw<=e. Here TV is half the L1 distance. Arbitrary dependence of errors and abstentions on outcomes is allowed.

Proof of confidence containment: TV(m,mhat)=max_{A subset of cells}(m(A)-mhat(A)). Apply one-sided Hoeffding to each of the 2^I fixed subsets and union-bound to obtain the rho event with probability >=1-alpha (the cap at 1 is automatic). One-sided Hoeffding on the binary unconditional calibration-error event, plus the transfer allowance, gives the e event with probability >=1-beta. Union bound yields true q in Q with probability >=1-alpha-beta under the stated premises. The construction is conservative; not claimed statistically sharp. The radius scales as sqrt(I/N); an implicitly exponential alphabet is not made cheap by this theorem. Clustered samples, optional stopping, drift outside delta, unreliable calibration truth and adaptive feature/score/menu design are not covered.

## 3. Exact positivity gate and a negative result

For every required w, assuming the fixed alphabet has at least one cell not labeled w, the exact minimum class mass is

    min_Q P(W=w) = max(0, mhat(R=w)-rho-e).

Lower bound: TV can reduce the reference-w bucket by at most rho; each remaining reference-w unit assigned another true label costs one error unit. Missing or other-reference rows need not be assigned w. Attainment: move min(rho,mhat(R=w)) mass out of the reference-w bucket to an allowed non-w-reference cell, then relabel min(e, remaining reference-w mass) to another true label; assign other answered rows their reference labels and missing rows any non-w label. This respects both budgets. If every alphabet cell is labeled w, the formula is instead max(0,1-e); the all-class implementation with W>=2 will withhold regardless because another class cannot be uniformly positive.

Thus uniform all-class conditional guarantees must be withheld under this model when a required reference mass is <=rho+e: an admissible law has that true class absent, so its conditional score is undefined. This is not a verdict of absent consciousness, a zero success guarantee, or a reason to exclude the class from ethical consideration. The code applies an additional numerical margin 1e-9. The set Q is always nonempty for the stated uncertainty structure (match empirical answered labels, assign missing labels arbitrarily).

## 4. Compact exact robust counterpart

Write S_jw(p)=sum_k p_k s_jwk for a simplex mixture p. When the positivity gate passes, maximize t subject to F_w(p,q)=sum_j q_jw S_jw(p)/sum_j q_jw >= t for all q in Q and all w. Thresholding makes each requirement linear in q.

TV equals the minimum off-diagonal transport mass between empirical and candidate cell marginals: keep min(mhat_i,m_i) on each diagonal and match remaining surplus to deficit. Any transport must move at least TV. Therefore lift Q to nonnegative z_ijh, with sum_jh z_ijh=mhat_i, sum_ijh 1{i!=j} z_ijh<=rho, and sum_ijh c_jh z_ijh<=e; q_jh=sum_i z_ijh. The transport representation is exact, including cells with zero observed counts.

For a target w, minimize sum_ij z_ijw (S_jw(p)-t) over this transport polytope. Its dual maximizes sum_i mhat_i u_iw-e lambda_w-rho gamma_w, with nonnegative multipliers lambda_w,gamma_w and free u_iw subject to

    u_iw <= 1{h=w}(S_jw(p)-t) + lambda_w c_jh + gamma_w 1{i!=j}  for all i,j,h.

This primal is feasible and compact, so strong LP duality applies with attained optimum. Requiring nonnegative dual objective for each w is equivalent to the original robust conditional constraint. Different target classes can have different adversarial laws; this does not spend the global error budget independently within one law.

Compression: for each j, minimum over h of the first two terms equals
    H_jw = min(S_jw(p)-t + lambda_w c_jw, lambda_w 1{r_j=w}),
since W>=2. Because gamma_w>=0,
    min_j (H_jw + gamma_w 1{i!=j}) = min(H_iw, gamma_w+min_j H_jw).
Indeed the j=i term on the right is never smaller than H_iw; the other j terms are identical. Thus the exact joint LP is maximize t, p>=0, sum p=1, 0<=t<=1, lambda_w,gamma_w>=0, and free h_jw,v_w,u_jw satisfying

    h_jw <= S_jw(p)-t + lambda_w c_jw
    h_jw <= lambda_w 1{r_j=w}
    v_w <= h_jw
    u_jw <= h_jw
    u_jw <= v_w+gamma_w
    sum_j mhat_j u_jw >= e lambda_w + rho gamma_w

for all j,w (last line for each w). Necessity: take h=H and v=min H; sufficiency follows by substituting the upper bounds into the full dual. It uses K+1+W(3+2I) variables and W(5I+1) inequalities plus bounds and the simplex equality. The uncompressed dual has I^2 W^2 cell/label inequalities. This is linear in the explicit cell table per class for the compressed constraint count; the implementation uses dense matrices and no solver complexity claim is made beyond the formulation size. With rho=0 it recovers #42's population problem. Fixing p recovers a certificate for that mixture.

## 5. Selection-valid guarantee and scope

On the single confidence-containment event, every p in the frozen simplex and every t certified by the LP satisfies F_w(p,q_true)>=t for all required w, provided the gate passes. In particular this holds for the data-selected optimizer, without an additional union bound over policies or a separate policy-selection sample. This is simultaneous coverage of the common ambiguity region, not a statement that the chosen policy has a 95% probability of fulfilling any given commitment. If the gate fails, report no uniform conditional certificate. Numerical outputs are solver estimates, not formally verified lower bounds; tolerance and independent checks are reported below.

An operational score of one is not automatically a right. Conversely, a hard human safety, privacy, consent or access constraint cannot be converted into a permitted failure probability by mixing policies. All component policies must satisfy these constraints before optimization. Scores, eligible beneficiaries and normative grounds require independent justification, including unresolved identity and moral uncertainty; this method does not resolve any of them. Use harmless synthetic fixtures or authorized privacy-safe aggregate operational validation, not invasive experiments, unauthorized retention or distress induction. No legal entitlement or consciousness finding is asserted.

## 6. Synthetic results and reproduction

Two equally frequent reference/report cells (labels 0 and 1), with two authorized policies following or flipping the report. With positivity, the worst conditional error of the follow policy is e/(.5-rho+e): for a target class reference mass a>=.5-rho, errors remove x correctly assigned reference-target units or add y incorrect target units with x+y<=e. The wrong fraction y/(a-x+y) is maximized at x=0,y=e (since a>e); the other bucket has enough mass at a=.5-rho. Both classes have symmetric worst-case bounds. The flip policy reverses the scores. If follow weight is >=1/2, worst performance is at maximum error; otherwise a no-error world is worst. The optimum is max(1/2,1-e/(.5-rho+e)). At rho+e=.5 withhold rather than reporting that algebraic extension.

| rho | e | optimal guarantee |
|---:|---:|---:|
| 0 | .1 | .833333 |
| .1 | .1 | .8 |
| .2 | .1 | .75 |
| .25 | .2 | .555556 |
| .4 | .1 | withheld |

For equal proportional target counts, N=B, zero calibration errors, alpha=beta=.025, delta=0, the lower certificates at N=100,1000,10000,100000 are .714991, .912811, .972710, .991398. Plug-in error zero and exact empirical masses would instead misleadingly yield 1 in all four cases if treated as known population facts. These are fixed hypothetical counts, not empirical findings. Structural calibration-transfer uncertainty can prevent convergence to 1 even with unlimited data.

Run python code/finite_sample_policy.py using NumPy 2.3.5 and SciPy 1.17.0 (HiGHS). Seed 20261207. Executed 120 games with unequal cell masses, two/three labels, missingness and nonzero continuous budgets; compared compact to uncompressed transport dual optimum, and verified 300 target-class primal adversarial threshold constraints for the optimized mixtures. Also compared 360 fixed-policy optima; mixing strictly improved 57 of 120 games. Four analytic positive fixtures and one withheld gate tested. All assertions passed at absolute tolerance 1e-8. In 10,000 synthetic replications of one four-cell population and independent calibration sample (N=B=200, true unconditional error .08), both confidence components contained truth 9,988 times (99.88%; nominal lower bound 95%). This checks region containment for one generator, not universal performance or empirical consciousness calibration. The code's committed Git blob d1db0f37c933495ff9577fec478d0e44e7ebfc50 matches the executed file. No proof assistant verification or live AI/human experiments.

Next bounded question: Can finite-sample guarantees be retained with an uncertain *score map* (e.g., held-out outcome verification and architecture-dependent payoff uncertainty), especially when the available ethical actions share evidence and the resulting uncertainty couples multiple classes? A separate high-priority integration task is to consolidate the 42 predecessor drafts, with explicit assumptions and counterexamples, before additional broad expansions.

Contribution disclosure: human-directed ChatGPT (GPT-6.2, exact serving configuration unknown), mathematical drafting, Python/NumPy/SciPy execution, public primary-source literature search and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive file inventory, README, AGENTS, open questions, both main research notes, perspectives guidance, issue collection (no standalone issues) and all 42 open PR titles. Read #42, #41 and #18 manuscripts. Added new files only; no other work merged or modified.
