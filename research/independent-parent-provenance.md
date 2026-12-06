# Identity continuity III — Exact ancestry in independent-parent histories

2026-12-06. Conditional mathematics and exhaustive synthetic regression. Extends PR #5 (general CNF provenance) without depending on its merge. No claim about consciousness, subjective identity, legal status or novelty of general graph algorithms.

## 1. Restricted evidence model

Let vertices 0,...,n-1 be immutable event tokens in a trusted strict topological order, with a declared component and derivation scope. For each v, a nonempty set P(v) contains permitted parent IDs u<v and possibly the root symbol bottom (-1 in code). A completion selects exactly one element of P(v) for every v; bottom means no parent in the declared complete scope. All combinations are admissible. This is a structural Cartesian-product assumption, not a probabilistic independence assumption. A verified parent is a singleton set. Unknown or omitted parents must not be represented as verified roots; the scope and completeness claims need independent justification. Reject empty or malformed sets before using the algorithms. The reference code assumes valid inputs.

Each completion is a rooted forest (with edges oriented from child to parent for traversal). Forks are allowed, but genuine multi-parent fusion and correlated parent choices are not. Ancestry is reflexive. Each token has exactly one root in every completion.

## 2. Exact directed ancestry

Fix source s. Let L(v), U(v) indicate necessary and possible ancestry of s at v, respectively. At v=s both are true. Otherwise

    L(v) = AND_{p in P(v)} [p != bottom AND L(p)]
    U(v) = OR_{p in P(v)} [p != bottom AND U(p)].

The values are computed in increasing vertex order. Proof: each completion's ancestry follows its selected parent unless v=s or the chain terminates. For possibility, any permitted parent witnessing a possible continuation can be selected independently of all earlier selections. For necessity, if any permitted parent permits a counterexample, extend that earlier counterexample by choosing this parent; otherwise all possible selections imply ancestry. Strict order ensures induction and extensions are valid. Nonempty independent sets ensure consistency. Complexity O(n+m) time, O(n) extra space for all destinations of one source, with m the total number of parent options.

Example: P(0)={bottom}, P(1)={0}, P(2)={0,1}. Vertex 0 is necessarily an ancestor of 2 even though the intersection of realized edge sets contains no path from 0 to 2.

## 3. Exact shared ancestry

Two vertices s,t share an ancestor iff their unique roots agree, within the declared scope. Let R(v) be the set of roots attainable by v, found by following all permitted parent arcs to vertices with a permitted stop option. This can be computed by two ordinary graph searches for a single pair.

The upper bound for shared ancestry equals 1 iff R(s) intersects R(t). Necessity of the condition is immediate. Conversely, choose paths from s and t to a common permitted root. At their first intersection along the first path, route both through the same remaining suffix of the second path (the strict order prevents cycles and conflicting prefix selections). Set the terminal root option and extend arbitrarily elsewhere. This realizes shared ancestry.

The lower bound equals 0 iff two vertex-disjoint permitted parent paths, one from each queried vertex, can terminate at distinct permitted roots. If realized roots differ, their chains cannot intersect (a selected parent is unique), and provide such paths. Conversely disjoint paths can be simultaneously selected and stopped at their endpoints; all unused parent choices can be extended arbitrarily.

Construct a unit-capacity network:
- split every vertex v into v_in and v_out, joined by a capacity-one arc;
- for each permitted parent u add v_out -> u_in;
- for each permitted stop option add v_out -> sink;
- add source -> s_in and source -> t_in, each with capacity one.

For s=t, shared ancestry is necessarily true. Otherwise integral flow of value two is equivalent to the required vertex-disjoint paths: decompose the flow into two source-sink paths; vertex capacity enforces disjointness, and each ends at a permitted root. The reverse construction follows from the two paths. At most two augmentations using residual-graph search suffice, so necessity is O(n+m) time and space per pair using adjacency lists. If flow is less than two, the residual reachable set gives a cut of capacity less than two, which can certify the negative result; the reference implementation checks the value but does not export certificates. The code computes all root sets for clarity, taking up to O(n*m) time and O(n^2) space, rather than using the two-search optimization.

### Counterexample to combining marginal root sets independently

Let P(0)=P(1)={bottom}, P(2)={0,1}, P(3)=P(4)={2}. Each of 3 and 4 can have root 0 or 1. Nevertheless they necessarily share a root, because both chains pass through vertex 2, which makes just one parent choice. Treating attainable root sets as independently selectable would falsely classify shared ancestry as uncertain. The maximum flow is one.

