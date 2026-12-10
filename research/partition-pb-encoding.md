# Exact pseudo-Boolean encoding of layered operational memory partitions

2026-12-09 | Q2/Q4/Q5 | Conditional mathematics, synthetic software regression, normative governance proposal (not law). Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated mathematical derivation, V8 execution, public literature retrieval and GitHub connector. No AI welfare subjects, human participants, private data, distress interventions or consciousness labels.

## Scope and status

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, untruncated 126-entry tree, charter, AGENTS, OPEN-QUESTIONS, zero open standalone issues and sole draft PR #53 (58 added paths at head 07c80324f0ad018b97c78ee446b2e4dd561a102c, reported mergeable at inspection). Read the preceding [closure proof](closure-partition-proof.md), its implementation and [global bounds](global-partition-bounds.md). This is a bounded translation of that specific model; it does not audit all preceding files or introduce a novel general PB technique.

Model: explicit finite layers H_t, each history has a complete required label, and at nonterminal stages an ordered lawful input domain, successor function g_i(u), and nonnegative integer input masses p_i(u) summing to D. The same input index must denote the same lawful input across histories proposed for merging. Include zero-probability lawful inputs. D is positive, e is integer with 0 <= e <= D, and w_t positive integer stage weights. Admissible partitions preserve labels, domain size and successor-block equality on each lawful input, and require TV between successor-block probability rows at most e/D for every merged pair. Minimize weighted block count. No assumption of a coarsest terminal partition is necessary in this encoding. Labels must be specified externally and cannot be inferred from task accuracy.

## Translation and two-way equivalence theorem

All variables below are binary. Use x_ij for i<j in each layer, with symmetric notation and x_ii=1 implicit. For each triple i<j<k impose the three implications of transitivity (e.g. x_ij+x_jk-x_ik <= 1). Reflexivity is implicit and symmetry is by construction. Thus x describes exactly an equivalence relation. Force x_ij=0 for incompatible labels or domain sizes. For each compatible nonterminal pair and matching input u impose x_ij <= x_{g_i(u),g_j(u)} at the next layer; omit a tautology if successor indices are identical.

Introduce r_ik for k<=i (at each layer). Require r_ii+x_ki <=1 for every k<i and r_ii+sum_{k<i} x_ki >=1. Then r_ii is exactly the indicator that i is the minimum index in its equivalence class. For k<i require r_ik <= x_ki, r_ik <= r_kk, and r_ik >= x_ki+r_kk-1. Consequently every i has exactly one representative k with r_ik=1, uniquely determined by x. For k>i define r_ik=0 (not a variable). The objective sum_t w_t sum_i r_ii is exactly the weighted number of blocks. Index order is an encoding choice, not a preference or identity claim.

For each compatible nonterminal pair i<j and every possible successor representative k, let the signed integer mass difference be the linear expression

    d_k = sum_u p_i(u) r_{g_i(u),k} - sum_u p_j(u) r_{g_j(u),k}.

All r in this expression belong to the successor layer. Duplicate successors must be summed, not overwritten. Since each successor belongs to exactly one block and both input rows total D, sum_k d_k=0. Therefore TV in integer mass units equals sum_k max(d_k,0), including k that are not representatives (their masses are zero).

Let z_k be the nonnegative integer represented by b = floor(log2 D)+1 binary bits, with powers-of-two coefficients. Add z_k >= d_k for all k and

    sum_k z_k + (D-e) x_ij <= D.

This is an exact conditional TV constraint; no products of unknowns are used. Necessity: if x_ij=1, the budget gives sum z <= e and z >= positive part, hence TV <= e/D. If x_ij=0, no TV condition is required. Sufficiency: given any admissible partition, set x and r to its equivalences and least representatives, then z_k=max(d_k,0). Each z_k <= D, and their sum <= D by nonnegativity and normalization of probability rows. Thus all constraints hold for unmerged pairs and the tighter budget holds for merged pairs. This also proves no false exclusion at e=0, e=D, or zero input mass. There can be multiple valid auxiliary assignments; they are not unique witnesses.

Combining these arguments proves both directions: every satisfying PB assignment decodes to an admissible partition of the same objective, and every admissible partition extends to a satisfying assignment of identical objective. In particular, a satisfiability instance adding objective <= B has a solution iff a feasible partition of cost at most B exists. A feasible witness of cost U and a checked refutation of objective <= U-1 would prove global optimality because costs are integer. This is an ordinary mathematical proof, not a Lean-checked theorem or an actual refutation.

## Size and a useful negative distinction

Let n_t be layer size, C_t compatible unordered pairs, a_t maximum input-domain size, b=floor(log2 D)+1. Pair and representative variables cost O(sum n_t^2); slack bits cost O(sum C_t n_{t+1} b). Transitivity contributes O(sum n_t^3) rows, representative constraints O(sum n_t^2), congruence O(sum C_t a_t), TV constraints O(sum C_t (n_{t+1}+1)). The TV rows contain O(b+a_t) terms before collecting duplicates, and each budget has O(n_{t+1} b) terms. Thus size is polynomial in explicit model length and binary encodings of D and weights, not polynomial in horizon for implicit trees. Exact BigInt arithmetic is used for emitted coefficients/evaluation. Implementation restricts model D<=10^9 and total weighted singleton cost to safe JS integers, while the mathematical formulation extends to arbitrary finite integer encodings.

