# Evidence-to-governance bridge II — Robust randomized policies without reconstructing the confusion tensor

2026-12-07 | Q4/Q5 | Mathematical note and executable synthetic regression. Standalone follow-up to [#41](https://github.com/dwtrott/ai-consciousness-rights/pull/41), [#40](https://github.com/dwtrott/ai-consciousness-rights/pull/40), and [#18](https://github.com/dwtrott/ai-consciousness-rights/pull/18).

## 1. Question and positioning

Can a finite menu of independently authorized policies be mixed to improve the worst-class probability of fulfilling an independently justified operational commitment, despite a fallible or missing reference? #41 computes sharp endpoints for each fixed deterministic policy; #40 gives a finite-channel minimax LP; #18 computes identification bounds for a fixed rule. Here we jointly optimize a mixture and its robust conditional performance over a continuous, shared label-corruption ambiguity set, without enumerating latent laws or estimating an entire confusion tensor.

Relevant primary publication pages and abstracts checked December 7:
- Ben-Tal and Nemirovski (1998), [Robust Convex Optimization](https://doi.org/10.1287/moor.23.4.769): robust counterparts are classical.
- Obradović (2024), [Measuring Diagnostic Test Performance Using Imperfect Reference Tests](https://filipobradovic.com/publication/imperfect_ref_2022/), DOI 10.1016/j.jeconom.2024.105842: sharp diagnostic performance bounds under fallible references.
- Guo, Yi and Wang (2024), [Learning from Noisy Labels via Conditional Distributionally Robust Optimization](https://proceedings.neurips.cc/paper_files/paper/2024/hash/96af549bb29d01b1713e88e5c3899ceb-Abstract-Conference.html): directly related optimization of worst-case risk and dual reformulation under label uncertainty, though their ambiguity model and learning objective differ.
- Butlin et al. (2026; online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-linked indicators inform evidence; they are not independently verified phenomenal labels.

No general mathematical novelty or priority claim. The bounded contribution is the specific compact conditional-performance robust counterpart, a verified implementation and the governance distinction between randomized protection and guaranteed protection. Literature review selective.

## 2. Population model

Let i index observable joint cells (deployment report y_i, validation-only reference r_i), with known masses m_i summing to one. W >= 2 candidate operational labels; r_i belongs to W or is missing. Let q_iw >= 0 be the unknown joint mass for cell i and true label w. Admissible laws Q satisfy

    sum_w q_iw = m_i,
    sum_iw c_iw q_iw <= e,
    c_iw = 1{r_i answered and r_i != w}.

The externally justified cap e is an unconditional answered-label error mass, not a conditional accuracy. Missing labels are unrestricted. No independence of label errors and reports is assumed. The reference is not an input to deployed policies. Assume m(R=w)>e for all required w, ensuring P(W=w)>0 uniformly. Withhold the uniform certificate if this sufficient check fails. Q is nonempty (assign answered references as labeled and missing rows arbitrarily).

Let K prespecified deterministic authorized policies have known success scores s_iwk in [0,1] (binary operational fulfillment in the examples), independent of r_i given y_i. They need not have equal costs; any cost, capacity, privacy and safety constraints must be resolved before defining the menu. A mixture p in the K-simplex draws a policy independently of the latent case, with the draw not affecting q or the reference process. Its conditional performance is

    F_w(p,q) = sum_i q_iw sum_k p_k s_iwk / sum_i q_iw.
    V = max_p min_{q in Q,w} F_w(p,q).

This is a worst-class expected success guarantee, not simultaneous success for every case or a measure of a subject's welfare. A policy-dependent ambiguity set or adversary observing the random draw before choosing q is a different problem.

## 3. Exact compact robust counterpart

Theorem. V is the optimum of the LP

    maximize t
    p >= 0, sum_k p_k = 1, 0 <= t <= 1
    lambda_w >= 0; u_iw free
    u_iw <= sum_k p_k s_iwk - t + lambda_w c_iw
    u_iw <= lambda_w 1{r_i=w}
    sum_i m_i u_iw - e lambda_w >= 0       for each w.

Proof: uniform positivity makes F_w >= t equivalent to sum_i q_iw (sum_k p_k s_iwk - t) >= 0. To require this for every q, minimize that expression over Q. Dualize the shared error cap with multiplier lambda_w >= 0 and row mass equalities with free u_iw. For the assignment to w, the dual cell upper bound is the first displayed inequality. For assignment to any j != w, it is lambda_w c_ij; their minimum is lambda_w 1{r_i=w}, since at least one other label exists. Thus the dual objective is sum_i m_i u_iw - e lambda_w. Strong LP duality applies because Q is nonempty and compact; the primal objective is bounded and the dual optimum attained. Consequently a nonnegative worst-case primal value is equivalent to existence of the displayed dual variables. Requiring this for every w is exactly the desired robust constraint. All variables enter linearly, including t; no bisection, fractional transformation or enumeration of Q is needed. Different w may use different worst-case laws; infimum over q and finite minimum over w commute. This does NOT treat the global error budget as simultaneously spent independently for each class in a single latent law.

The LP has K+1+W+IW variables, 2IW+W inequalities (apart from bounds) and one equality. Its dimensions are polynomial in the explicitly provided menu and cell table, not necessarily in the number of report features or in an implicitly exponential policy menu. The dense reference implementation is not a large-scale solver. Fixing p to a simplex vertex yields a deterministic certificate; with binary scores the population optimum for each target agrees with #41's endpoint model. This is exact for specified population masses and assumptions, not a finite-sample confidence statement.

## 4. Positive and negative results

Three-world fixture: all cases share the same deployment report, with two reference-labeled units per world and error budget 1/6. Each of three authorized policies fulfills the stipulated commitment in exactly two of the three worlds, missing a different world. Each deterministic worst-world value is 0; the equal mixture attains 2/3. No mixture exceeds 2/3 since its three class scores sum to 2. The labels may be uncertain but the class scores here do not vary within class. This illustrates complementary permissible decisions, not a reason to invent artificial interests.

A less symmetric synthetic fixture with both missingness and error: five equal cells, (r,y) = (0,0),(0,0),(1,1),(1,1),(?,0), e=1/5. Rows of scores by (y,w), each a vector over three policies:

    (0,0): (1,1,0)    (0,1): (1,0,1)
    (1,0): (1,0,1)    (1,1): (0,1,1)

Best deterministic robust value 1/2; equal mixture 2/3. Uniform mixing gives 2/3 in every cell/world and thus in every admissible law. For the upper bound, a no-error law assigning the missing unit to world 0 makes world 0 entirely report 0, hence t <= 1-p3 (using policy indices 1,2,3). Another admissible law assigns the missing unit and one reference-0 unit to world 1, producing two report-0 and two report-1 cases in world 1. Its class score is 1-(p1+p2)/2 = (1+p3)/2. The minimum of 1-p3 and (1+p3)/2 is at most 2/3. Policy 2 alone has worst-class score 1/2: world 1 can have at most two report-0 cases, and the ratio of report-0 to all world-1 cases is at most 1/2 under one answered error (either add one report-0 case or remove one report-1 case, not both); world 0 has at most one report-1 case and at least two report-0 cases when that error occurs. Policies 1 and 3 each have a zero score for a class in the no-error law. Thus both optima are exact, with the independent numerical oracle agreeing.

Certainty theorem: under this model mixing cannot turn policies with worst-case value below one into a probability-one guarantee. If F_w(p,q)=1 for every w,q, then all positively weighted policies must have F_w(e_k,q)=1 for every w,q, since the scores lie in [0,1] and a convex average equals one only when all positive-weight components equal one. Conversely a certain deterministic policy is itself a mixture. Thus V=1 iff a deterministic menu member has robust value one. This is a direct consequence of bounded scores, not a novelty claim. Randomization must never dilute a hard safety or consent constraint.

Order-of-play limitation: if nature may choose a new adverse law and target class after seeing the selected policy, the expected worst-case value is sum_k p_k min_{q,w} F_w(e_k,q), bounded by the best deterministic value. The same numerical mixture therefore has no guaranteed advantage against a draw-adaptive adversary. This is a modeling distinction, not an instruction to hide an institutional policy or deny transparency.

## 5. Reproduction

Run python code/robust_randomized_policy.py (NumPy 2.3.5, SciPy 1.17.0/HiGHS). The code implements the compact dual LP and separately enumerates all true-label assignments for small equal-mass frames with integer error budgets. The latter generates constraints from actual class-conditional score vectors, not from the derived dual.

Why enumeration is exact for these continuous-probability fixtures: scale each row mass to one. Before imposing the integer error cap the polytope is a product of unit simplices. Each edge changes a single row's assignment, so the integer 0/1 error sum changes by at most one along an edge. Cutting this polytope by an integer budget cannot introduce a new vertex strictly inside an edge: an integer threshold cannot be strictly between consecutive integer endpoint costs. All vertices of the cut polytope are therefore integral. The threshold inequalities are linear in q, so checking these integral vertices suffices. This argument does not extend unchanged to unequal mass or fractional budgets; the main LP does.

Seed 20261207; 240 generated small games across two/three labels, zero/one missing row and zero/one allowed answered error; 2,220 admissible latent assignments enumerated across games (including repeats across different score fixtures), 240 optimal-value comparisons, 720 fixed-policy LP evaluations, 81 strict randomized gains, all assertions passed at absolute tolerance 1e-8. Also tested the three-world analytic fixture and positivity guard. The second fixture above was observed in the seeded tests. Code blob 043029775427c26f9bdf26d3d0899fc2cac53197 matches the locally executed source. Counts describe synthetic configurations, not prevalence of beneficial lotteries in actual institutions. Solver outputs are numerical, not exact rational dual or Lean certificates.

## 6. Ethical interpretation and next step

An independently justified operational class might describe a documented eligibility requirement or a stipulated succession scenario; it is not a class of verified conscious subjects. A valid operational label, independently supported reference cap, authorized policy menu, and payoff map are prerequisites. Moral standing, the justification of a commitment, and legal entitlement remain separate normative or legal questions. A high worst-class probability does not establish adequate treatment of any particular individual. Repeated lotteries may impose persistent shortfalls; #35's temporal fairness analysis is relevant but not automatic.

Proposed protocol: freeze a safe menu and aggregate audit cells; retain abstention reasons separately; justify target-domain error cap independently; compare deterministic and randomized guarantees; disclose risk, order of play, costs and the value of certainty; reject unsafe policies before optimization; allow review and revision. Do not require invasive assessment, private record retention, persistence, or relaxation of authorized emergency controls. No live AI or human participants used. Do not interpret self-reports as true phenomenal labels.

Next bounded question: extend this compact counterpart to a simultaneous confidence region over observable cell masses and a separately calibrated error cap, while preserving a uniform positivity check and avoiding post-selection overconfidence. In parallel, consolidate the existing evidence and governance drafts before adding further standalone models.

Contribution disclosure: human-directed ChatGPT (GPT-6.2; exact serving configuration unknown), automated mathematical drafting, public primary-source review, Python/SciPy sandbox execution and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, recursive file inventory (tree by branch ref; direct tree-SHA request returned 404), charter, AGENTS, open questions, both main research notes, issue search (no standalone open issues) and all 41 open PR titles; read selected #18/#28/#40/#41 metadata and #18/#41 manuscripts. No existing files or branches changed or merged.
