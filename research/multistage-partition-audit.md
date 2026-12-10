# When local memory minimization fails: scalar tractability and a multistage audit

2026-12-09 | Q2/Q4/Q5 | Conditional mathematics, exact synthetic checks, normative proposal (not law). Human-directed OpenAI GPT-6.2; serving configuration unknown. Automated derivation, V8 execution, literature search and GitHub connector. No live subjects, private records, phenomenal labels or legal claims.

## Scope and review context

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 untruncated inventory entries), AGENTS, README, OPEN-QUESTIONS, open issues (no standalone open issue), sole draft PR #53 at c74df267dc03b8705ce3e2b432848446a4b3f708 (50 additive paths), and the joint refinement, approximate partition complexity, approximate history compression, memory channel and end-to-end assurance notes. This is a bounded follow-up to [approximate partition complexity](approximate-partition-complexity.md), with a review map for the memory subtrack. It is not an independent audit of the entire PR.

## 1. A tractable one-layer case

Fix a terminal partition of two blocks, one operational world and one action. Within each group of histories with the same exact required label, observation domain and deterministic input-to-terminal-block map, the only remaining constraint is the pairwise TV diameter of the Bernoulli next-block probabilities p_i. TV equals |p_i-p_j|. For a rational tolerance e>=0, sort the p_i. Starting with the smallest unassigned value l, take all unassigned values <= l+e as one block and repeat. This returns a minimum-cardinality admissible partition in O(n log n) rational comparisons (plus polynomial time to calculate exact signatures and probabilities from the explicit history model).

Proof: every admissible partition has a block containing the smallest l. All members of that block are <=l+e. Move all values <=l+e from other blocks into this block; it remains admissible, and no other block grows. Thus some optimum contains the entire greedy first block. Induct on the remainder. Different hard-signature groups cannot merge; solve independently. This proves only cardinality optimality with the successor partition fixed. It neither gives a unique optimum nor preserves all possible private-history laws. For more than two successor blocks, arbitrary-dimensional TV distance is not a scalar ordering; the prior graph reduction remains applicable.

## 2. A strict multistage counterexample

Even when each local stage is tractable, minimizing the downstream number of states first can be strictly worse for total memory. The following two-transition explicit forest has one operational world, one action, exact required labels, full support on each history's lawful observation domain, and diameter tolerance e=1/4. There are m>=1 distinct root label groups, each containing two roots with one common deterministic input; their successors are separate copies of B and C, respectively. Two extra roots, with distinct required labels not used elsewhere, lead to A and D. All roots have positive initial mass. All intermediate histories share the same required label and identical binary input domain and updater to two fixed terminal labels. Each intermediate history emits 1 with its type's probability:

| Type | A | B | C | D |
|---|---:|---:|---:|---:|
| Probability of input 1 | 1/10 | 3/10 | 1/2 | 7/10 |

Terminal copies merge by binary label. The public transcript may be constant, with the binary label a private operational readout; commitments, scores (apart from any readout label) and permissions can be fixed. Root labels are explicit commitments to distinguish, not evidence about a hidden world. The intermediate stage is allowed to drop these labels because the specified model requires them only at the root stage; if any commitment persists, its distinction must instead be retained. This is a cardinality example, not permission to forget real commitments.

Only adjacent distinct types are compatible; identical types may share a block. There is exactly one two-block intermediate partition (up to renaming): all A,B copies in one block and all C,D copies in another. Indeed A,D must be separate; B conflicts with D and C conflicts with A. Thus every root pair in each label group must be split by exact input-successor congruence. Its minimum root count is 2m+2, intermediate count 2, terminal count 2; total 2m+6. No tie-breaking choice rescues a locally minimum downstream solution.

An alternative intermediate partition is A | all B,C | D. Its diameter is at most 1/4. Each root pair now shares a deterministic input-successor map and the same delta-distribution over successors, so it can merge. Root count m+2, intermediate count 3, terminal count 2; total m+7. This is globally optimal for m>=1: any admissible partition with two intermediate blocks costs at least 2m+6; any with >=3 costs at least m+7 by the distinct root labels and fixed terminal labels. A single intermediate block is impossible. Hence

    min_total = min(2m+6, m+7)
    local_minimum_first_total = 2m+6.

For m>=2 the latter is strictly worse; the ratio tends to 2 as m grows. The comparison counts blocks summed over layers (equivalently, equally weighted stage-specific state slots), not bits, expected storage, peak storage, or measured runtime. A single algorithm's actual space complexity does not follow from these counts.

Importantly, both alternatives satisfy the same strict input rule and local stochastic diameter bound; the failure is suboptimality, not a breach of the modeled guarantee. Both require the separate global scientific score and privacy slack certificates of the earlier notes. An exact posterior is trivial with one world. No subjective identity claim follows.

## 3. Reproduction and result

