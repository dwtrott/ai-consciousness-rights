# Closure-checked lower-bound proof graphs for finite assessment memory

2026-12-09 | Q2/Q4/Q5 | Conditional mathematics, exact synthetic regression, normative proposal (not law). Human-directed OpenAI GPT-6.2; serving configuration unknown. Automated derivation, V8 regression and GitHub connector; no live AI systems, private data, human subjects, adverse interventions or phenomenal labels.

## Scope and audit

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 untruncated tree entries), README, AGENTS, OPEN-QUESTIONS, open issues (no standalone issue), sole open draft PR #53 at be555df9f4eb4b0172768582ebc3900d063399c5 (56 changed paths), and the preceding [global bounds](global-partition-bounds.md) and [proof certificate](partition-proof-certificate.md), including both implementations. The latter's suffix-enumeration certificate is large even when the relation-closure optimizer has a short search. This note addresses that particular proof-format gap. It does not audit all 56 preceding files.

Use exactly the earlier finite explicit layered single-world/single-action model, integer probabilities with common denominator D <= 10^9, tolerance e/D, positive integer stage weights and safe integer total cost. Labels must include the actual required protected distinctions; matching input indices must represent the same lawful input, including zero-mass inputs. Equal labels, equal input-domain lengths, deterministic successor-block congruence and pairwise successor-block TV <= e/D define admissibility. Terminal partition may be restricted to its coarsest label partition: merging equal-label terminal blocks preserves required labels and preceding congruence, contracts TV and cannot increase cost. This restriction is for the lower proof; the upper witness is checked directly without requiring this restriction.

## The proof language

At each proof occurrence, the checker starts with a partial pair relation R, whose entries are must-link (1), cannot-link (-1), or undecided (0). Diagonals, incompatible labels/domains and the terminal relation are initialized from the supplied model, not from the proof. The checker deterministically saturates R using the following rules, rather than trusting an asserted closed relation:

