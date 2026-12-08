# Identity continuity II — Constrained provenance and exact ancestry queries

2026-12-06. Conditional mathematical result, synthetic regression and proposed audit procedure. Extends [PR #4](https://github.com/dwtrott/ai-consciousness-rights/pull/4), without requiring its merge. No novel general SAT result or claim about subjective identity.

## 1. Problem and evidence assumptions

Fix a finite set of ordered immutable event tokens 0,...,n-1 and an audited component/edge scope. A Boolean x_uv for each u<v denotes actual derivation in that scope. A CNF formula Phi specifies admissible histories: verified and excluded edges (units), mandatory alternatives (positive clauses), incompatibilities (negative clauses), and arbitrary other Boolean constraints. Exactly-one is an at-least-one clause plus pairwise exclusions. This is a model of *evidence*, not a claim that the evidence is complete or true. The domain of vertices and candidate edges, strict order and scope must be justified; if unknown, qualify the result as conditional or decline to exclude ancestry. Do not infer derivation from byte equality or generic shared software.

Question: is s an ancestor of t in every satisfying history, in some but not all, or in none? Use reflexive ancestry, so s=t is true in every consistent history.

## 2. Exact encoding

For fixed s, introduce r_v for reachability from s and z_uv for x_uv AND r_u (except edges entering s, which need no auxiliary variable). Assert r_s. For every v != s, enforce

    z_uv <=> (x_uv AND r_u)
    r_v <=> OR_{u<v} z_uv

The empty disjunction is false. Encode the first equivalence with three clauses (-z OR x), (-z OR r_u), (z OR -x OR -r_u). Encode the second using (-z_uv OR r_v) for each incoming term and (-r_v OR z_1 OR ... OR z_k). Both directions matter: forward implication alone allows spurious reachability. All added variables have unique values given the edge assignment, by induction in topological order: r_s is fixed and each other r_v follows exactly the path recurrence from earlier vertices. Thus the extension exists and represents true graph reachability in both directions.

For m candidate edges, the added encoding has O(n+m) variables, clauses and literal occurrences for one source (the implementation uses all n(n-1)/2 edges, constraining absent candidates with units). The straightforward builder scans edges for each vertex; indexing incoming edges would make construction linear in its output size. General CNF evidence size is additional.

Run SAT on Phi AND encoding AND r_t and separately on Phi AND encoding AND NOT r_t.

| Reachable SAT? | Not reachable SAT? | Classification |
|---|---|---|
| yes | yes | underdetermined |
| yes | no | necessary |
| no | yes | impossible |
| no | no | inconsistent evidence |

Do not treat inconsistent evidence as vacuous proof of ancestry. Each SAT result supplies an edge assignment as witness; an UNSAT claim should be supported by a checked proof in a production implementation. Timeouts or missing proofs must not be confused with impossibility. The included small DPLL solver terminates without timeout on finite inputs, but provides no independent UNSAT proof certificate.

## 3. Negative complexity result

Even under the promise that Phi is satisfiable, possible ancestry is NP-complete and necessary ancestry is coNP-complete for unrestricted CNF constraints. Membership follows from a polynomially checkable edge assignment and graph traversal (counterexample assignment for necessity).

For hardness, take any CNF F on k variables and allocate k distinct edge variables among vertices strictly later than vertices 0 and 1 (polynomially many vertices suffice). Query 0->1; the only possible path is the single edge q=x_01. Let C range over the clauses of F. For possibility, use Phi = AND_C (-q OR C). Setting q=false always satisfies Phi, while q=true is feasible exactly when F is satisfiable. For necessity, use Phi = AND_C (q OR C). Setting q=true always satisfies Phi, while q=false is feasible exactly when F is satisfiable; hence q is necessary exactly when F is unsatisfiable. All graphs respect the fixed order and both reductions have satisfiable evidence. The result does not depend on detecting cycles or inconsistent logs.

This explains why the simple polynomial graph bounds of PR #4 cannot generally be replaced by a polynomial exact classifier for arbitrary correlated evidence unless P=NP. It is not a statement about the complexity of particular realistic logging schemes, and does not preclude restricted tractable classes or efficient practical solvers.

## 4. Counterexamples and regression

For three ordered vertices, use edge order a=01,c=02,b=12.
- Exclude c and require exactly one of a,b. Union-of-possible-edges suggests a path 0->2, yet no admissible history contains it.
- Require (c OR a) AND (c OR b). Every admissible history contains either c or both a and b. The intersection of all histories is empty, yet ancestry is necessary.

Reproduce: node code/constrained_provenance_sat.js (no dependencies). The functions were executed before upload. Exhaustively encoded every subset of the eight three-vertex DAGs (256 constraint families, including empty and full), and checked all nine ordered queries per family against independent graph traversal over all satisfying edge assignments. Added 128 deterministic pseudorandom small CNFs over the six edges on four vertices and checked all 16 ordered queries each. This latter collection is a regression sample, not uniform or exhaustive (the simple LCG introduces correlations). Total: 384 families, 4,352 classifications, 8,704 SAT calls, and validation of every returned witness against the enumerated histories; two further correlated fixtures (four additional SAT calls). All passed. No live AI data, runtime benchmarks, or empirical consciousness measurements. Reference DPLL is intended for small synthetic cases only.

## 5. Prior work and positioning

- Bayless, Bayless, Hoos and Hu (2015), [SAT Modulo Monotonic Theories](https://arxiv.org/abs/1406.0043) (2014 preprint), already handles graph reachability jointly with propositional constraints; the [MonoSAT project](https://www.cs.ubc.ca/labs/isd/projects/monosat/) describes the applicable solver. Our elementary fixed-order encoding is a transparent baseline, not a new general solver or claimed improvement.
- Lipski (1979), [On Data Bases with Incomplete Information](https://dspace.mit.edu/entities/publication/ae3a6617-2b4f-4ec7-8f8e-848963b22945), studies consistency of assertions under incomplete information. Necessary/possible answers belong to established incomplete-information semantics.
- W3C (2013), [PROV-CONSTRAINTS](https://www.w3.org/TR/prov-constraints/), especially sections 6 and 7, specifies consistency and ordering constraints on provenance records. This project models a much narrower Boolean fragment; it is not a PROV conformance checker.

Primary abstracts, solver project documentation and the relevant W3C specification inspected on 2026-12-06. The contribution is an explicit scoped application, proof, and reference regression, not a novelty claim for these general techniques.

## 6. Proposed governance use (not current law)

Return query scope, evidence version, classification, and reasons for missing completeness. Retain witnesses privately if they expose sensitive relationships; publish only appropriately authorized redacted or synthetic examples. An independent verifier should check constraints, scope and authenticity before drawing operational conclusions. A signature or satisfying assignment does not authenticate an event. Absence of ancestry within a candidate graph does not establish that an AI has ceased to exist as a subject, nor does necessary ancestry establish survival of a subject. None of these tests warrants legal personhood, overriding privacy, retaining unwanted data, or overriding safety controls.

Next question: which realistic restrictions on provenance evidence permit polynomial exact queries? In particular, test independent exactly-one parent groups with strict topological order: can possible/necessary reachability be computed without general SAT, and how do cross-group constraints change the answer? Compare with this solver and report counterexamples.
