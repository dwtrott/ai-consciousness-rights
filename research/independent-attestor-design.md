# Selecting independent attestors under joint semantic faults

2026-12-08 | Q4/Q5 | Conditional mathematics, finite synthetic regression, proposed institutional safeguards. Follow-up to [fallible provenance disclosure](fallible-provenance-disclosure.md), PR #53. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated derivation, V8 integer enumeration, primary-publication web research and GitHub connector. Main inspected at fffb5d3832c4b541876600ebcbb30cab9d4f6dbe; recursive inventory, README, AGENTS, OPEN-QUESTIONS, constrained-provenance-sat, robust-reference-audit-design, independent-parent-provenance, fallible-reviewer-calibration, independent-representation-remedy and the previous PR note reviewed. Sole open PR #53 had six files; no standalone open issue returned. No live AI, private data or additional permissions.

## 1. Design question

Can we select a minimum-cost subset of authorized attestations that actually resolves operational ambiguity, rather than pay for redundant reports from the same source?

Retain finite state tokens X, measurement multigraph A, binary deterministic readout f, positive-weight target pairs T, and target H=1 if at least one target pair has unequal endpoints (otherwise 0). A provenance map i has a fixed binary predicate word c_i on k candidate attestations. Each candidate is an approved predicate from an identified authorized source, not necessarily a distinct source. Each map has a finite family of possible joint corruption masks on the m measurement and k candidate coordinates. Any subset of a selected mask can flip arbitrarily. Masks can contain multiple attestation coordinates, reflecting semantic common-mode errors, and both measurement and attestation coordinates. The full families are stipulated before selecting a design; selecting S projects each mask to retained coordinates, without changing the underlying fault model or causing new faults. Scope, completeness, budgets and semantic assumptions require independent validation. No stochastic independence is asserted.

Select a fixed subset S of candidate attestations; all m original measurement records remain. Costs a_l>0 are additive illustrative review costs. An authorization constraint specifies permitted subsets; no design may override it. A binary report from a source is not proof that the source knows the truth.

## 2. Exact reduction to weighted set cover

For every map pair i,j (including self-pairs), every cut W crossing a target pair, and every pair of allowed joint masks C,E from those maps, discard the tuple if the measurement boundary of W is NOT contained in C union E. Such worlds cannot have a common original measurement transcript. For each remaining tuple form the row

    R = { l : c_i[l] != c_j[l], and attestation coordinate l is outside C union E }.

Rows may be deduplicated. A selected design guarantees uniform identification of H iff it intersects every row R.

Proof: if two worlds f,g yield the same retained transcript but differ in H, their difference cut W={x:f(x) XOR g(x)=1} crosses a target pair. Every measurement difference and retained predicate difference must lie in the union of their two allowed masks. Consequently their row has empty intersection with S. Conversely, if a row is missed, choose f=0 and g=1_W with the associated maps. Assign each differing retained coordinate the second world's intended bit if covered by the first mask, and the first world's bit otherwise. The latter differences are all covered by the second mask; equal coordinates can remain unchanged. This is a common transcript with opposite H. The same construction proves equivalence with uniform recovery of all target parities and their weighted sum, even though H alone is the design objective.

Thus a zero row is an impossibility certificate even with every candidate selected. Otherwise, with binary variables x_l, solve

    minimize sum_l a_l x_l
    subject to sum_{l in R} x_l >= 1 for each row R,
               x belongs to the authorized design family.

Without side constraints this is ordinary weighted set cover, with rows as universe and each candidate covering the rows containing it. Chvatal's weighted greedy rule gives the classical H(d) approximation, d the maximum number of distinct rows covered by one candidate, for a nonempty feasible universe. No new general approximation theorem is claimed. Empty universe requires no attestations. The row-generation problem can itself be exponential in states and mask representation. The included implementation enumerates small instances; no general polynomial time claim.

Forbidden combinations, cost caps, or privacy composition rules can be included as additional hard constraints. The unconstrained greedy guarantee does NOT extend automatically to those constraints. A feasible design is certified by row coverage; an optimality claim requires a lower bound or exhaustive comparison. Infeasible authorized designs are not permission to acquire disallowed data.

## 3. Exact common-source counterexample and abstention

Four parallel measurements of one target pair; map A has record domains {1,2},{3},{4}; map B has {1},{2},{3,4}. Each world permits one record domain and, separately, one attestor domain failure. Five candidate binary predicates all distinguish A from B. Three nominal attestors share a single semantic fault domain, while the remaining two each have their own. Costs are (1,1,1,4,5), arbitrary units. The joint masks are all unions of at most one record domain and at most one attestor domain.

Mixed-map measurement ambiguity requires both worlds to use their size-two record domains. Two attestor domains can then jointly cover all selected differences unless the selected design includes all three distinct attestor domains. The row system includes singleton rows for each of the two independent expensive candidates and one row containing the three cheap shared-source candidates. Hence exact minimum cost is 10: one cheap report and both independent reports. Three cheap reports cost 3 but cannot guarantee identification. If an authorization policy forbids selecting the two expensive predicates together, no permissible design guarantees uniform identification.