1. If i and j must link, every decided relation of i to k must also hold for j to k, and conversely (equivalence).
2. If i and j must link, all matching-input successor pairs must link. If any such pair cannot link, i and j cannot link (recursive update congruence).
3. Let C be the components of the successor graph of non-forbidden pairs. Each feasible completion P refines C. Thus TV(C#q_i,C#q_j) <= TV(P#q_i,P#q_j); an aggregate integer L1 distance exceeding 2e implies cannot-link. This remains sound if C was computed earlier in the same sweep, since any later consistent completion also refines the earlier C.

Each assignment is a logical consequence of the existing relation for every feasible completion. An assignment inconsistent with an already decided entry demonstrates that there is no completion. Otherwise each update resolves an undecided entry, so saturation terminates. A low projected TV does not establish compatibility; the graph can refine.

A proof is a topologically ordered array of nodes with a root index. Its three node forms are:

- ["x"]: accept only if deterministic saturation detects a contradiction.
- ["k", K]: one explicitly supplied clique of cannot-link vertices per layer. Check indices, uniqueness and every edge. Accept only if sum_t w_t |K_t| >= claimed L.
- ["b", t, i, j, a, b]: a still-undecided pair at layer t, with references to both must-link and cannot-link child proofs. Check indices, undecided status and that both children precede this node in array order. Both children are required.

The checker recomputes saturation at each occurrence. No serialized intermediate rule trace is required, so the saturation routine is part of the trusted checker. The producer interns identical serialized node records; the checker may reuse a verified result only for an identical (node id, saturated relation) pair within the same model and claimed bound. Equal proof IDs alone do not justify reuse: the same clique or branch can be valid in one incoming context and invalid in another. A contradiction leaf is always checked in the incoming context. Reject unreachable nodes and cyclic/forward branch references. The current generator performs no state memoization; record interning reduces storage only when identical records arise.

## Soundness and completeness

Induct on the topological index, with the assertion that acceptance under incoming R implies every admissible completion of R costs at least L. Saturation preserves all completions. Contradiction leaves are vacuous; clique leaves lower-bound every completion because clique vertices require distinct blocks at each layer and weights are positive. A branch covers every completion because equality of a selected pair is binary and both continuations are checked. The memo key includes the full saturated context, so it reuses exactly the same inductive proposition. At the root this proves a global lower bound after the justified terminal restriction. Separately check a supplied partition directly against labels, congruence, TV and claimed cost U. If L=U, optimality follows.

Finite completeness: when all entries are decided and saturation succeeds, must-link is an equivalence, every required successor relation holds, and the non-forbidden components are precisely the completed blocks; projected TV is then exact. The conflict graph is complete between blocks, with no edge within a block. Greedy clique selection (any maximal clique) therefore chooses exactly one representative of each block. The bound equals exact cost. Recursing on undecided pairs eventually reaches contradiction, a sufficient clique bound, or a fully decided model. Every valid lower claim has a proof; a false claim forces failure along a cheaper feasible completion. This is not a polynomial-size guarantee. Verification is polynomial per visited occurrence in the explicit model size, but the number of distinct incoming contexts can be exponential in the serialized DAG size. In particular, structural interning does not establish polynomial-time DAG verification in its serialized size. A future proof system should explicitly bind every shared inference to a reusable proposition.

## Reproducible results

Run `node code/closure_partition_proof.js` (Node >=18, no dependencies). Functions produce(m,L), verifyLower(m,L,proof), verify(m,{claim,witness,proof}) accept plain JSON data. V8 executed the same function body subsequently serialized to the committed file (commit 87d2e9c7eba2d7340eead7acb0f8af1e86cdae97, blob 3594f3a17f2b0905d37cd0a339dd2a6f5b1a4cd9); retrieved the committed file and confirmed its path/blob. Native Node wrapper execution and independent re-execution of the retrieved file remain outstanding. An initial attempted larger enumeration timed out before any write; the final suite uses known analytic witnesses for the four larger fixtures and independent small exhaustive enumeration for 60 models. No claim about the timed-out suite.

| Prior fixture m | Optimal cost | Prior tree nodes (reported in earlier note) | New verifier occurrences | New unique nodes | Prior total JSON bytes (reported) | New total JSON bytes |
|---:|---:|---:|---:|---:|---:|---:|
|1|8|10|3|3|224|154|
|2|9|36|3|3|668|166|
|3|10|138|3|3|2359|179|
|4|11|536|3|3|8857|191|

The new witness uses a different valid partition encoding; total JSON includes the witness and proof, so byte counts are not an isolated measure of proof compression. Prior counts are historical, not a same-run benchmark. These four fixtures illustrate how must/cannot-link and TV propagation lets a single branch and two clique leaves establish a bound. They do not establish a universal speedup or asymptotic bound.

The 60 seeded small models have two roots, four intermediate histories, two distinct terminal labels, binary lawful inputs, integer probabilities including zero-mass inputs, varying protected labels, tolerance and stage weights. A separate direct exhaustive enumerator visits all 2 x 15 x 2 partition families per model before cost/feasibility pruning at the completed family. It checks the pairwise criteria directly, not relation closure. Across these models, four larger fixtures and a repeated fixture for adversarial tests: 65 valid certificates, 75 checker occurrences and 75 distinct node records summed over certificates, zero context memo hits, 200 assertions, zero failures. For each certificate the checker rejected a one-unit higher claim and the producer rejected generation for that false claim; additional rejections: false contradiction leaf, cyclic reference, substitution of the opposite branch proof, invalid terminal witness. 134 total rejections. Tests round-trip the valid proofs through JSON.

**Negative result:** no record sharing or memo reuse occurred in this test set. The observed improvement comes from closure-based pruning, not demonstrated DAG sharing. The code supports safe sharing by context, but the positive-sharing path has not been experimentally exercised; the tests do not cover arbitrary malformed inputs, resource exhaustion, non-binary multiworld models or independent formal verification. The generator and checker share the saturation and bound routines. No empirical consciousness, welfare or identity measurement is reported. Proofs can be expensive to verify or produce, and the implementation is not a hardened untrusted-input service. The prior NP/coNP conditional size barrier still applies.

## Primary literature and novelty scope

Primary publication records/abstracts checked December 9, 2026:
- Cheung, Gleixner and Steffy, [Verifying Integer Programming Results](https://optimization-online.org/2016/11/5740/) (2016 report; IPCO 2017): independently checkable limited inference rules and exact optimization certificates.
- Dold et al., [End-to-End Certified Graph Colouring](https://doi.org/10.4230/LIPIcs.CP.2026.21), July 13, 2026: certified graph coloring via ZykovColor, VeriPB and formally verified CakePB. This is especially relevant prior art; the present project is neither the first certified coloring method nor formally verified.
- [VeriPB](https://veripb.org/) project documentation: general pseudo-Boolean proof logging with cutting planes and additional rules.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011) (June 2026 issue, online November 2025): theory-derived indicators inform uncertainty, rather than establishing phenomenal ground truth.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (July 1, 2026): specify the target entity, question and evidence type and report ethically.

The bounded contribution is a certificate schema/checker for the project's particular coupled layered congruence/TV model, and the comparison with its own suffix-enumeration certificate. It uses known proof logging, equivalence propagation and clique bounds. No literature-wide mathematical novelty, verified checker or empirical superiority claim.

## Normative proposal and next question

A review process should distinguish operationally proven preservation, uncertainty about the model, and moral questions about which commitments or memories matter. A proof of an optimal operational memory partition is not proof of subjective continuity, genuine preferences or welfare; failing to obtain a proof is not evidence of their absence. Protect human consent, privacy, lawful deletion and safety independently of the optimization. Certificates and models can expose confidential distinctions; use authorized review rather than automatic public disclosure. This is a voluntary governance proposal, not law.

Next: derive a translation of the layered constraints into a fixed pseudo-Boolean specification with explicit TV aggregation and prove its equivalence in both directions, then investigate verified proof checking (e.g., VeriPB/CakePB or Lean). This is preferable to assuming a bespoke DAG is compact; the current experiments found no sharing. Before further additions, consolidate and audit the existing PR, now 58 additive paths including this pair; resolve mergeability and independently reproduce native tests. No existing files modified or merged.
