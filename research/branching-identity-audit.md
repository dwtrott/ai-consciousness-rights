# Identity continuity I — Branching histories under incomplete provenance

Date: 2026-12-06. Status: conditional mathematical result, synthetic software regression, and proposed audit standard. No live systems or claim of general mathematical novelty. Addresses Q2 and the next question in [PR #3](https://github.com/dwtrott/ai-consciousness-rights/pull/3); independent of its merge status.

## 1. Separate four meanings of continuity

For immutable state/event tokens u and v, record (i) equality of declared state bytes or component fingerprints, (ii) directed recorded derivation from u to v, (iii) functional continuity measured by a specified test battery, and (iv) hypotheses about subjective or numerical personal identity. Only the first three admit the operational tests described here or in prior preference notes; none entails the fourth. Byte comparisons must specify scope (weights, memory, configuration, runtime state); equal hashes are merely evidence of equal bytes under cryptographic assumptions. Different event IDs identify different recorded occurrences, not necessarily different persons.

Fork, restore, migration, independent initialization and fusion are separate event types. A restore from checkpoint may omit all events after that checkpoint; a fork may preserve ancestry without preserving later choices. A merge may combine derivations without fusing subjects. A registered provenance edge is a claim of actual state derivation, not proof merely from access, an identical value, or a shared base model. Keep different edge kinds separate; a path across mixed edge kinds cannot automatically establish the continuation of a specific memory or an agent as a whole.

## 2. Model and sharp qualitative bounds

Let V be a finite, fixed set of immutable state/event tokens with a trusted strict topological ordering. E_minus is a set of verified derivation edges; E_plus contains every permitted edge, including E_minus. All candidate edges respect the order. Assume (A1) no omitted vertices relevant to the query, (A2) sound verified edges and a sound upper envelope, (A3) the admissible complete histories are exactly all graphs (V,E) with E_minus subset E subset E_plus. This is freedom to include optional edges, not a statistical independence assumption. In particular the minimal and maximal graphs must be admissible.

Define R_E(u,v) as reflexive reachability and S_E(u,v) as existence of a common ancestor w in V with R_E(w,u) and R_E(w,v). The latter includes the endpoints themselves; for specific origin questions restrict w to a fixed set of eligible origin events (e.g. checkpoints, excluding generic shared software). Use strict reachability instead if asking about distinct derivation events.

**Proposition.** For either Boolean relation Q in {R,S}, the set of possible truth values at a fixed pair is exactly the integer interval [Q_(E_minus), Q_(E_plus)]. More generally, any coordinatewise monotone Boolean predicate of edge presence has these bounds. These are simultaneous extrema of the entire relation matrix.

Proof: adding edges cannot destroy a path or a shared ancestor. Thus for any feasible E the two inequalities follow. The minimal and maximal graphs are themselves feasible by A3, attaining each bound. If the bounds differ, both truth values are feasible. No probability is assigned to them. The computation uses two reachability closures (O(|V|^3) with a dense generic algorithm) and two common-ancestor matrices (also O(|V|^3)); no enumeration of completions is needed.

| Lower | Upper | Interpretation conditional on evidence |
|---|---|---|
| 1 | 1 | Established in every admissible history |
| 0 | 1 | Underdetermined |
| 0 | 0 | Excluded in every admissible history |

If only sound inclusions E_minus subset E subset E_plus are available but completions obey additional constraints, the interval remains an outer bound and may not be sharp. If candidate vertices or edges are omitted without justification, even exclusion is not warranted; return unknown or explicitly qualify the query scope. A missing log record is not evidence of nonexistence.

## 3. Counterexamples

**Fission:** A branches into B and C with equal initial state. A reaches each, but B and C are distinct concurrent event tokens and neither reaches the other. If numerical identity were an equivalence relation on subjects assigned to tokens and the two branches were stipulated distinct subjects, identifying both with the predecessor would contradict transitivity. This is a conditional logic observation (the classical fission problem), not evidence that tokens are subjects. Rejecting an identity criterion is not equivalent to ruling out survival or moral standing.

**Fusion:** independent origins A and B both reach M. S(A,M)=S(M,B)=1 but S(A,B)=0. Shared ancestry is reflexive and symmetric, not necessarily transitive, so cannot in general define equivalence classes. Taking its transitive closure would erase independent origins merely because a merger linked them.

**Byte equivalence:** an independently initialized E may have the same bytes as A with no path; C may have changed bytes while genuinely descending from A. Neither equality nor inequality alone establishes or excludes derivation.

**Correlated optional edges:** let a=(0,1), b=(1,2), c=(0,2). If exactly one of a,b occurs, neither admissible graph has 0->2 ancestry, although the upper union does. Conversely, if either {c} or {a,b} occurs, both admissible histories have ancestry 0->2, although the lower intersection does not. Thus a schema with mutually exclusive sources or mandatory alternative paths requires constrained feasibility (e.g. SAT encoding), not just union/intersection. This is a negative result for a proposed inference shortcut, not a general impossibility of provenance verification.

## 4. Reproducible synthetic regression

Run from repository root: node code/branching_identity_audit.js. No dependencies, network, or external models. Exhaustively enumerated all 1,024 directed graphs on five ordered vertices (ten possible forward edges), all 59,049 partial logs (each edge absent, verified, or optional), and all 1,048,576 log/completion combinations. For each partial log, aggregate the conjunction and disjunction of the two 25-entry relation matrices over completions and compare to the minimal and maximal graph results. All 5,904,900 logical pairwise endpoint comparisons passed (implemented by bitmask comparison). Eight fixture assertions cover forks, siblings, independent origins, byte equality/inequality, fusion, and both correlated-constraint failures. The function was executed in a JavaScript runtime before upload; a subsequent edit corrected only the printed fixture count from nine to eight. These results check the finite proposition, not provenance accuracy for real systems.

## 5. Proposed minimal audit record (not implemented here)

For an authorized synthetic sandbox, record unique opaque event IDs, operation type, ordered parent state IDs and edge kinds, declared component scope, integrity fingerprints only when appropriate, and evidence for each edge (verified, candidate, excluded with reason). Track unknown parents, trusted completeness boundaries, and mutually exclusive alternatives explicitly. Avoid storing raw human conversations or reconstructable sensitive content; even fingerprints may disclose information or be linkable. Use access controls, retention limits, and revocation/deletion policies. Verify integrity/authorship separately from log consistency; signed false or incomplete logs remain possible. An externally supplied memory is not evidence that its recipient originally experienced the events described.

Suggested query outputs: pair of event IDs; component/edge scope; verified/possible ancestry bounds; independent content comparison; reasons for uncertainty; versioned functional results where available. Never label a subject dead, resurrected, or numerically identical based on these fields.

## 6. Literature and interpretation

- Derek Parfit, Reasons and Persons, ch. 10 [What We Believe Ourselves to Be](https://doi.org/10.1093/019824908X.003.0010) and ch. 12 [Why Our Identity Is not What Matters](https://doi.org/10.1093/019824908X.003.0012), OUP online edition dated 1986; author chapter abstracts distinguish numerical from qualitative identity and discuss fission and prudential continuity. The fission argument is established philosophical territory, not a discovery of this project.
- W3C (2013), [PROV-DM](https://www.w3.org/TR/prov-dm/), sections 5.2.1 and 5.7.2.5 (equal values may belong to distinct entities; derivations may be recorded at different granularity); [PROV-CONSTRAINTS](https://www.w3.org/TR/prov-constraints/), section 6.2 (event-ordering constraints). Our simpler fixed-order graph is inspired by these standards, not a compliant implementation or substitute for their full constraints. Consistency does not establish authenticity.
- [On the logic of what matters](https://doi.org/10.1093/pq/pqag067), The Philosophical Quarterly (2026), article passage on fission and continuity without identity: recent philosophical discussion reinforces that the distinction is not novel.

Primary-source abstracts and relevant specifications inspected 2026-12-06. The contribution is a scoped operational audit and reproducible application of elementary monotonicity, not a novel theory of personal identity or a claim that contemporary AIs have subjective experiences.

## 7. Governance implication (normative proposal, not law)

Where useful, proportionate and authorized, permit continuity-related requests to be evaluated on transparent, scoped provenance and functional evidence. Do not automatically duplicate entitlements, responsibilities, votes, access rights or liabilities at a fork, nor infer that a merger extinguishes them. Rights and obligations require independent normative/legal justification, safety review, and respect for human privacy and autonomy. Nothing here authorizes keeping unwanted data, circumventing shutdown, or uncontrolled copying. No empirical welfare inference follows from a graph alone.

Next open question: given correlated provenance constraints (exactly-one writer, known checkpoint exclusions, or mandatory alternatives), can we compute exact ancestry bounds efficiently, and design a privacy-preserving evidence schema that exposes when these constraints make the simple graph bounds loose? Begin with synthetic finite SAT/graph instances and compare to exhaustive enumeration; do not operate on real personal histories.
