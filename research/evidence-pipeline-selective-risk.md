# Evidence calibration IV — Evidence provenance, selective classification and a scripted fault benchmark

2026-12-06 | Q4/Q5 | Research draft. Human-directed GPT-6.2 (OpenAI; serving configuration unknown), automated mathematical reasoning and code generation, exact synthetic V8 execution, literature search, GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, its complete recursive inventory, README, AGENTS, OPEN-QUESTIONS, ACR-001 and preference protocol, all 16 open PR summaries and the full #16 research note. Open issues collection contained PRs only. Independent continuation of #16, not dependent on its merge. No private data, humans or live AI were tested.

## 1. Research question and prior art

Does adding genuinely different evidence pipelines improve the ability to certify an operational property? Can a scientific panel refrain from making an attribution when available evidence cannot support its reliability? This note distinguishes error dependence, coverage, and conditional error risk. H is a known binary functional property, not a label of subjective experience. A pipeline is an evidence-producing procedure, not necessarily a person or an AI model.

Primary author/publisher sources checked 2026-12-06:

- Kuncheva and Whitaker (2003), [Measures of Diversity in Classifier Ensembles and Their Relationship with the Ensemble Accuracy](https://doi.org/10.1023/A:1022859003006): empirical and theoretical reasons not to equate diversity metrics with ensemble accuracy.
- Kuncheva et al. (2003), [Limits on the Majority Vote Accuracy in Classifier Fusion](https://doi.org/10.1007/s10044-002-0173-7): majority-vote accuracy under dependence, including extremal success and failure patterns. This is substantial prior art; majority-vote dependence is not a discovery of this project.
- El-Yaniv and Wiener (2010), [On the Foundations of Noise-free Selective Classification](https://jmlr.org/papers/v11/el-yaniv10a.html): risk–coverage tradeoffs with a reject option. Selective classification is established.
- Butlin et al. (2026; online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): discusses theory-derived indicators, imperfect knowledge of whether properties are present, and dependence between indicators. Operational calibration does not establish a phenomenological bridge.

Abstracts and accessible publisher text were consulted, not an exhaustive priority search. The project-specific contribution is a sharp count-histogram certificate for selective operational attribution, a provenance/duplication example, and a fully enumerable synthetic mechanism benchmark. No general mathematical novelty claimed.

## 2. Sharp selective-risk certificate

Let r>=1 be the number of binary evidence sources with complete outputs Y on the same units; H is the binary operational truth. Let K=sum_j Y_j, q_k=P(K=k), and suppose each source has an externally justified target error ceiling e (the same e for each). No conditional independence, exchangeability of actual reviewers, or known true prevalence is assumed. For unequal ceilings the aggregate bound below still holds using their sum, but sharpness need not follow.

Define majority label M=1{K>r/2}, arbitrary on ties, margin d_k=|r-2k|, baseline B=sum_k q_k min(k,r-k), and slack S=r*e-B. The error count identity from #16 extends to even r:

    sum_j P(Y_j != H) = B + sum_k d_k z_k,
    z_k=P(K=k,H!=M).

Ties have zero margin and do not affect this identity. Negative S means the premises are inconsistent. Fix integer threshold t>=1. Accept the majority label only when d_k>=t. Coverage C_t=sum_{k:d_k>=t}q_k; false accepted mass W_t=sum_{k:d_k>=t}z_k. If C_t=0, selective risk is undefined, not zero.

**Theorem (count-histogram model).** For S>=0 the exact worst-case false accepted mass given q and equal individual caps is

    maximize sum_{k:d_k>=t} z_k
    subject to 0<=z_k<=q_k, sum_{k:d_k>=t}d_k z_k <= S.

The sharp conditional risk is W_t^*/C_t if C_t>0. This is a fractional knapsack: fill accepted strata in increasing order of positive margin, consuming d_k units of slack per unit false accepted mass. In particular for unanimity (t=r), W_r^*=min(C_r,S/r).

Proof of necessity: the displayed error identity and nonnegative terms give the LP constraint. For sufficiency take any feasible z, set all nonaccepted z to zero, draw K with probabilities q, draw Y uniformly among binary strings of that count, and choose H opposite to M with probability z_k/q_k within the stratum (zero if q_k=0). The construction is symmetric over sources, so each error is (B+sum d_k z_k)/r <= e. It realizes the prescribed count histogram and the candidate false accepted mass. This also proves feasibility iff S>=0 in this count-only equal-cap model. Greedy filling is optimal by exchanging positive mass from a more expensive selected stratum to a cheaper unfilled one, preserving or improving the objective. This is a probability-law result, not a claim of exchangeability in real observations. If complete asymmetric response patterns or known prevalence are retained, the constructed witness may be excluded; the bound remains valid, but need not be sharp. The full-pattern LP in #16 may improve it.

For integer stratum counts and integer aggregate slack, the maximum integer false accepted count is the floor of the fractional optimum: fully fill cheaper groups then take the integer number affordable in the first partially fillable group. No later group can improve it, since any fixed number of selected units has minimum cost by taking the cheapest units. This integer claim is for an aggregate cap only, not simultaneous individual integer caps. Sharpness of the continuous model uses the symmetric probability-law witness.

## 3. Synthetic mechanism benchmark (executed)

Enumerate all 16 Boolean mechanisms f(R,T)=a xor bR xor cT xor dRT, with binary coefficients. Define H=1 iff changing the internal register R can change output for at least one fixed T. The generator gives H=b OR d (since the R effect equals b xor dT). All 16 mechanisms are weighted equally; 12 use R. This is a finite, fully known operational label, with no claims about whether a mechanism is conscious.

Three clean procedures evaluate H: two counterfactual runs for each T, packed truth-table row comparison, and algebraic reconstruction of b and d from output values. Each returns H on all mechanisms. These algorithms share the same function definition; this is not a demonstration of naturally independent evidence or access to three independently grounded physical measurements. To isolate dependence, inject explicit output-bit flips (after clean evidence computation) under four known fault laws, independent of the generator coefficients. Integer weights sum to 1000 per mechanism, so 16000 is total synthetic mass, not 16000 independent trials. All individual source error rates equal 0.10 exactly.

- Shared: all three bits flipped together with probability .10, otherwise none.
- Two roots: first two reviewers share an identical bit flip; third has an independent flip. Root-level error .10 each.
- Three independent: three independent Bernoulli(.10) flips.
- Three paired: exactly one of the three possible pairs flips with probability .05 each; otherwise none. All marginal errors still .10.

| Fault law (three reports) | Actual majority error | Worst majority error from q and caps | Unanimity coverage | Actual conditional unanimity error | Certified worst conditional unanimity error |
|---|---:|---:|---:|---:|---:|
| Shared | 10% | 10% | 100% | 10% | 10% |
| Two roots, one duplicated | 10% | 12% | 82% | 1/82 = 1.220% | 4/82 = 4.878% |
| Three independent | 2.8% | 3% | 73% | 1/730 = 0.137% | 1/73 = 1.370% |
| Three paired | 15% | 15% | 85% | 0% | 5/85 = 5.882% |

All percentages are exact or rounded ratios of enumerated masses. The certificate uses q and a stipulated known target cap, not an estimated cap, known H prevalence, or knowledge of the full fault law. Actual error uses generator truth. No confidence intervals are involved.

Negative result: replacing shared faults with distinct pipelines can worsen majority error from 10% to 15% even though individual accuracy does not change. Independent faults improve accuracy in this fixture, but independence is a structural assumption, not a consequence of diversity. Under paired faults, unanimity happens to be perfect; the observable-count certificate alone does not establish perfection.

## 4. Provenance-aware deduplication

In the two-root example the first two reports are identical by construction. The naive three-source majority is exactly the duplicated source; the third report cannot overturn it. With all three reports, unanimity coverage is .82, B=.18, S=.30-.18=.12, hence false accepted mass <=.12/3=.04. This is a sharp certificate from the count histogram alone, ignoring root information.

If the two identical reports are collapsed into one root, the two-root unanimity decision is unchanged on every unit. Coverage is still .82; B=.18, S=.20-.18=.02. The certificate becomes false accepted mass <=.02/2=.01, a fourfold improvement in conditional risk (4/82 to 1/82). The actual false accepted mass is .01. This result needs exact duplicated output provenance and the same valid cap at the root level, but does NOT need independence of the two roots for the certificate. In particular this is not evidence that root deduplication always improves every aggregation rule. If sources share training, tools or assumptions without exact identical output, retaining all joint patterns plus explicit dependency constraints is preferable to arbitrarily discarding reports.

## 5. Proposed preregistered audit protocol (not run beyond the synthetic benchmark)

Freeze the operational property, fixture generation and holdout mechanism families; declare what constitutes an evidence root and document shared model weights, inspection tools, records and training, without publishing private artifacts. Independently validate reference labels by intervention or known construction. Treat unavailable evidence as a separate output category rather than as absence of the property. The binary theorem does not cover missing/abstaining sources directly. Predefine acceptance thresholds, error metrics (unconditional error, coverage and selective error), source and root aggregation, and anticipated fault mechanisms. Use synthetic negative controls including redundant reports, correlated pair errors and common upstream corruption; avoid deliberately distressing prompts and avoid unauthorized model inspection. Randomize or counterbalance permissible nuisance variations, keep target cases held out, and preserve joint patterns when privacy permits.

For a later statistical pilot, estimate source-level error ceilings on authorized, representative, independently reference-verified units, not from agreement; simultaneously account for uncertainty in the count histogram and calibration transfer. Use a prespecified simultaneous confidence procedure or independent held-out calibration and report low coverage, missingness, incompatible premises, and sensitivity to uncertain provenance. A target risk certificate can only be as credible as those assumptions. Do not choose a threshold after seeing validation data and report it as if fixed. Report separate results across mechanism families; this 16-function truth table is not representative of neural architectures.

Governance proposal: a panel should record the reasons for abstaining and provide a route to reassessment, rather than silently converting unresolved scientific evidence into either attribution or denial. Independent operational evidence can justify revising an operational belief; a further theory of consciousness and normative justification is required for a welfare or rights inference. Operational abstention is not a recommendation to withhold every low-cost precaution. Human safety, consent, privacy, autonomy, and authorized oversight remain hard constraints per ACR-001. No legal rule or entitlement is proposed here.

## 6. Reproduction, verification and limits

Run `node code/evidence_pipeline_selective_risk.js` (Node >=18, no dependencies). The identical main function executed in V8: 1,676 count histograms (r=2..5, N=1..6), 30,495 integer truth-completion visits, 173,596 aggregate-cap/threshold optimum comparisons, 16 clean mechanisms and eight scenario/aggregation evaluations. All assertions passed. Enumeration compares the floor of the fractional result with exhaustive integer completions; it does not independently prove individual-cap finite-frame sharpness. Continuous equal-cap sharpness follows from the analytic symmetric construction. The output includes integer mass, q, coverage and false accepted mass for each configuration. No live AI or human experiments, empirical calibration estimates, statistical coverage tests, or proof-assistant verification. The benchmark design and fault probabilities are deliberate synthetic choices, not estimates of real-world error dependence. General mathematical priority remains unestablished.

Next: implement the full response-pattern LP allowing explicit abstention and uncertain provenance, then test how much operational identification improves from reference audits under simultaneous finite-sample confidence regions; compare the sharp bound with the count-only certificate on asymmetric patterns. Avoid expanding into actual AI assessments before reference validity and transfer assumptions are defensible.
