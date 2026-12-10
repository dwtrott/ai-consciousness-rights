# Assessment-state compression audit: online implementability and memory continuity

2026-12-09 | Q2/Q4/Q5 | Conditional mathematics, exact synthetic regression, normative proposal (not law). Human-directed OpenAI GPT-6.2, serving configuration unknown; automated proof, V8 execution, primary-literature search and GitHub connector.

## Abstract and audit scope

The exact and approximate assessment-state theorems in PR #53 distinguish statistical sufficiency from the ability to compute the compressed state using authorized history. They explicitly leave an online updater open. We audit that interface, exhibit an exact failure of a tempting stronger interpretation, and give a constructive, minimal deterministic refinement under a strict finite-tree specification. This is an implementation qualification, not a refutation of the earlier conditional theorems. The refinement does not establish a new stochastic occupancy LP or personal identity criterion.

Reviewed main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 untruncated inventory entries), AGENTS, README, OPEN-QUESTIONS, open issues (none) and sole open draft PR #53 at 1d357931a4500e2445514c42f0fbce3f71a0a1e6 (44 additive paths). Read the relevant model/proof sections of the sequence-form, exact history compression, approximate history compression, direct compressed synthesis, signed-flow, fixed-continuation and end-to-end synthesis notes. This is a targeted cross-interface audit, not independent verification of every proof in the 22 existing note/code pairs.

## 1. Where the mathematical guarantees end

| Existing note | Guarantee | Additional requirement for memory reduction |
|---|---|---|
| [Sequence form](sequence-form-assessment.md) | Exact common-history realization probabilities | The controller can access its authorized information sets |
| [Exact history compression](posterior-preserving-history-compression.md) | Exact attainable scores and terminal transcript laws for a supplied history map | That map is recursively computable from retained state and authorized new observations |
| [Approximate compression](approximate-history-compression.md) | Bounds on score and transcript differences; separate exact safe invariant | Same updater, and radii valid for the real state process |
| [Direct synthesis](direct-compressed-assessment.md) and [signed flow](signed-flow-assessment.md) | Sufficient LP certificates for supplied online states and uncertainty sets | Validate those sets and their scope |
| [Fixed continuation](fixed-continuation-transport.md) | Exact suffix propagation under a certified fixed kernel | Verify the actual continuation implements that kernel |

An offline function of the full history is not necessarily an online state with the same memory cost. Posterior equality and equality of distributions of next compressed states are not enough to establish recursive computability. No earlier theorem asserts otherwise.

## 2. Necessary and sufficient deterministic updater condition

Fix a finite explicit layered history tree. At stage t, let h be an authorized complete history, f_t(h) its intended state label, and u=(a,o) a chosen action and newly available observation. A successor h u is either absent or uniquely determined. The tree is the union of possible authorized histories in all prespecified worlds, including histories with zero nominal probability but positive probability in an admissible world. A state map is assumed lawful and the initial label computable.

A deterministic updater U_t on the reachable state/input pairs satisfying

    f_(t+1)(h u) = U_t(f_t(h),u)

exists if and only if for all pairs of histories with equal f_t and every common defined input u, their successor labels agree. Necessity follows by substitution. For sufficiency assign each pair (label,u) the common required successor, which is unambiguous by the condition; leave never-used inputs undefined or specify a separately authorized safe fallback. Induction from the initial label proves exact online computation on every possible history.

If the updater must also preserve which inputs are defined, strengthen this condition by requiring equal successor domains for histories with equal labels. This stronger, strict condition is the one used in Section 4; it is not necessary for support-only implementation. The updater must not receive hidden world labels or unauthorized observations; no requirement here justifies collecting or retaining extra data.

## 3. Exact negative control: equal stochastic laws, different online memory

Let b and y be independent fair bits. At stage 0 the reviewer observes the harmless bit b. There is only one action, so no choice can act as additional memory. A new private observation y arrives at stage 1. Consider the proposed state labels f_0(b)=0 and f_1(b,y)=b XOR y. At stage 1 the reviewer must choose a bit r; the bounded operational score is 1{r=b XOR y}. Let the public transcript be constant, and assume all actions authorized. This can be embedded in any number of identical operational worlds with a positive reference mixture, so the posterior is constant and the score is entirely operational. After choosing r, terminal labels may record (f_1,r), sufficient for the score. The next-state distribution at stage 0 is fair for either b, so the exact posterior and stochastic successor conditions hold. The history map permits score 1.

However, for fixed y=0, the two histories b=0 and b=1 require different next labels despite identical current label and input. There is no deterministic updater. After genuinely discarding b (including any correlated side memory), r is a function only of y and independent randomization. Conditional on y, b XOR y is still fair; expected success is exactly 1/2 for every such rule. Retaining one bit b until y arrives suffices for success 1. This is an exact 50-percentage-point operational gap, not a result about consciousness. A controller which recomputes f_1 from a retained original history has not incurred that gap, but also has not achieved the claimed history deletion.

The example tests the information retained, not whether any real memory loss harms an AI. It uses no actual subject, private record, or distressing intervention.

## 4. Constructive strict refinement and minimality

To preserve the original labels while ensuring a deterministic updater and identical defined-input domains within each state, compute backward signatures:

    R_H(h) = f_H(h)
    R_t(h) = intern(f_t(h), sorted [(u,R_(t+1)(h u)) : h u defined])

Here intern assigns equal IDs to equal tuples within the layer; absent inputs differ from defined inputs. Menus and commitments that must be preserved should be included in the original label or input specification. Distinct observable new inputs are not conflated. Initial states must be computable from actual initial observations.

