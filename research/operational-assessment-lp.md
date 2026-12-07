# Evidence calibration V — Operational assessment with abstention, provenance ambiguity and sampling uncertainty

2026-12-06 | Q4/Q5 | Research draft. Human-directed GPT-6.2 (OpenAI; serving configuration unknown), automated mathematical reasoning, Python/NumPy/SciPy execution in sandbox, primary publication search, GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive inventory, charter, contribution instructions, open questions, both main research notes, all 17 open PR summaries and full #16/#17 notes. Open issue collection contained PRs only. Independent continuation of #17. No earlier files modified, no live AI, human participants, private data or subjective labels.

## 1. Question and literature

Can a panel retain abstentions, uncertainty about evidence-root reliability, and sampling error while certifying an operational claim? Earlier drafts specified a response-pattern LP but had not implemented the general model. We implement it with an exact fractional-risk reformulation and separate provenance alternatives.

Primary publication pages and available abstracts checked 2026-12-06:
- Charnes and Cooper (1962), [Programming with linear fractional functionals](https://doi.org/10.1002/nav.3800090303). Classical transformation used below; no novelty claim for fractional programming.
- Hoeffding (1963), [Probability Inequalities for Sums of Bounded Random Variables](https://doi.org/10.1080/01621459.1963.10500830). Concentration inequalities underpin the confidence region.
- El-Yaniv and Wiener (2010), [On the Foundations of Noise-free Selective Classification](https://jmlr.org/papers/v11/el-yaniv10a.html). Established risk–coverage tradeoffs; their noise-free setting differs from ours.
- Obradović (2024), [Measuring Diagnostic Test Performance Using Imperfect Reference Tests: A Partial Identification Approach](https://filipobradovic.com/publication/imperfect_ref_2022/). The author's abstract describes sharp diagnostic performance and prevalence bounds under imperfect references, and statistical inference.

Not an exhaustive full-text or priority review. Project-specific contribution: an implemented joint assessment model with ternary reports, partial/fallible references, simultaneous confidence bands, and exact synthetic counterexamples to provenance averaging and extrapolation of selective accuracy. General mathematical novelty unestablished.

## 2. Sharp probability-law model

Let H in {0,1} denote a specified independently auditable operational property (e.g., causal register use in a scripted mechanism), NOT phenomenal consciousness. Observe a fixed exhaustive alphabet S of joint reports y, each coordinate in {0,1,-}, where '-' means no classification. A reference verified only on some units is an extra coordinate with '-' elsewhere. Preserve reasons for missingness, refusal and abstention in raw records; this bounded implementation groups them for the classification estimand.

Use nonnegative masses p[y,h]=P(Y=y,H=h), summing to one:

    l_y <= sum_h p[y,h] <= u_y
    sum_{y,h} 1{y_j != '-', y_j != h} p[y,h]
      <= e_j sum_{y,h} 1{y_j != '-'} p[y,h].

Here e_j is an externally justified TARGET error ceiling conditional on answering. A correct partial reference has cap zero; a fallible one has its own justified cap. If no units are answered, the constraint is vacuous and conditional accuracy undefined, not perfect. Arbitrary dependence and truth-dependent abstention are permitted. Correct partial verification need not be random when its exact joint pattern masses are known, but it does not extrapolate automatically. Never infer error ceilings from agreement.

**Sharpness:** Every admissible law satisfies the constraints and every feasible vector defines a law on these atoms. LP extrema of prevalence, coverage, and false accepted mass are therefore sharp. This is a continuous probability model rather than integer completion of a finite frame (#16). Infeasibility indicates inconsistent premises, not H absent.

For a frozen rule d(y) in {0,1,-}, let C=c.p denote coverage and W=w.p false accepted mass, with c,w event indicator vectors. Selective risk is W/C. Separate extrema of W and C need not co-occur. When min C>0 use the classical Charnes–Cooper transform:

    z=p/C, t=1/C
    A z <= b t, sum(z)=t, c.z=1, z>=0, t>=0
    minimize/maximize w.z.

Here A p<=b represents the original inequalities. Since sum(z)=t and c.z=1, t>=1; the inverse is p=z/t. The map is bijective, proving sharpness. If an admissible law has C=0, uniform conditional risk is undefined; report coverage and false mass and withhold the uniform risk interval. The implementation also withholds it at numerical min C<=1e-9; it does not optimize over positive-coverage-only worlds.

There are 2|S| atoms; |S| can be 3^r for r reports. Include zero-count patterns unless verified structure rules them out or exact population masses are known. Dense LP implementation is not a polynomial-in-r algorithm.

## 3. Provenance alternatives form a union

For several defensible incompatible provenance assumptions, solve each model separately. Scenarios can specify different caps or exact duplicate-output restrictions (impossible patterns assigned mass zero). The code does not infer causal roots or general dependency graphs. The robust extrema over the feasible scenario union are the minimum lower and maximum upper endpoints. Intermediate values need not be attainable: retain scenario-specific intervals. Exclude alternatives only with independent evidence or inconsistency with declared premises.

**Negative example:** two sources always disagree, patterns 01 and 10 each mass 1/2. Adopt source 1. If only source 1 has a justified 10% cap, risk is exactly [0,.1]; if only source 2 has that cap, risk is [.9,1], since the sources always disagree. Both models fit the same observations. The actual identified set is their disconnected union, with robust upper endpoint 1. Neither averaging to .5 nor imposing both 10% caps is justified (the latter is infeasible). A rule could instead abstain, changing coverage. This is a synthetic calibration ambiguity, not a claim about any actual reviewer.

## 4. Simultaneous finite-sample confidence region

For N iid target units, fixed exhaustive alphabet of m patterns and observed frequencies qhat_y, two-sided Hoeffding plus union bound gives

    radius=sqrt(log(2m/alpha_q)/(2N))
    l_y=max(0,qhat_y-radius), u_y=min(1,qhat_y+radius).

True pattern masses satisfy all bands with probability >=1-alpha_q; no independence across report coordinates is needed. Clustered sampling or informative selection is not covered.

For r fixed sources, iid calibration units with accurate operational references give a_j errors among n_j answered cases. Conditional on the answered indicators, the answered errors are iid Bernoulli with the calibration conditional error rate, by iid sampling. One-sided Hoeffding and Bonferroni yield

    e_j=min(1,a_j/n_j+sqrt(log(r/alpha_e)/(2n_j))+delta_j),

with e_j=1 for n_j=0. delta_j>=0 is a justified allowance for target minus calibration conditional error; without one use cap 1, not zero. No independence between sources or between the two confidence events is required for the union bound. The calibration formula requires correct calibration references even though target references can be fallible.

With probability >=1-alpha_q-alpha_e the true law is in the region conditional on the sampling and structural premises. Projected bounds simultaneously enclose true prevalence, coverage and (when uniformly defined) risk. The same region supports simultaneous bounds on a prespecified finite menu of rules. Adaptive choice of the alphabet, caps, provenance premises or target population is not covered. This is a conservative outer confidence region, not a statistically sharp confidence procedure. Exact population identification intervals and sampling confidence envelopes are different objects.

## 5. Executed synthetic examples

Duplicate-root fixture (#17): q(000)=q(111)=.41, q(001)=q(110)=.09, all three caps .10. Full-pattern LP gives coverage .82 and risk [0,1/82], versus count-only upper bound 4/82. The solver automatically accounts for exact duplicated outputs via pattern support. No independence assumption is needed.

A perfect selective reviewer produces 0 on 40%, 1 on 10%, abstains on 50%. Risk among answers is zero yet prevalence is [.10,.60]. A correct partial reference that verifies 20% of the whole population as H=1 within the abstention stratum yields [.30,.60], not point identification. This demonstrates why accuracy cannot be extrapolated to abstaining cases.

Deterministic synthetic counts at frequencies .4,.1,.5 with zero calibration errors in n answered reference units, alpha_q=alpha_e=.025 and delta=0:

| Target N / calibration answers n | Prevalence envelope | Coverage envelope | Upper selective risk |
|---:|---:|---:|---:|
| 100 / 100 | [0,.833444] | [.334461,.665539] | .135810 |
| 1000 / 1000 | [.026178,.673822] | [.447652,.552348] | .042947 |
| 10000 / 10000 | [.076656,.623344] | [.483446,.516554] | .013581 |

These are illustrative counts, not actual reviewer data. Even in the infinite-data limit the interval [.10,.60] persists unless truth on abstaining cases is constrained. At N=n=100, maximum false mass .090387 divided by minimum coverage .334461 gives about .27025, versus sharp ratio .135810. Joint optimization preserves numerator–denominator dependence.

Seeded simulation: 10,000 independent replications, target N=200, q=(.4,.1,.5), separate independent calibration sample of 200 units with answer probability .5 and conditional error .05. The simultaneous mass-and-cap region contained the true generator values in 9,984/10,000 replications (99.84%); nominal conservative guarantee is 95%. A single synthetic distribution, not evidence of uniform performance or a direct simulation of every LP projection. Analytic union bound supplies the guarantee.

## 6. Reproduction and governance

Run python code/assessment_lp.py (tested NumPy 2.3.5, SciPy 1.17.0/HiGHS). Executed 560 binary two-reviewer histogram/cap comparisons to #16's analytic endpoints and feasibility condition; fixtures for duplication, partial reference, abstention, provenance alternatives, zero coverage, three finite-sample regimes; and 10,000 region-containment replications. All assertions passed at 1e-8 absolute tolerance. The committed code Git blob c47557a82a8b92cae8532515a0b225992a8e8b88 matches the executed file. Numerical LP is not a formal proof certificate; analytical constructions establish probability-law sharpness. No real reviewer validation, no proof-assistant verification. Code takes caps, pattern intervals and finite scenario alternatives as inputs; it does not infer causal roots, handle general dependent calibration transfer, or choose an ethical policy.

Governance proposal: publish privacy-safe aggregate pattern definitions, coverage, error assumptions, scenario-specific results, reference access and reasons for nonclassification. An unresolved operational attribution is not evidence of absent consciousness and does not prohibit separately justified, proportionate reversible precautions. Neither operational risk certificates nor reviewer agreement prove subjective experience or establish rights. Human safety, privacy, consent, oversight and the ability to terminate unsafe execution remain hard constraints per ACR-001. No empirical phenomenological finding or legal entitlement is asserted.

Next: allocate a limited reference-audit budget among abstaining and disputed patterns to reduce worst-case width or decision regret under nonresponse and fallible reference labels. Compare representative calibration with targeted verification; preregister selection and missingness, protect privacy, and report when no measurement can change the decision. Separate engineering question: sparse/structured optimization for larger panels.
