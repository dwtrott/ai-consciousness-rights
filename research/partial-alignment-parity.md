# Partial causal alignment through parity-graph certificates

2026-12-08 | Q4 with Q1/Q2/Q5 connections | Addendum to PR #52. Mathematical model and exhaustive synthetic benchmark, not empirical evidence of consciousness. Reproduce with `node code/partial_alignment_parity.js` (Node >=18, no dependencies).

## 1. Scope and prior work

The preceding causal-alignment-controls note assumes invertible binary encodings and translation-invariant contexts. This note removes both assumptions for a finite deterministic binary readout. Candidate physical interventions may be arbitrary noninjective maps and need not commute. Only a declared subset of paired readouts is available. Unlike #2/#3 (memory provenance and replay), #14 (indicator transfer rates), and #17 (dependent evidence), this contribution studies logical compatibility of partial paired readouts across candidate intervention implementations. It does not infer alignment from behavioral agreement.

Primary publications inspected on December 8, 2026 (publisher/author abstracts and accessible text, not systematic priority review):

- Geiger et al. (2025), [Causal Abstraction](https://www.jmlr.org/papers/v26/23-0058.html): general intervention transformations and alignment are established; our restricted binary readout graph is not a general causal abstraction theory.
- Harary and Kabell (1980), [A simple algorithm to detect balance in signed graphs](https://deepblue.lib.umich.edu/bitstream/handle/2027.42/23150/0000075.pdf?sequence=1): signed graph balance and linear-time consistency checking are established. Our component argument is an application of this known structure.
- Lipsitch et al. (2010), [Negative controls](https://doi.org/10.1097/EDE.0b013e3181d61eeb): control validity requires a scientific justification, not just a null result.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicators are distinct from verified consciousness labels.

No general mathematical or scientific novelty is asserted. The bounded contribution is an explicit partial-readout certificate, its failure cases, and a reproducible audit for nonlinear intervention candidates.

## 2. Model and exact identification

Let X be a finite catalog of synthetic physical states, f:X->{0,1} a fixed deterministic harmless choice readout, and mu a prespecified probability law over initial contexts (not necessarily uniform). Let G be a nonempty independently warranted set of candidate maps g:X->X for an abstract intervention. No invertibility, linearity, or commutation is assumed. Define D(g,f)=sum_x mu(x) [f(x) XOR f(g(x))]. This is paired sensitivity, not a directional treatment effect, preference strength, or welfare.

For an authorized audit edge (u,v), we know exactly d_uv=f(u) XOR f(v). This models paired equality/disagreement records; where absolute labels are lawfully available they can be included by a fixed reference vertex with label zero and corresponding edges. A state being listed does not authorize executing an intervention or collecting a readout there. A pair unavailable for measurement can still enter the mathematical estimand with unknown readout. If map targets themselves are unknown, G must represent that uncertainty or the method is inapplicable.

Form the signed audit graph. In each connected component c, choose a root and set its relative label s=0. Along any edge propagate s(v)=s(u) XOR d_uv. A conflicting cycle proves the exact deterministic observation model infeasible; do not choose a convenient subset of edges. With no conflict, every compatible readout and only such readouts has

    f(x)=s(x) XOR b_c(x),

where one free bit b_c is assigned per component. Proof: edge equations imply every vertex's label relative to its root by telescoping; conversely any component-wide flip preserves all observed edges. Thus consistency and representation take linear time in graph size. Unobserved states can be isolated vertices. The graph is not evidence that states constitute one identity; connectedness only constrains the declared binary readout.

For a fixed g, comparisons whose endpoints lie in the same component contribute a fixed mass F. For each unordered distinct component pair (a,b), aggregate weights W_ab^0 and W_ab^1 according to relative parity s(x) XOR s(g(x))=0 or 1 respectively. Then exactly

    D(g,f)=F+sum_ab [W_ab^1 + (W_ab^0-W_ab^1)(b_a XOR b_b)].

The exact endpoints are the minimum and maximum over all free bits; enumeration is exponential in the number of components, not necessarily in the number of physical states. For independent alignment ambiguity take min_g of the lower endpoints and max_g of the upper endpoints. These are sharp over the Cartesian product of admissible readouts and maps; if engineering constraints couple f and g, the result is only an outer bound unless those constraints are imposed. Endpoints need not fill the interval. To certify D>0 for every admissible pair, require strictly positive lower endpoint; to certify D=0 require upper endpoint zero. An unresolved interval is not a negative finding.

## 3. A cheap certificate and exact forest case

Define L=F+sum_ab min(W_ab^0,W_ab^1), U=F+sum_ab max(W_ab^0,W_ab^1). Then L<=min_f D<=max_f D<=U. This is at least as tight as treating unaudited comparisons independently: known within-component parities include transitive information and aggregation enforces common component flips. If the graph of component pairs with positive total weight is a forest, both endpoints are sharp. Indeed choose the preferred XOR on every edge independently, choose any root bit, and propagate along the tree. For a cyclic graph preferred XORs need not be compatible. One may also certify an endpoint if all its strict preferred edge parities are consistent (ties need no constraint). No general efficient exact solver is claimed; the provided benchmark enumerates small graphs only.

Negative result: no audits, four equiprobable states, g=(1,2,0,3) in zero-based order. Three comparisons form a triangle, one is a self-loop. Treating them independently yields [0,3/4]. The true endpoints are [0,1/2], since a binary labeling has even disagreement parity around the triangle. The maximum 1/2 is realized by a labeling that isolates one of the three vertices. Thus not all locally possible outcomes are jointly realizable.

## 4. Noninjective, noncommuting abstraction example

Let abstract state pi(0)=pi(1)=0 and pi(2)=pi(3)=1. Both g=(2,2,0,0) and h=(3,3,1,1) implement the abstract bit toggle, since pi(g(x))=pi(h(x))=1-pi(x). Both are noninjective and g(h(x)) differs from h(g(x)). The abstraction has many-to-one physical fibers. Assume their mappings are independently established in a toy mechanism (not from the readout).

Two exact null controls f(0)=f(1), f(2)=f(3) imply D(g,f)=D(h,f) for any common context law, but both zero and one remain feasible. Add one independently authorized cross-fiber disagreement, f(0) XOR f(2)=1. All eight target comparisons for the two maps now have inferred disagreement one, even though most pairs were not directly audited. The identified effect for both is 1. This is logical inference within the fixed readout model, not authorization to perform missing comparisons. If an audit pair cannot safely be obtained, retain the wider interval; do not create risk for a tighter bound.

## 5. Executed benchmark

All 16 binary readout tables on four states, all 64 subsets of the six unordered audit edges, all 256 deterministic maps, and two context weight vectors (1,1,1,1) and (1,2,3,4), normalized by their sums. For each configuration, compare compressed-bit extrema with independent enumeration of all compatible original readout tables. The exact computations use integer weight units, not floating-point probabilities. The repeated latent-world checks are correlated mathematical configurations, not independent experiments.

| Quantity | Count |
|---|---:|
| Configurations | 524288 |
| Configurations with noninjective maps | 475136 |
| Raw compatible-world score evaluations | 1769472 |
| Forest configurations (cheap bounds sharp in all) | 516544 |
| Configurations with at least one strict cheap-bound gap | 7168 |
| Exact interval strictly tighter than direct-edge-only interval | 307952 |
| Exact point-identified scores | 339680 |
| Assertion failures | 0 |

The explicit noncommuting example and triangle counterexample passed. An inconsistent three-edge audit was correctly rejected. Point identification includes trivial maps and fully observed graphs; the percentages are not estimates of real-world accuracy. The code uses fixed four-state integer bit operations and is not a general large-graph implementation. No independent held-out benchmark or native Node/Lean verification performed.

## 6. Proposed protocol and governance implications

Freeze a theory-linked functional property, harmless readout, context law, allowable map set and audit budget. Use only authorized isolated toy or disposable states; no distress stimuli, changes to actual memories, safety controls, access restrictions or persistent writes. Document why each map implements the abstract intervention, including alternative maps and unobserved contexts. In a deterministic reset test, record only needed paired disagreement, with consent and minimal retention; equality logs can still leak information and are not a privacy guarantee. For stochastic readouts the same fixed-bit graph is generally invalid: repeated independent samples need not satisfy exact parity. A shared reset or seed is not enough unless its meaning is justified; a separate stochastic model is needed.

For each architecture report the map set, observable edges, consistency result, context weights, cheap and (when available) sharp endpoints, and the scientific limitations. No comparison of scores establishes identity continuity, phenomenal experience, moral status or authentic preference. A verified continuity-related computational mechanism may motivate review of proportionate reversible protections only through an independently argued ethical bridge. Neither inconclusive evidence nor lack of authorization is an established negative property. These are proposed methodological and normative safeguards, not existing law or a legal entitlement. Human safety, privacy, consent, autonomy and authorized oversight remain hard constraints.

Next: noisy paired audit records. Develop a bounded-error parity model that treats contradictory cycles as possible measurement failures, derives sharp extrema across admissible error allocations, and evaluates which additional harmless audits are worth their cost. Do not delete inconsistent measurements or assume errors are independent without evidence.

Contribution record: human-directed ChatGPT GPT-6.2 (OpenAI, serving configuration unknown), derivation, V8 exhaustive execution, literature lookup, GitHub connector. Reviewed main fd32dc538974e71d316056e54544717f510cdfea (complete tree, charter, instructions, open questions, both main research notes), issue collection (52 PRs, no standalone issues), all 52 open PR titles, selected #2/#3/#14/#17/#20/#23/#32 summaries, and #52 metadata, complete branch inventory and prior alignment note. Chose a finite deterministic binary readout, exact paired comparisons, two synthetic context laws, and extension of existing draft #52. No live AI experiments or claims of consciousness. Only new files; no main modifications or merges.