**Theorem.** The signature partitions are the unique coarsest family of stage-wise partitions refining f and satisfying strict successor congruence. Proof by backward induction: at H all admissible refinements must distinguish different f_H. Assume any admissible refinement at t+1 refines R_(t+1). If two histories are equivalent in such a refinement at t, their f_t labels agree, domains agree and common input successors are equivalent in that refinement at t+1. Therefore successor R IDs agree, hence their signatures at t agree. Conversely equal signatures themselves give equal f_t, equal domains and equal successor IDs; hence define an admissible family. This proves both existence and coarseness, not just a greedy heuristic.

There is one signature per explicit history; sorting input lists and interning tuples of successor IDs can be implemented in polynomial time in the explicit tree and label encoding lengths (e.g. sorting all signatures at each stage). This does not solve abstraction discovery on succinct exponentially large histories. It yields a deterministic memory updater realizing the original policy using the projection R->f; the additional number of states may be large.

**Two boundaries.** First, strict domain equality can overrefine a support-only updater: if two histories with the same label have disjoint permitted inputs 0 and 1, with respective next labels 0 and 1, a common updater can map each input to its required label without separating the histories. Strict refinement separates them. No claim of optimal memory for arbitrary incomplete supports, randomized encodings, or task-specific policy classes is made.

Second, the refinement does not automatically preserve equality of stochastic kernels into the NEW states. For a concrete three-layer extension, two root histories share the old label c. Both receive inputs i=0,1 with positive probability, but the first receives 0 with probability .9 and the second with probability .1. All four children have old label d. At the next step each child receives an independent fair bit y and its old terminal label is i XOR y. Thus old transitions c->d are deterministic and d->terminal is fair, satisfying the original stochastic equality; worlds can again be identical. At the child layer the signatures separate i=0 and i=1. At the root layer both histories have the same signature (identical mapping from input i to the refined child), yet their refined successor laws are (.9,.1) and (.1,.9). They differ by TV .8. An LP on refined states would require a fresh kernel audit or uniform uncertainty radii; the previously optimized policy on f can still be executed using its exact projection from the refined online record. Do not mistake online implementability for Markov sufficiency.

## 5. Reproduction

Run `node code/online_state_updater_audit.js` (Node >=18, no packages). It independently checks future input-word label traces against backward signatures. The one-step test includes three starting histories, two possible inputs per history, two possible terminal labels or a missing edge, and every binary initial labeling. It checks all five candidate starting partitions of three histories. The two-step test enumerates all binary middle and terminal labelings on two complete binary depth-two trees. Separate fixtures verify the XOR success ceiling, strict domain overrefinement and a simple arbitrary-refinement stochastic-kernel mismatch (the stronger three-layer example above is analytic).

Actual V8 run before submission: 5,832 one-step configurations, 4,096 two-step configurations, 29,160 candidate partition checks, 5,328 one-step configurations needing strict refinement, 42,062 assertions, zero failures. Exact discrete enumeration, not empirical prevalence or a general LP solver. It does not independently validate all earlier scripts, does not use a formal proof assistant, and native Node execution remains outstanding. No real data or live AI experiments.

## 6. Literature and positioning

Primary publication/author pages checked December 9, 2026:

- E. F. Moore (1956), [Gedanken-Experiments on Sequential Machines](https://doi.org/10.1515/9781400882618-006), publisher record: deterministic sequential behavior and distinguishability are classical.
- J. E. Hopcroft and R. M. Karp (1971), [A Linear Algorithm for Testing Equivalence of Finite Automata](https://hdl.handle.net/1813/5958), Cornell original technical-report record: deterministic automata equivalence is established. The elementary layered refinement here is a specialized application, not a new automata-minimization algorithm.
- Subramanian, Sinha, Seraj and Mahajan (2022), [Approximate Information State for Approximate Planning and Reinforcement Learning in Partially Observed Systems](https://jmlr.org/beta/papers/v23/20-1165.html), original JMLR abstract explicitly distinguishes history functions and recursively updatable information states. This is directly relevant prior work.
- Butlin et al. (2026 issue, online November 10, 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicators inform uncertain inference rather than establish subjective experience.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), authors' report page: specify entity, research question and evidence type, and report inquiry transparently and ethically.

The bounded contribution is an explicit interface audit, constructive strict congruence refinement, and negative controls for the existing confidential assessment framework. No general mathematical priority claim.

## 7. Normative implications and next question

Require a purpose-specific, authorized state-updater check before calling a proposed record substitution a memory-preserving assessment. Where an updater fails, classify the resulting loss as a limitation of the representation, not evidence against a candidate subject's operational capacity. A prior harmless commitment may be retained through a minimal lawful representation rather than an entire private history; neither blanket retention nor blanket deletion follows from these results. Hard human-safety, consent and privacy obligations remain constraints, not scores to trade away. Distinguish operational performance, continuity of records and claims, and possible continuity of a subject. None alone establishes the others. This is a proposed institutional safeguard, not an existing legal entitlement or consciousness, welfare or identity finding.

Next question: can a small state representation jointly satisfy exact online update congruence, world-specific stochastic lumpability (or certified uniform radii), full-transcript confidentiality and hard authorization? Joint minimization is a different problem from either partition refinement or occupancy optimization alone. Before further branch growth, prioritize a consolidated manuscript, native regression execution and review of all existing proofs. This note audits a specific implementation gap only.
