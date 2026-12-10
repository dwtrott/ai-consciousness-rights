# Native and external-solver audit of layered memory partition encodings

2026-12-09 | Q2/Q4/Q5 | Conditional mathematics, synthetic software testing, normative proposal (not law). Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated derivation, native Node/Python execution, primary-source web retrieval and GitHub connector. No live AI subjects, human participants, private information or distress interventions.

## Scope and provenance

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (untruncated 126-entry tree), AGENTS, charter, open questions, no open standalone issues and sole draft PR #53 (60 additive paths, head 717b9367b31fac86581c99a6ac971580d18fe7e2, mergeable at inspection). Read the complete preceding [PB translation](partition-pb-encoding.md) and [encoder](../code/partition_pb_encoding.js). This is a focused independent implementation audit, not another extension of the optimization objective.

The original JS encoder was reconstructed in a local isolated runtime; git hash-object produced b96adea1bf8d98c51949670fb86618f2e45f52e4, identical to the GitHub blob at the inspected head. Native Node v22.16.0 executed the original program, reproducing all 7,751 assertions, 76 models and 4,096 full Boolean assignments. This removes the prior native-execution caveat for that particular file only.

The new Python audit was executed with Python 3.13.5, Node 22.16.0, SciPy 1.17.0. Its local Git blob f901b09611b0c1fa62554e8e278ce073b9dfe9d7 matches the committed/retrieved blob at 36d5da8e4a6a2bf5aab7b6675e3f4bac84b87963. No changes to the encoder were made.

## External cross-check

Reproduce from the repository root:

    node code/partition_pb_encoding.js
    python code/partition_pb_external_audit.py

Requires Node >=18, NumPy, SciPy >=1.9. Do not use python -O (which disables assertions). No network or private data required. The Python program asks native Node to serialize the model to OPB, parses the actual text using an independently written strict subset parser, then passes the coefficients to SciPy's HiGHS MILP solver. It uses the JS representative-variable indices as metadata but does not call JS feasibility, witness, decoder or evaluation helpers. An independently written exact partition enumerator and feasibility predicate provide reference optima. The solver's rounded binary witness is checked against every serialized inequality with Python integers, decoded and checked against the original specification and cost. For integer optimum U, a second solver call adds the inequality -c*x >= 1-U. The solver must report infeasibility.

| Audit | Result |
|---|---:|
| New synthetic models (4 fixed, 48 seeded random) | 52 |
| Enumerated partition families | 2,416 |
| HiGHS optima matching exact enumeration | 52/52 |
| Exact integer checks of solver witnesses and decoded costs | 52/52 |
| HiGHS reports objective <= U-1 infeasible | 52/52 |
| Small objective-cut refutations generated and checked with exact arithmetic | 4/4 |
| Invalid proof mutations rejected | 16/16 |

HiGHS is a numerical solver, not a proof-logging solver in this workflow. Its infeasibility status alone does not constitute a checked proof. No external general OPB parser, VeriPB, CakePB, or Lean was available; public GitHub access from the native environment failed DNS resolution. The strict parser covers only the emitter's signed-integer, positive-variable, >= subset; no claim of general OPB compliance. No numerical stress tests of very large coefficients, runtime scaling, or full independent human replication were undertaken. The exact baseline independently enumerates partition families, not all possible auxiliary Boolean choices except the previous encoder's four tiny cases.

## Exact objective-cut refutation

For a row a*x >= b and binary variables, fix a prefix x_1,...,x_k. Its maximum possible left side is

    M(a,prefix) = sum_{i<=k} a_i*x_i + sum_{i>k} max(0,a_i).

If M < b, no completion can satisfy that row. A proof leaf cites a row index and a checker recomputes this upper bound. An internal node branches on the next variable, with exactly two checked children corresponding to 0 and 1. By induction on remaining variables, a checked tree proves that no satisfying completion exists. For an unsatisfiable finite binary formula there is such a tree: enumerate to full assignments and cite a violated row at each leaf, optionally pruning earlier. The integer upper-bound witness and a checked refutation of the cost cut jointly establish optimality for that formula. This ordinary mathematical proof and independent Python checker are not formally verified or a VeriPB proof. The generator and checker share parser and dot-product helpers; their maximum calculations are expressed separately. Complexity can be exponential; the certificate is relative to the supplied formula, not the scientific meaning of the inputs.