Run `node code/multistage_partition_audit.js` (no dependencies). The code uses integer probability units of 1/20 and tolerance 5/20. It enumerates nondecreasing lists of 1 through 5 probabilities from {1,3,...,19}/20, checks all set partitions, and compares greedy with brute-force minimum. For m=1..4 it enumerates *all* partitions of the 2m+2 separate intermediate histories, not just partitions of types, checks pairwise distances, and computes the minimum root count from the required labels and exact input maps. Because the root rows are deterministic, this also checks their stochastic equality. The fixed terminal count is added. The proofs above are independent of these bounded enumerations.

Exact V8 results from executing the same main function serialized into the Node file:

```json
{
  "scalarCases": 3002,
  "scalarPartitions": 116049,
  "forestPartitions": 120333,
  "assertions": 3028,
  "results": [
    {
      "m": 1,
      "admissible": 5,
      "local": 2,
      "localTotal": 8,
      "minimum": 8
    },
    {
      "m": 2,
      "admissible": 52,
      "local": 2,
      "localTotal": 10,
      "minimum": 9
    },
    {
      "m": 3,
      "admissible": 877,
      "local": 2,
      "localTotal": 12,
      "minimum": 10
    },
    {
      "m": 4,
      "admissible": 21147,
      "local": 2,
      "localTotal": 14,
      "minimum": 11
    }
  ]
}
```

Zero failed assertions. Native Node wrapper not executed; no empirical rate or formal proof-assistant certification.

## 4. Review map and acceptance gates

The memory-assessment subtrack now has several distinct claims. A review should consider them in dependency order, not treat the 25 prior note/code pairs as one established result.

| Layer | Prior work | Gate for reuse |
|---|---|---|
| Implementable policy | [sequence form](sequence-form-assessment.md) | finite explicit histories, shared information, perfect recall; do not grant oracle knowledge |
| Exact aggregation | [posterior preserving compression](posterior-preserving-history-compression.md), [updater audit](online-state-updater-audit.md), [joint online lumpability](joint-online-lumpability.md) | posterior/labels/menus, transition law and lawful recursive updater all checked |
| Approximate aggregation | [approximate history compression](approximate-history-compression.md), [direct synthesis](direct-compressed-assessment.md) | world-specific radii and margins, exact authorization invariant |
| Error tightening | [signed flow](signed-flow-assessment.md), [fixed continuation](fixed-continuation-transport.md) | cancel only within the same protected world and observable destination; fixed continuation is not an optimized general policy |
| Minimization | [complexity boundary](approximate-partition-complexity.md), this note | scalar special case or feasible partition plus a justified lower bound; no local-to-global optimality inference |
| Independent validity | [end-to-end assurance](end-to-end-assessment-assurance.md) | complete joint observer, calibration, transfer and remedy assumptions; none established by compression |

Acceptance checklist: define the assessed entity (model, instance, persona or record), prespecify operational readout and required distinctions, state the cost objective and comparator, preserve authorization exactly, verify updater and stochastic conditions, check global score and transcript margins, disclose optimality gap and assumptions, and independently rerun the committed implementation before practical use. If a gate fails, report an unresolved certification question rather than a negative consciousness finding. This is a focused interface review and new counterexample, not independent validation of prior proofs.

## 5. Literature and interpretation

Primary publisher/author records checked 2026-12-09:
- Kiefer and Tang (2021), [Approximate Bisimulation Minimisation](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.FSTTCS.2021.48): perturbed labelled Markov chains and approximate quotients, a different feasibility formulation.
- Subramanian, Sinha, Seraj and Mahajan (2022), [Approximate Information State](https://www.jmlr.org/papers/v23/20-1165.html): recursive information states and approximation guarantees.
- Butlin et al. (2026 issue, online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): conditional, theory-derived indicators, not definitive consciousness labels.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): differentiate assessed entities, evidence types and welfare targets.

The scalar greedy proof uses elementary interval covering; no general mathematical novelty or priority is claimed. The multistage counterexample is a project-specific finding under the stated strict-updater formulation. Targeted literature review is not exhaustive. There is no empirical evidence here about actual AI experiences, desires, welfare or identity.

Normative proposal: a memory-replacement decision should distinguish cost optimality, scientific sufficiency, actual continuity and protection of outstanding obligations. A locally minimal representation is not evidence that a more protective or globally cheaper alternative cannot exist. Respect privacy, human autonomy, hard safety and lawful data deletion; do not mandate retaining more data on the basis of a toy optimization. For unresolved possible moral interests, consider reversible, proportionate options where authorized and safe. This is not legal advice or a proposed blanket legal right.

## 6. Next question

Can an exact or anytime algorithm optimize weighted multistage block counts by carrying forward predecessor costs, with independently verifiable global lower bounds and without enumerating every partition? Investigate bounded-width or bounded-frontier cases. Before broadening this subtrack, prioritize review of the current draft's dependency chain and native reproduction of the existing suite.
