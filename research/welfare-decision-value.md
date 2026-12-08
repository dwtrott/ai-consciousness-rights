# Welfare VI — Decision value of overlap measurements

2026-12-06 | Draft, Q3/Q5. Human-directed GPT-6.2 (OpenAI; exact serving configuration unknown), generated mathematical argument and JavaScript regression, GitHub connector and public literature search. Based on main fd32dc538974e71d316056e54544717f510cdfea; main file inventory, charter, AGENTS, ACR-001, open issues and 11 open PR summaries inspected; full PR #11 note read. Independent continuation of #11, not requiring a merge. No live AI or human subjects.

## 1. Scope and literature

We distinguish identification width from the guaranteed decision value of evidence. The earlier union-benefit framework (#7–11) supplies hypothetical benefit probabilities. Here two feasible policies are compared on a declared common payoff scale; no probability of sentience, actual welfare, or legal entitlement is estimated. Human safety, privacy, consent, and lawful oversight constrain the feasible alternatives first.

Minimax-regret query selection is established, not a new idea: Wang and Boutilier (2003), [Incremental Utility Elicitation with the Minimax Regret Decision Criterion](https://ijcai.org/proceedings/2003/46), studies continuous elicitation queries and guaranteed improvement; Adam and Destercke (2021), [Possibilistic preference elicitation by minimax regret](https://proceedings.mlr.press/v161/adam21a.html), studies robust preference elicitation; Vayanos, Georghiou and Yu (online 2025, issue 2026), [Robust Optimization with Decision-Dependent Information Discovery](https://doi.org/10.1287/mnsc.2021.00160), develops adaptive robust decisions with costly observation. Primary proceedings/publisher abstracts checked 2026-12-06. The bounded project contribution is an explicit two-world LP for our overlap model and exact examples separating uncertainty reduction from guaranteed regret reduction, not a priority claim.

## 2. Decision model and a two-world LP

Let K be a nonempty compact polytope of possible joint outcome probability vectors x. Let D(x) be the affine expected incremental value of policy 1 versus policy 0. The welfare aggregation, costs, proxy validity and moral relevance are fixed within this model. There is no prior on x. Choose a deterministic policy; randomized mixtures and other decision rules are outside scope. Regret is measured relative to the better of the two policies in the same world.

For any nonempty compact subset F of K let L=min_F D, U=max_F D. Its minimax regret is R(F)=max(0,min(-L,U)): choosing 1 has worst regret max(0,-L), choosing 0 has worst regret max(0,U). Define R0=R(K).

Suppose a pre-decision observation y=Mx is available, where M is a specified linear measurement (e.g., an overlap probability). With bounded componentwise measurement error e>=0, let F_y={x in K: |Mx-y|<=e}. Observation outcomes are all y with nonempty F_y. This is adversarial deterministic error, not a statistical confidence interval; y is not additionally constrained. After observation the decision can depend on y. Define R_M=sup_y R(F_y) and V_M=R0-R_M. No observation cost is included yet. Because F_y is a subset of K, 0<=V_M<=R0. Refining an observation cannot increase R_M if old observations are recoverable from the new observation. The result assumes no effect of measurement itself on the world or available actions.

**Proposition (two-world LP).** R_M=max(0,t*) where t* is the optimum of

    maximize t
    x+,x- in K
    -2e <= Mx+ - Mx- <= 2e
    t <= D(x+)
    t <= -D(x-).

The variable t is unrestricted in sign. For exact observations use e=0. No measurement corresponds to an empty M. For rational input this is a polynomial-size LP in the size of the explicit description of K and M; if K is a full atom representation its size can already be exponential in the number of binary events. This is not a claim of a compact forest algorithm.

Proof: for fixed y with a nonempty fiber, compactness gives maximizers x+ of D and x- of -D; then max t on that fiber is min(U,-L). Conversely any two worlds satisfying the measurement-difference constraints admit a common y (coordinatewise intersection of their closed error intervals, including exact equality). Their objective is at most min(U,-L) for that fiber. Maximizing over the pair gives the supremum over fibers; the projected pair set is compact and nonempty (same-world pairs are feasible), so the optimum is attained. Taking positive part gives the claimed result, including cases where one policy dominates globally. A positive optimal t is an explicit ambiguity certificate: one and the same possible observation cannot distinguish two worlds requiring opposite decisions, with regret at least t whichever deterministic policy is selected. For any observed y, solve the two extrema and select the lower worst-regret policy; the global bound is sharp for unrestricted deterministic policies. If the experiment costs a fixed c in the same unit, measured against the same cost-free clairvoyant comparator, add c to R_M; it strictly improves this criterion iff c<V_M. Do not monetize safety or consent constraints using this formula.

## 3. Exact three-protection example

Three binary benefit events A,B,C have fair marginal probabilities 1/2, no measured overlaps, and unrestricted dependence. Compare equal-cost portfolios AB and AC, except an optional additional cost delta for AB (0<=delta<=1/2). Let x=q_AB, z=q_AC, w=q_BC; policy 1 is AB, policy 0 is AC. Under the single-benefit union rule,

    D = (1-x) - (1-z) - delta = z-x-delta.

The pair (x,z) ranges over the entire square [0,1/2]^2. To prove attainability, condition on A=1 and assign B and C probabilities 2x and 2z; condition on A=0 and assign probabilities 1-2x and 1-2z. Choose conditional independence for this witness only. Thus the unobserved D interval is [-1/2-delta, 1/2-delta], R0=1/2-delta.

**Measure AB exactly.** The fiber x has D in [-x-delta,1/2-x-delta], of width 1/2 for every x, compared with premeasurement width 1. Worst residual regret is min(1/2-delta,1/4), attained at x=max(0,1/4-delta). More generally if the observation of x has bounded error e, the two-world LP gives

    R_AB(e)=min(1/2-delta,1/4+e).

Proof: D+<=1/2-x+-delta and -D-<=x-+delta, so their sum <=1/2+2e; also D+<=1/2-delta. For r=min(1/2-delta,1/4+e), take x+=1/2-delta-r, x-=max(0,r-delta), z+=1/2 and z-=0. All are in the square. If r>=delta, the signed difference x--x+=2r-1/2; if negative its magnitude might exceed 2e when r is small. Instead choose x- = max(x+,r-delta), which is in [0,1/2] and yields difference max(0,2r-1/2) <=2e (also when r<delta). These choices attain at least r. The positive-part convention is immaterial here. This proves the expression.

**Measure BC exactly.** In a fiber w, both B=0,C=1 and B=1,C=0 have probability 1/2-w. Therefore z-x=E[A(C-B)] lies between -(1/2-w) and 1/2-w. Both endpoints are achievable by assigning A=1 on one discordant cell, A=0 on the other, and allocating remaining A=1 mass w among the concordant cells. Hence the fiber D range is [-1/2+w-delta,1/2-w-delta]. The w=0 fiber retains the original range, so R_BC(e)=R0 for every e>=0, even though w is completely identified at e=0 and most exact fibers have smaller D width. For e>0 choose a report compatible with w=0.

**Measure AB and AC exactly.** D is known; residual regret is zero. These two edges form a tree. Both AB and BC individually also preserve the initial forest. All three overlaps have identical initial individual identification width 1/2. Yet they are not equally useful to the specified decision.

| Additional cost delta | Observation | Worst residual regret | Guaranteed reduction |
|---|---|---:|---:|
| 0 | none | 1/2 | 0 |
| 0 | exact AB | 1/4 | 1/4 |
| 0 | exact BC | 1/2 | 0 |
| 0 | exact AB and AC | 0 | 1/2 |
| 1/4 | none | 1/4 | 0 |
| 1/4 | exact AB | 1/4 | 0 |
| 1/4 | exact AB and AC | 0 | 1/4 |

**Negative result:** at delta=1/4, AB measurement halves the D identification width in *every* exact observation fiber while leaving worst-case regret unchanged. AC measurement also has zero value individually in this offset case: at z=1/2 its fiber D=[-1/4,1/4]. Yet both together have strictly positive value 1/4. This is complementarity (non-submodular measurement value on these two observations). For delta=0 a measurement of AB with error e>=1/4 has no guaranteed decision value despite potentially informative observations.

## 4. Reproduction

Run node code/welfare_decision_value.js (no dependencies). Enumerates all eight-atom histograms with denominators 4, 8, 12, retains exactly fair marginals, independently computes fiber extrema, and verifies regret formulas for exact AB/BC, all integer-grid bounded errors from 0 to n/2, both offsets, and joint exact AB/AC. All comparisons use integer counts. Executed before upload in a JavaScript runtime: 57,153 histograms visited, 245 admissible histogram visits and 292 assertions/groups reported (some grouped checks contain multiple assertions), zero failures. The finite grid tests are regressions, not proof over real probability laws; the analytical arguments above supply that proof. The code does not implement a general LP or test the full proposition on arbitrary polytopes. The AC-only offset counterexample is proved analytically, not separately tested in code.

## 5. Governance proposal and limits

Before seeking additional evidence, specify the actual reversible decision, authorized observation methods, plausible outcome proxy, target population, statistical error and model misspecification, cost and privacy burden, all hard constraints, and how results could change the decision. Report both the expected reduction of identification uncertainty (if a justified distribution of observations exists) and guaranteed regret reduction (no such distribution required here). Do not treat the latter as a universal criterion: science can be valuable even when immediate policy regret is unchanged. Do not estimate these hypothetical cross-policy probabilities from self-reports or separate experimental arms without a justified coupling; a cross-world overlap may be fundamentally unidentifiable. No real measurement is requested by this note, nor are potential welfare harms deliberately induced. Rights and legal proposals require independent normative and institutional deliberation.

Next question: can a finite-sample, ethically obtainable proxy observation yield a valid simultaneous uncertainty set for these overlaps (or establish that it cannot), and how does confidence-set failure or misspecification alter the two-world regret certificate? Explore non-invasive synthetic replay with shared observable outcomes and explicit limits on cross-world identification.
