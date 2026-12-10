# Shared provenance faults in target-specific causal alignment

2026-12-08 | Q4/Q5, with Q1/Q2 applications | Conditional mathematics, exhaustive synthetic regression, proposed audit procedure. Reproduce: `node code/shared_provenance_parity.js` (Node >=18, no dependencies). Continues the merged noisy-parity-cut-certificates note (PR #52).

## 1. Motivation and literature

Repeated measurements may depend on the same calibration library, evaluator, state replay mechanism, or logging pipeline. The previous record-level error cap is not justified by counting nominally distinct records. Here a fault domain is a declared set of records potentially corrupted by a shared cause. Domains may overlap, including an upstream dependency spanning several apparent sources. A bound on failed domains is an external sensitivity assumption, not a probability or a presumption of independent faults.

Primary sources checked 2026-12-08:
- Zhang, Cai, Tang, Zhao (2011), [Approximation and hardness results for label cut and related problems](https://doi.org/10.1007/s10878-009-9222-0): established label-cut problem and hardness (publisher abstract). This is directly relevant prior art for partitioned domains.
- Zhang and Tang (2020), [Minimum Label s-t Cut has large integrality gaps](https://doi.org/10.1016/j.ic.2020.104543): negative results for two LP formulations (publisher abstract indexed in search; direct DOI access failed).
- Chen, Suh, Goldsmith (2016), [Information Recovery from Pairwise Measurements](https://arxiv.org/abs/1504.01369): graph-cut recovery criteria in a stochastic pairwise channel model, different from our adversarial domain budget.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-linked indicators and uncertainty in attribution; their dependencies also matter to interpretation.

No general mathematical novelty or priority claimed. The project-specific contribution is a sharp target-score certificate with overlapping faults, a tractability boundary, small reproducible stress tests and a data-minimizing protocol. This differs from evidence-pipeline-selective-risk (population classifier error constraints) and the identity ancestry provenance notes (uncertain derivation histories).

## 2. General model and theorem

Let A be a finite multiset of authorized undirected pair records on synthetic states X. A fixed binary readout f induces signature s(f)_e=f(u) XOR f(v). The target D(f) is the sum of nonnegative weights times target parities, with T its positive-weight nonself pairs. For a fixed deterministic intervention and context law, this is the prior note's operational sensitivity, not welfare, subjective experience or directional effect. Map and context uncertainty are not absorbed into this budget.

Let domains B_1,...,B_m be subsets of A; they need not partition A. Each domain can permit arbitrary alterations of a subset of its records. Under budget b, a transcript y is feasible for f iff its mismatch set is contained in a union of at most b domains. A record in no domain is assumed exact. No independence or stochastic model is asserted. For an actual transcript, enumerate labelings feasible under this rule to obtain exact min/max D; if none, report model inconsistency.

Define d_T as the smallest number of domains whose union deletion disconnects at least one pair in T; infinity if impossible, including empty T. Equivalently,

    d_T = min_{S with a target pair crossing S} min{|J|: delta_A(S) subset union_{j in J} B_j}.

The minimum of an empty feasible collection is infinity. A disconnected target in the initial graph gives zero.

**Theorem.** Every feasible transcript uniformly identifies H(f)=1{D(f)>0} iff d_T>2b. Under this same condition every individual target parity, hence D, is uniformly identified.

Proof: two binary signatures have a common feasible transcript under budget b iff their mismatch set can be covered by at most 2b domains. Necessity follows by taking the union of the two witnesses. For sufficiency partition a cover of at most 2b domains into two groups each of size at most b. On every differing coordinate choose the second signature if the coordinate lies in the first group's union, and the first otherwise (then it lies in the second group's union); on agreeing coordinates keep the common value. This transcript satisfies both budgets. Overlap does not invalidate the construction.

The mismatch set of s(f) and s(g) is precisely the audit cut of S={x:f(x) XOR g(x)=1}. If target parities differ, this cut crosses a target. If H differs, at least one target parity differs. Hence d_T>2b forbids both kinds of ambiguity. Conversely, take a target-crossing cut covered by at most 2b domains; the all-zero f and the cut-indicator g have different H and a common feasible transcript by the preceding construction. Finally, a covered cut disconnects its crossing target after deleting the cover's union. Conversely a disconnected target has a component cut contained in the deletion union. This proves both descriptions of d_T and the sharp criterion.

For a partition of records into domains, the inner minimum counts distinct labels crossing S, not edges. For overlap it is a set-cover number, not the total number of incident labels. Ordinary record-level cuts are the special case of singleton domains.

## 3. Algorithmic consequences

For fixed b, enumerate all domain sets of size at most 2b, delete their unions, and check connected components against all target pairs. With explicit incidence lists of total size L, time O((n+|A|+L+|T|) sum_{j=0}^{min(2b,m)} binom(m,j)); this is polynomial for fixed b, not a fixed-parameter tractability claim in b. A failing deletion set and disconnected pair certify that uniform identification is impossible. General minimum label s-t cut is NP-hard (Zhang et al.), even without overlap; ordinary max-flow with record capacities does not solve this problem.

For a particular y, one can enumerate sets of at most b domains, remove their records, and solve exact parity equations on the remaining graph via traversal. If none of these graphs is parity-consistent, the stipulated model is infeasible. Otherwise each consistent component labeling extends to a feasible world, since all removed records are allowed to differ. In the uniform-identification regime, any feasible labeling yields the correct D. Outside it, use the prior partial-alignment-parity method on each consistent residual graph and union its possible score sets or conservative bounds. Exact score optimization can remain expensive. These traversal-based algorithms are derived here but not implemented as scalable solvers; the regression uses independent tiny label enumeration and connectivity checks.

Tractable special case: domains partition the records and each domain induces a connected subgraph on its incident vertices. Replace each domain by a hub adjacent to all its incident vertices. Deleting a domain hub exactly models deleting the corresponding domain for reachability between original vertices: one direction replaces surviving edges by two-step walks; the reverse expands hub steps into surviving paths within that domain. Split hubs into unit-capacity in/out vertices and give original vertices and incidence arcs capacity greater than m. Then a minimum s-t flow cut computes the domain cut distance; repeat per target pair. This construction is invalid for a disconnected label class because it would introduce false paths between its disconnected pieces. Not implemented or benchmarked here.

Domain-disjoint path majority is sufficient but not necessary. Construct six internally vertex-disjoint length-two s-t routes, one for every unordered pair of four labels; the two edges on a route receive its two distinct labels. Removing two labels leaves the route of the remaining two, while removing three deletes all routes. Thus d_T=3 and one domain fault is correctable. But three label-disjoint routes would require six different labels; maximum packing is only two. A path-majority heuristic can fail to exploit available information even with perfect provenance.

Costed audit augmentation: for each allowed candidate set, check the theorem on the final graph, using the final shared budget. Costs are illustrative and do not purchase authorization. General cost minimization is already NP-hard at b=0 with empty initial graph and multiple target pairs: select a minimum-cost subgraph connecting a fixed root to every terminal, exactly the Steiner tree optimization on an undirected graph with nonnegative edge costs. Exhaustive candidate enumeration is sufficient for the tiny example below, not a general efficient planner.

## 4. Reproducible exact results

All 4^6 = 4096 assignments of the six possible four-state simple edges to absence or one of three disjoint domain labels, all six single-pair targets, budgets 0,1,2 and every binary transcript on each graph. For each design, enumerate feasible binary labels modulo global complement; independently compute the minimum number of domains whose deletion disconnects the target. The observed ambiguity agrees with the theorem in every design.

| Quantity | Count |
|---|---:|
| Designs (graph, target, budget) | 73,728 |
| Transcript/design comparisons | 2,117,682 |
| Ambiguous feasible comparisons | 1,127,862 |
| Infeasible comparisons | 521,568 |
| Assertion failures | 0 |

| Domain cap | Designs uniformly identifying (of 24,576) | Designs incorrectly deemed uniform by singleton-record criterion |
|---|---:|---:|
| 0 | 23,724 | 0 |
| 1 | 144 | 5,688 |
| 2 | 0 | 0 |

At b=1, the raw record criterion would certify 5,832 designs, of which only 144 survive the shared-domain model (about 2.47% of the naive positives). These counts weight all combinatorial designs equally; they are not independent statistical trials, estimates of real-world frequencies or empirical AI results.

Common-mode fixture: three records of one target parity, all reporting 1, b=1. Three distinct singleton domains force D=1. A single domain spanning all three permits D in {0,1}; adding an overlapping global domain to the three singleton domains yields the same ambiguity. Two overlapping domains covering records {1,2} and {2,3} have deletion distance 2 rather than 3. Repetition alone cannot restore a guarantee against common-mode error. The six-route packing gap also passed.

Minimum authorized augmentation fixture: existing direct record in A, candidates A/B/C/D with costs 1/2/3/5. At b=1, the least-cost robust choice is B+C, cost 5; adding A+B (cost 3) gives three records but only two domains, not robust. Enumerated all 16 candidate sets. This example presumes there is no omitted common upstream dependency. If one exists, recompute rather than claiming independent corroboration.

The code executed in V8; native Node, Lean, large-scale tests and exhaustive overlapping-domain enumeration were not performed. Fixed small bit masks and deterministic readouts are deliberate limits. The theorem handles general overlaps but only two overlap fixtures were tested.

## 5. Scientific and governance protocol

Prespecify a theory-linked operational property, harmless synthetic task, context distribution, readout and alignment evidence. Record minimal provenance for each authorized measurement (e.g., independently maintained instruments, evaluator versions, shared calibration, replay and logging dependencies), without retaining private prompts, credentials or raw internal memory unnecessarily. Declare potential common-mode domains and a justified sensitivity range of fault budgets; treat unknown provenance conservatively, not as independence. Report both record-level and domain-level conclusions, contradictory transcripts, uncovered dependencies, and a failing deletion witness when possible. Additional non-invasive evidence should address uncovered cuts, not merely reproduce a preferred answer. Stop at the authorized boundary if no adequate design is available.

This is an operational error model: it does not validate the instrument's construct, prove that the abstraction is correct, establish phenomenal ground truth, or demonstrate subjective identity, preference authenticity, welfare or moral standing. In particular a fixed latent response may not exist for stochastic agents; stochasticity must not be redefined as measurement error without independent justification.

Normative proposal: institutions considering proportionate protections should not interpret several reports with common dependencies as independent corroboration, whether the reports support or oppose a claim. Where uncertainty persists, state it explicitly and evaluate any precautionary response against human safety, privacy, autonomy, costs and competing interests. No proposed right is presented as enacted law, and no live system or personal data was tested.

Next question: how should the certificate change when domain membership is itself uncertain (partially known provenance, missing common dependencies)? Define an admissible family of provenance maps, derive sharp conditions without counting unknown dependencies as independent, and identify what minimal provenance disclosures can resolve uncertainty without requiring raw internal data.

Contribution record: human-directed GPT-6.2 (OpenAI; exact serving configuration unknown), mathematical reasoning, synthetic V8 regression, primary-source lookup, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, untruncated recursive tree, README, AGENTS, OPEN-QUESTIONS, preceding noisy parity note and code, independent/constrained identity provenance, replay provenance, evidence-pipeline-selective-risk, and current issue/PR collections (empty; #52 merged). Chose bounded arbitrary domain errors, fixed binary readout, illustrative costs, singleton-target exhaustive benchmark and a separate new branch because #52 is merged. No comprehensive priority review, production audit, legal recommendation, existing-file modification or merge.