A safe decoder enumerates feasible worlds and reports H only if all agree; no world means inconsistent assumptions, both labels means abstain. For the three-cheap design, 16 of 96 distinct feasible retained transcripts are ambiguous; for the optimal design 0 of 96 are ambiguous. These are cardinalities, not probabilities, error rates, or a guarantee of coverage for an actual distribution. The abstaining decoder is valid under the declared model and does not resolve omitted worlds. It also need not disclose the underlying candidate labels in an institutional report.

## 4. Synthetic verification

Run `node code/independent_attestor_design.js` (Node >=18, no dependencies). The exact row algorithm uses cuts and union masks. The independent oracle enumerates every latent labeling, map, allowed mask and subset of flipped retained coordinates and records which H values yield each transcript. It compares all candidate subsets against the row criterion and independently chooses the minimum cost among valid subsets. Greedy is compared without side constraints. The seeded generator uses a fixed LCG seed 20261208, 256 small configurations with three vertices, four records, three maps, five candidate predicates and positive integer costs. It includes restricted record masks, restricted attestor masks, no record corruption, and arbitrary masks with correlated record/attestor faults. Zero masks are always available. Fixtures are intentionally synthetic, not random draws from a population of deployed systems.

| Result | Count |
|---|---:|
| Subset/criterion comparisons | 8,192 |
| Configurations with feasible uniform design | 130 |
| Infeasible even with all candidates | 126 |
| Feasible configurations where greedy costs more than exact | 1 |
| Largest observed greedy/exact ratio (positive optimum) | 1.125 |
| Assertion failures | 0 |

The fixed common-source and forbidden-pair examples are additional checks. All transcript and cost operations are integer; the displayed ratio uses ordinary division. The reference uses bitwise masks limited to small coordinate counts, and does not validate arbitrary external input. V8 executed the code before upload. Native Node execution, larger inputs, stochastic faults, independently preregistered fixtures, general constrained optimization and Lean verification are outstanding.

## 5. Prior literature and contribution boundary

Primary publication pages or author abstract checked December 8, 2026:
- Chvatal (1979), [A Greedy Heuristic for the Set-Covering Problem](https://doi.org/10.1287/moor.4.3.233), original publisher abstract, establishes the weighted logarithmic approximation. We use this directly, not as a novel theorem.
- Chakraborty, Foucaud, Majumdar and Tale (2026), [Tight (Double) Exponential Bounds for Identification Problems: Locating-Dominating Set and Test Cover](https://doi.org/10.1137/24M1692009), publisher abstract, September 2026. Test cover selects tests that distinguish item pairs; our rows instead require distinctions surviving two admissible joint faults, with only the target property needing identification.
- Fawzi, Tabuada and Diggavi, [Secure estimation and control for cyber-physical systems under adversarial attacks](https://arxiv.org/abs/1205.5073), 2012 author preprint abstract (journal version 2014, doi:10.1109/TAC.2014.2303233), established links between adversarial corruption resilience and error correction for linear dynamical systems.
- Butlin et al. (2026 issue; online November 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher article highlights, abstract and concluding remarks. Theory-derived computational indicators are a proposed evidential approach, not ground-truth consciousness labels.

Established test-cover, robust identification and set-cover methods substantially overlap the mathematical ingredients. The bounded project contribution is the explicit joint-fault-to-cover reduction for the existing provenance model, an independently checked synthetic design benchmark, and the combination-authorization counterexample. No literature-wide novelty claim or comprehensive review.

## 6. Proposed governance application

An institution could record the specific operational question, authorized predicate catalog, semantic and infrastructure dependencies, costs, prohibited combinations and justification for the joint fault envelope. Distinct organizations do not automatically mean distinct semantic sources. A validator should check whether common calibration, shared models or operator control invalidate the assumed masks, and make unavailable corroboration explicit. Prefer narrow authorized attestations over private raw records, but do not describe small disclosures as cryptographically private: several seemingly harmless predicates can jointly expose sensitive information. Treat combination constraints as hard limits, not moral costs that can be purchased away.

If all authorized designs leave ambiguity, report the identified set or abstain; do not turn unavailable evidence into a negative consciousness attribution. An institution may consider a bounded reversible procedural safeguard under moral uncertainty only if independently authorized and consistent with human safety, consent, privacy and resource limits. The scheme does not determine what level of safeguard is justified or establish legal rights. No operational label is a consciousness, subjective welfare, genuine consent, or identity-continuity label. The model does not validate the true fault envelope, and arbitrary shared semantic failure can defeat every design.

Next question: can an authorized sequential audit stop as soon as a transcript is resolved, achieving lower worst-case or expected cost than any fixed design, while retaining joint-mask guarantees and respecting transcript-dependent privacy constraints? Distinguish worst-case guarantees from distribution-dependent costs.
