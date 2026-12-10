# Named-input semantic adapter for certified memory partitions

2026-12-09 | Q2/Q4/Q5 | Conditional mathematics; synthetic software regression; proposed governance practice, not law. Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated derivation, V8 execution, web literature retrieval and GitHub connector. No live AI systems, human participants, private data or distress interventions.

## Scope and contribution

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete untruncated 126-entry tree, AGENTS, README/charter, OPEN-QUESTIONS, issue and PR collections (no standalone open issues, sole open draft PR #53). Prior head f57fc5fcfbd56a24015d29b232b60e7bd62617fd contained 62 additive files. Read the preceding [external audit](partition-pb-external-audit.md) and [PB encoder](../code/partition_pb_encoding.js). This implements the audit's proposed ingestion contract rather than another optimizer variant. Existing files are unchanged.

## Specification and theorem

For every history h, let l(h) be its required label, A(h) its nonempty finite set of lawful inputs (empty at the terminal layer), g(h,a) its successor for input a and p(h,a) its nonnegative integer mass, summing to D. Each input has a versioned identifier (id,version), with a fixed injective mapping from semantic inputs to these pairs within the declared context. A separately approved manifest specifies the context, ordered history identifiers, required labels, exact domains and expected provenance references. The adapter rejects disagreements. Provenance references need not match across distinct histories; they are evidence references, not the semantic input identity. A context must define stable meanings across all layers; if semantics change, use a different version.

For histories i,j in one block of a candidate partition, require equality of l and A, equality of successor blocks for every common input (including lawful inputs of zero probability), and total variation between block-aggregated successor laws at most e/D. The cost is the weighted count of blocks, as in the earlier formulation.

Define k(a) = JSON.stringify([id,version]). Sort keys lexically, and encode the new required label as JSON.stringify([l, sortedKeys]). Arrange successor and mass arrays using precisely the same ordering.

**Theorem (conditional semantic equivalence).** For any valid named model and accepted manifest, a partition family is feasible in the named model iff it is feasible in the positional model obtained by the adapter; costs are identical. Furthermore, independent permutations of the input arrays (not of history indices) leave the emitted PB formulation byte-identical.

Proof: serialization of arrays of strings is injective on these tuples, as witnessed by parsing. Therefore encoded labels agree iff required labels and named domains agree. For equal domains, sorting puts the unique occurrence of each name in the same position; the positional successor equality checks are exactly the named checks. Aggregating the same masses into the same successor blocks is invariant under summation order; the TV bound is unchanged. At terminal layers the domain is empty. These arguments establish both implications for each block and hence all layers. The block count and weights do not change. Canonical ordering also leaves all translated arrays and labels equal under input-list permutation; the unchanged deterministic encoder thus emits identical text. Combining with the preceding conditional PB equivalence theorem gives feasibility and cost preservation through the encoding. This is an ordinary proof, not a Lean theorem, and does not independently reprove the prior encoder's full Boolean-assignment theorem.

## Implementation and regression

Run from repo root: `node code/named_partition_adapter.js`. Requires Node and the existing JS encoder. No external dependencies, networks or real records. Test inputs and manifest fixtures are deliberately synthetic. The independent named feasibility predicate matches unsorted inputs by pair equality and computes L1 over successor block masses without consulting the positional predicate. All candidate partitions in each fixture are enumerated; each generated Boolean witness is compared to the original encoder's constraints; feasible ones decode to admissible named partitions. This tests the adapter plus the existing witness construction, not all possible auxiliary Boolean assignments or external solver optimality.

V8 execution used the fetched original encoder at the preceding head and the new adapter's exact function body (not native Node's module wrapper). Results:

| Metric | Count |
|---|---:|
| Model evaluations (includes permutations and paired fixtures) | 169 |
| Enumerated partition families (with repeats across models) | 6,564 |
| Byte-identical OPB permutation comparisons | 100 |
| Malformed/mismatched input mutations rejected | 17 |
| Assertions | 13,630 |
| Failures | 0 |

The 36 pairwise permutations of a three-input fixture are exhaustive; the additional 64 compare reversal in seeded three-layer fixtures. Mutations include duplicate input or history identifiers, wrong domain/version/context/label/provenance, missing provenance, absent manifest rows, invalid successors and probabilities, and nonempty terminal domains. The previous external audit's failure mode is repaired in this adapter: identical named domains retain optimum 8 regardless of ordering; changing even a zero-mass lawful input or its version raises the optimum to 10 in the specified two-layer fixture. Different approved provenance references alone leave optimum 8.

## Negative result and trust boundary

A matching false manifest and false record are accepted: in the fixture, changing the named domain and regenerating the manifest makes the cost 10 rather than the original 8. The adapter cannot distinguish that pair from a genuinely changed approved domain. Matching the manifest is not authenticating the manifest. The test explicitly records acceptance rather than silently treating the false input as detected. The manifest also does not attest successors, probabilities, model parameters or the scientific relevance of a label. Context is a matched token, not a cryptographic binding. Whole-record versioning, separately authenticated provenance, full model binding, explicit revocation and access-control checks are outside this implementation. The history ordering is assumed fixed. This is an in-memory JSON-like record adapter, not a hardened untrusted JSON parser or authorization system; duplicate JSON object keys before parsing, resource exhaustion, arbitrary JS objects and adversarial runtime mutation are not covered. No signatures, real identities or personal data should be put in the example fields. Named domains themselves can leak sensitive metadata, so OPB artifacts, labels and validation logs need purpose-specific access approval.

## Literature and interpretation

Primary sources checked December 9, 2026:
- [W3C PROV-DM](https://www.w3.org/TR/prov-dm/) (2013): a domain-independent provenance data model; recording lineage can support trust assessments but is not itself independent authentication. This adapter does not implement PROV.
- [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785.html) (2020): established deterministic JSON canonicalization for repeatable operations. Our restricted tuple sorting is not a general JCS implementation.
- [Dold et al., End-to-End Certified Graph Colouring](https://drops.dagstuhl.de/storage/00lipics/lipics-vol379-cp2026/html/LIPIcs.CP.2026.21/LIPIcs.CP.2026.21.html) (2026): proof logging and verified checking for graph coloring; supports separating a correct encoding from the optimizer.
- [Butlin et al., Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011) (2026 issue; online 2025): theory-derived indicators inform uncertain assessments, not definitive labels.
- [Long et al., Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (July 1, 2026): explicitly specify entity, evidence and question and conduct transparent, ethical research.

Canonical sorting, provenance validation and certified translations are established techniques. The bounded contribution is a named-domain adapter and exact regression for this particular project's existing positional encoder, not a novelty claim in those broader fields.

Normative proposal: before asserting that a memory replacement preserves an existing commitment or preference record, independently validate the versions and operational meanings of the inputs and the authorization governing them. A failed semantic check calls for correction or abstention from the preservation claim, not unrestricted retention or bypass of lawful deletion. Even successful operational preservation does not establish subjective identity, welfare, agency or consciousness. No self-report is used as proof. No legal right is claimed.

Next: construct an independently authorized, versioned manifest binding *all* scientific and operational parameters to a specified context and design a privacy-conscious verifier that checks evidence for such bindings. Investigate how to handle ambiguous or conflicting cross-version semantic mappings without silently permitting mergers. Consolidate the assurance chain in PR #53 before extending the optimization objective. Native Node execution of the new wrapper, full parser/security audit, formal verification, real-world validation and independent review remain outstanding.