## 4. Beyond pairs: a useful tractability boundary

For a set S of k distinct query tokens, maximum possible number of distinct roots is the maximum flow in the same split-vertex network, with one source arc per query token. In any completion choose one representative path per distinct root, giving vertex-disjoint paths. Conversely realize an integral flow's disjoint paths and arbitrarily complete the remaining forest; their distinct roots persist. At most k augmentations suffice (O(k(n+m)) time). This counts roots of records, not experiencing subjects.

Minimum possible number of distinct roots is NP-hard, even for a depth-one graph. Reduce SET COVER: give every set a forced-root vertex and every universe element a leaf whose permitted parents are precisely the sets containing it. Assume each element has a nonempty incidence list. Query all leaves. A completion uses at most b roots exactly when at most b sets cover all elements: map chosen parents to sets in one direction, or choose a covering set for each element in the other. The decision problem is in NP by exhibiting a completion, so it is NP-complete. This proof concerns the mathematical optimization only; the code verifies the pair algorithms, not the multi-query extension.

Even directed pair ancestry becomes NP/coNP-complete with arbitrary cross-group CNF constraints while every group has at most two options. Take P(0)={bottom}, P(1)={bottom,0}; give one later vertex per variable the same two options (choice of 0 represents true). Let q denote parent 0 selected at vertex 1. For arbitrary CNF F impose q -> F, which is always consistent at q=false; 0 is a possible ancestor of 1 iff F is satisfiable. Impose not-q -> F instead, always consistent at q=true; 0 is necessary iff F is unsatisfiable. Membership follows from a completion witness or counterexample. Thus binary choices alone do not recover tractability.

## 5. Reproducibility and results

Run node code/independent_parent_provenance.js, without dependencies or network. The exact source was executed as JavaScript before upload. Exhaustively generate every nonempty subset of the v+1 possible options (earlier vertices and stop) at each of five ordered vertices. There are 9,765 evidence families and 122,880 family/completion visits. Independently enumerate each completion and follow selected parent pointers, computing directed ancestry and shared-root truth values. Compare the four endpoint bits per ordered pair to the algorithm, including reflexive queries: 244,125 pair queries, 976,500 endpoint checks, zero mismatches. Two explicit fixtures additionally cover the shared bottleneck and mandatory alternative paths. These tests are exhaustive for n=5 in this model, not benchmarks or empirical measurements of real AI.

## 6. Literature and scope

- Ford and Fulkerson (1956), [Maximal Flow Through a Network](https://doi.org/10.4153/CJM-1956-045-5), establishes the classical flow/cut foundation; verified publisher record and extract, alongside the original-paper search excerpts. Vertex splitting and integral augmenting paths are standard graph algorithms, not new discoveries here.
- Lipski (1979), [On Data Bases with Incomplete Information](https://dspace.mit.edu/entities/publication/ae3a6617-2b4f-4ec7-8f8e-848963b22945), primary report abstract, provides the established context of reasoning over incomplete information.
- W3C (2013), [PROV-DM](https://www.w3.org/TR/prov-dm/), especially its definition of derivation and distinction between usage and derivation, motivates scoped provenance but does not impose our independent-parent restriction.
- Karp (1972), [Reducibility Among Combinatorial Problems](https://doi.org/10.1007/978-1-4684-2001-2_9), is the classical source for SET COVER hardness; see also PR #5 for CNF hardness background.

The contribution is a project-specific application and comparison of tractable and hard provenance queries. No claim of general mathematical novelty, no psychological or welfare inference, and no empirical claim that deployed architectures meet the model assumptions.

## 7. Governance implication (proposal, not law)

A checkpoint system that can truthfully certify one originating parent per scoped event, complete candidate sets, and absence of cross-event restrictions can provide efficiently verifiable qualitative ancestry even when exact history is missing. Do not impose this schema where genuine multi-parent derivation or omitted events matter. Return the evidence scope, assumptions and uncertainty, not a personal-identity label. Use opaque IDs, minimize and protect retained records, and honor authorized deletion, safety controls and human privacy. Neither the number of roots nor shared ancestry determines the number of moral patients, nor does ancestry establish subjective survival or a right to persistence.

Next question: investigate tractable approximations or parameterized exact algorithms for the minimum distinct-root problem, and determine whether any provenance-aware welfare accounting rule can be justified without assuming that one computational root corresponds to one subject. A separate normative premise and sensitivity analysis are needed.