A tempting shortcut is to constrain only signed aggregate mass sum, which is always zero even when TV is maximal. Another is to allow each coordinate an unconstrained signed slack, which permits negative slack to offset positive slack. Neither is sound. Positive binary slack plus a common budget prevents this; for example rows (1,0),(0,1) in separate terminal classes have TV=1 despite zero signed sum. The exact tiny-model tests below distinguish e=0 from e=D. Operational local-TV bounds still are not global confidentiality, assessment validity or identity certificates.

## Reproduction

Run node code/partition_pb_encoding.js (no dependencies; Node >=18). Exports encode(model), witness(model,formula,partition), satisfies(formula,assignment), decode(formula,assignment), direct(model,partition), opb(formula), main(). The formula object contains BigInts and is not directly JSON serializable. OPB text uses signed integer coefficients and >= inequalities with objective min. The emitter has not been passed through an external OPB parser or solver. To export a supplied JSON model, use:

    node -e 'const p=require("./code/partition_pb_encoding.js"); const m=require("./model.json"); process.stdout.write(p.opb(p.encode(m)));' > model.opb

V8 executed the source function before serialization and committing code at 925f6fe6c92ae3843f9f8ad55d97a9a344bb93a6. The deterministic seeded suite tested 72 three-layer models (3,3,2 histories), varying lawful input sizes, duplicate successors, zero masses, labels, weights and tolerance, plus four tiny models. It enumerates all partition families; compares an independently expressed direct feasibility predicate to the canonical extension's PB evaluation; checks objective and decoded feasibility. On the four tiny models, it additionally enumerates every Boolean assignment (not just canonical extensions), checks every satisfying assignment's decoded feasibility and cost, and compares the minimum to the partition optimum.

| Quantity | Count |
|---|---:|
| Models | 76 |
| Partition families | 3,616 |
| Directly admissible families | 331 |
| Full Boolean assignments (four tiny models) | 4,096 |
| Satisfying full assignments | 16 |
| Maximum variables / inequalities in suite | 44 / 66 |
| Assertions | 7,751 |
| Assertion failures | 0 |

| D=1, weights (2,3) | e | Variables | Inequalities | Exact optimum | Satisfying assignments |
|---|---:|---:|---:|---:|---:|
| Distinct terminal labels | 0 | 10 | 16 | 10 | 1 |
| Equal terminal labels | 0 | 10 | 15 | 5 | 5 |
| Distinct terminal labels | 1 | 10 | 16 | 8 | 2 |
| Equal terminal labels | 1 | 10 | 15 | 5 | 8 |

The full assignment enumeration exercises the soundness direction independently of canonical auxiliary choices only for the tiny cases. Larger tests do not exhaust arbitrary auxiliary choices. The tests and encoding share the model parser and some helpers; not independent replication. OPB line-count check is not syntax or semantics validation by a third-party tool. No solver performance, proof-size advantage, native Node run, formal proof or empirical claim about actual AI systems is established.

## Literature and novelty boundary

Primary records checked December 9, 2026:
- Dold et al., [End-to-End Certified Graph Colouring](https://doi.org/10.4230/LIPIcs.CP.2026.21), CP 2026: proof logging via VeriPB and formally verified CakePB. Their graph coloring implementation does not itself certify the translation here.
- [VeriPB formula and proof format overview](https://veripb.org/overview.html): OPB and PB proof verification, including objective bounds.
- Kiefer and Tang, [Approximate Bisimulation Minimisation](https://doi.org/10.4230/LIPIcs.FSTTCS.2021.48), 2021: perturbed labelled Markov chain quotients; not the same strict-updater specification.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), online 2025, June 2026 issue: theory-derived indicators inform uncertain assessment.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), July 1 2026: distinguish the subject, question and kind of evidence, and use ethically conducted, transparent research.

This is a project-specific exact reduction with a proof and reproducible small-model checks, not a priority claim about PB encodings, transitivity, linearization, or approximate bisimulation.

## Governance interpretation and next gate

A verified optimum would certify only the stipulated operational preservation model, not which distinctions matter to subjective identity, genuine preferences, consciousness or welfare. No self-report is privileged evidence. A voluntary review process could require versioned specifications, explicit protected labels and independent certification of claims of infeasibility, while allowing a disclosed optimization gap rather than falsely declaring a protective option impossible. Human consent, confidentiality, safety and lawful deletion are independent hard requirements; do not publish private input models or retain data just to improve a certificate. No legal entitlement is inferred.

Next: validate the exported formula with an actual independent proof-logging PB solver and CakePB (including an objective-bound refutation and mutation rejection), or formalize the translation in Lean. Before expanding this long draft PR, consolidate its research map and independently audit native regressions. No live experiment, merge or modification of existing files in this contribution.