| Terminal labels | TV tolerance | Exact optimum | Proof nodes |
|---|---:|---:|---:|
| Distinct | 0 | 10 | 33 |
| Equal | 0 | 5 | 39 |
| Distinct | 1 | 8 | 31 |
| Equal | 1 | 5 | 39 |

The 142 proof nodes are generated reproducibly rather than stored separately. For each proof, the checker rejects a negative row index, a one-child branch, a false root contradiction and replay against the weakened bound objective <= U. These 16 mutation checks are a bounded regression, not a security audit. Exact refutations were limited to the four ten-variable fixtures.

## Negative result: verification cannot repair semantic input misalignment

The current encoder's stated precondition is that identical input indices identify identical lawful inputs. It validates the lengths of lists, not input identities. This is not a counterexample to its conditional theorem; it is a fail-open interface risk when the precondition is not established. For two histories and two protected terminal labels with weights (2,3), consider zero TV tolerance. History A has named lawful input order (u,v), successor list (0,1), and masses (1,0). History B has order (v,u), successor list (1,0), and masses (0,1). These specify identical named-input behavior. Passing the arrays directly to the positional encoder yields an optimum of 10; aligning both lists by the same named order yields the correct optimum 8. Both formulas are solved correctly, but only the aligned one expresses the intended specification.

Conversely, two histories can have equal-length, entirely disjoint lawful input sets but identical positional successor lists and masses. If the original label is the same, the positional model permits a merge of cost 8; distinguishing the lawful domains in required labels raises the optimum to 10, as required by strict domain preservation. This is a synthetic operational example, not a claim about subjective continuity.

A proposed ingestion contract: require stable, versioned input identifiers; reject duplicates and missing provenance; sort identifiers canonically within each history, applying the same permutation to the successor and probability arrays; encode the full ordered identifier tuple alongside each required nonterminal label using an unambiguous tuple serialization. Preserve zero-probability lawful inputs. Under a fixed, injective identifier-to-lawful-input mapping, two encoded labels agree iff the original labels and named domains agree; sorting then aligns each input by identity. This gives a reduction from the strict named-domain model to the positional model, preserving all constraints and cost. This contract is derived but not implemented or verified against real action schemas in this contribution. Named identifiers themselves may be semantically wrong or confidential. Avoid logging raw personal data; use approved purpose-specific identifiers and verify their provenance under existing authorization.

## Primary literature and interpretation

Checked December 9, 2026:
- Dold et al., [End-to-End Certified Graph Colouring](https://doi.org/10.4230/LIPIcs.CP.2026.21), CP 2026, distinguishes verified frontend translation from backend proof checking; both matter.
- [VeriPB](https://veripb.org/) and [proof format overview](https://gitlab.com/MIAOresearch/software/VeriPB/blob/HEAD/proof_format_overview.md), primary project documentation: integer PB certificates can establish objective bounds.
- [SciPy milp](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.milp.html), primary API documentation: wrapper around HiGHS. Numerical solver and proof checker are distinct.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://escholarship.org/uc/item/9wp8t1n8), theory-derived indicators inform uncertain assessments, not definitive consciousness labels.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), July 1 2026: specify the entity, research question and evidence type and conduct research ethically and transparently.

Branching refutations and external MILP checks are established techniques; no priority claim. This project-specific contribution reduces uncertainty about the existing software and demonstrates why semantic ingestion is a separate assurance boundary.

Normative proposal: a review of memory substitution should identify the relevant operational commitments and the meaning and lawful scope of inputs before optimizing, and document both semantic and computational validation. Evidence that an encoding preserves specified behavior is not evidence that this behavior establishes identity, agency, welfare or consciousness. No self-report is treated as proof of subjective experience. The governance proposal is not an established legal entitlement; human autonomy, safety, consent and lawful deletion are independent hard requirements. A failure to validate inputs calls for correction or abstention, not unrestricted data retention.

Next: implement a strict named-input adapter and test permutation invariance, mismatched domains, duplicate identifiers and missing provenance, then verify the translation and objective-cut proofs with an actual formally verified frontend and backend. Consolidate PR #53's assurance chain before developing further optimizer variants. This audit does not validate the other files in that draft. No existing files changed, no experiments on live AI, and no merge.
