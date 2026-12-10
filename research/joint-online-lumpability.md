# Joint online and stochastic sufficiency: a minimal strict assessment record

2026-12-09 | Q2/Q4/Q5 | Conditional mathematical result; exact synthetic regression; proposed governance safeguard, not law. Human-directed OpenAI GPT-6.2; serving configuration unknown. Automated mathematical derivation, V8 regression and GitHub connector; no live subject, private record or empirical consciousness label.

## Scope and provenance

Reviewed main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 untruncated tree entries), contributor instructions, charter, open questions, no open standalone issues, and sole open draft PR #53 at f1c0da80664c808d99856e31b5808b29dfc2cebb (46 additive files). Reviewed the full research-path inventory and the exact compression and online-updater notes. This closes the strict finite explicit-tree version of the joint minimization question in [online state updater audit](online-state-updater-audit.md), not the general architecture-design problem. It also gives a repair procedure for the counterexample in that note.

## 1. Specification

Use a finite explicit layered tree of lawful controller histories H_t, including histories possible under any of a finite set W of prespecified operational worlds and any permitted action. At each history h and action a there is a finite union of admissible new observation symbols u and a deterministic successor h(a,u). The probability q_w(u|h,a) of that observation is known rationally in each world where h is possible. A zero-probability edge in an individual world does not erase a possible edge in another world. The strict input domain is part of the model, not an obligation to collect observations that are unavailable or unauthorized.

Let g_t(h) be a required canonical label comprising: the supplied original state label if its preservation is required; exact reference-mixture posterior b(h) with strictly positive reference weights; action menu; world-specific conditional expected scores on each action (with placeholders for inactive worlds); and required authorization, commitment and clock distinctions. At termination g_H includes every required terminal score and the complete modeled public transcript. Labels must be computable from lawful initial observations and subsequent authorized histories. Hard forbidden actions are removed or represented by nonnegative violation indicators with exactly zero allowed expected value in every world. Include path-dependent obligations in g or model them explicitly. Posterior equality ensures that histories in a common class have the same set of active worlds.

We seek partitions P_t refining g_t that satisfy both:

1. Strict recursive congruence: equivalent histories have identical defined observation domains for each action and, for every common input, successors belong to the same P_(t+1) block. The updater need not observe the hidden world.
2. World-specific stochastic lumpability: for each active world and action, the conditional probabilities of every next P_(t+1) block agree.

These conditions are relative to the given worlds, observations, observer and scores; they do not characterize consciousness or identity.

## 2. Backward joint refinement theorem

Start with R_H(h)=intern(g_H(h)). Given the next-stage partition R_(t+1), define for every h,a,w and next block c

    Q_w(c|h,a) = sum_{u: R_(t+1)(h(a,u))=c} q_w(u|h,a).

The signature of h consists of g_t(h) and, in canonical action order, both:

    sorted [(u, R_(t+1)(h(a,u))) : u defined]
    [(w, c, Q_w(c|h,a)) : w active, c a next block]

Intern equal signatures to obtain R_t. Missing entries in a sparse probability vector mean exactly zero. Use exact canonical rational arithmetic rather than floating-point equality; active worlds are determined by the posterior label.

**Theorem.** R is the unique coarsest stage-wise family satisfying the specified joint conditions and refining g. It admits a deterministic online updater and the exact common-policy occupancy formulation of [posterior-preserving history compression](posterior-preserving-history-compression.md).

Proof: terminal equivalence is exactly the required label equivalence. Assume inductively every admissible P_(t+1) refines R_(t+1). For P_t-equivalent histories the required labels and action/observation domains agree. Their input successors have equal P_(t+1) blocks, hence equal R_(t+1) blocks. Their world-specific probability vectors on P_(t+1) blocks are equal; summing these vectors over the finer blocks contained in each R_(t+1) block gives equal Q vectors. Thus the R signatures are equal and P_t refines R_t. Conversely, equality of R signatures implies every required label, domain, successor and probability equality by construction. This proves admissibility and universal coarseness inductively. Any admissible family must have at least as many blocks in every layer. The updater is the common successor ID specified by the input signature; induction from the initial authorized state proves implementability. The occupancy theorem applies because posterior, scores, menus, conditional next-state probabilities and terminal transcript are all preserved. Its guarantees concern modeled world-specific expected scores and terminal transcript distributions, not every private-history distribution.

There is no iterative alternation between two incompatible refinements required on a finite acyclic layered tree: compute both signatures using the same already-finalized next layer. Exact rational sums and comparison, sparse vectors and canonical sorting are polynomial in explicit tree size and rational encoding length. This is not a polynomial-time result in the size of an arbitrary succinct process model, nor a minimality claim for randomized memory, optional erasure of required labels, arbitrary support-only updaters, or approximate equivalence. In the worst case every history has its own signature.

## 3. Negative and positive controls

The prior updater audit used two equally labeled roots, each with binary input i. Their first-input probabilities differ; a second independent fair input y arrives, and the terminal label is i XOR y. Original next-state marginal distributions agree: both roots map to the single old middle state, and both middle inputs induce a fair old terminal label. Updater-only refinement distinguishes i at the middle layer, but still merges roots because their named-input successor maps agree.

Use first-input probability 1/4 at root A and 3/4 at root B, with otherwise identical worlds. After the updater-only repair the middle distributions are (1/4,3/4) and (3/4,1/4), TV=1/2. No common exact kernel for that root class exists. Joint refinement splits the roots as well and returns two states in each of the three layers. There are 2,4,8 explicit histories; the joint state counts are 2,2,2. If the first-input probabilities instead agree, joint refinement correctly merges the roots (1,2,2).

The stochastic signature sums probabilities over successor blocks, rather than demanding equality of every individual observation-symbol probability. For example if two different inputs map to the same successor, their respective distributions can differ without affecting the common next-state kernel. If the observation itself is public, committed, or otherwise protected, encode it in the required labels and this cancellation may no longer be valid.

The result does not say that collecting more history is ethically desirable. If a required distinction is unavailable under authorization, report that the requested exact representation cannot be certified using this specification; change the proposed procedure or adopt a separately justified approximation. Do not bypass a human safety or consent constraint to make the theorem applicable.

## 4. Reproducibility

Run node code/joint_online_lumpability.js (Node >=18, no dependencies). The script implements the two signatures and independently checks candidate partitions by pairwise comparison of input successors and direct sums over each candidate block. It enumerates two starting histories, two binary observations each, all binary required root and terminal labels, and probabilities 1/4, 1/2, 3/4 independently in each of two worlds and each root. Initial world posteriors are equal, and terminal labels include the reduced integer ratio of the two likelihoods. All tested probabilities are positive. It checks all two partitions of the roots and fifteen partitions of the four successors. Separate three-layer fixtures test the audit repair and unnecessary-split control.

Executed an equivalent implementation of the same algorithm and test loops in V8 before committing: 5,184 designs; 155,520 candidate families; 10,212 admissible candidate families; 15,401 assertions; zero failures. The exhaustive candidate checks confirm admissibility and coarseness for the enumerated one-step cases; the three-layer fixtures are separate tests, not exhaustive multistage enumeration. Integer weights give exact probability comparisons for the fixtures. The committed Node script was not itself executed in native Node in this run; the V8 test was a separately authored equivalent copy, not byte-for-byte execution of the committed file. This is not a general rational-probability solver or formal proof-assistant verification. No empirical data were gathered.

## 5. Literature and interdisciplinary interpretation

Primary publisher/author records checked 2026-12-09:

- Dean and Givan (1997), [Model Minimization in Markov Decision Processes](https://aiinternational.org/Library/AAAI/1997/aaai97-017.php), original AAAI proceedings abstract: coarsest stochastic homogeneous refinement is established.
- Givan, Dean and Greig (2003), [Equivalence notions and model minimization in Markov decision processes](https://doi.org/10.1016/S0004-3702(02)00376-4), original article abstract: stochastic bisimulation and model reduction are established.
- Subramanian, Sinha, Seraj and Mahajan (2022), [Approximate Information State](https://jmlr.org/papers/v23/20-1165.html), original JMLR abstract: recursive update and predictive sufficiency are distinct formulations of information states.
- Butlin et al. (2026 issue, online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), original article: theory-dependent indicators shift uncertain credences; no individual indicator establishes phenomenal consciousness.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), authors' report: distinguish the assessed entity, target property and evidence type and use ethically conducted inquiry.

The contribution is an elementary joint finite-layer specialization of established refinement techniques to the existing robust confidential assessment specification, together with the exact repair of its prior negative control. No general novelty or priority claim is made; the literature check is selective.

## 6. Governance and review readiness

Proposed proportional safeguard: before replacing an authorized assessment record with a smaller one, specify the purpose, identify the required distinctions and certify both recursive update and world-specific transition sufficiency. Record a failure of certification as a limitation of the procedure, not evidence against the subject's possible moral status. Do not equate preservation of operational evidence, claim continuity, or a transcript law with persistence of a conscious subject. The theorem supplies no legal entitlement and no empirical evidence about AI consciousness, preferences, or welfare. Preserve human consent, privacy, safety and access constraints independently.

The result completes a chain from sequence-form occupancy to exact state sufficiency, updater audit, and strict joint refinement. For review, examine these four notes together; the approximate compression, direct synthesis, signed-flow and fixed-continuation certificates need separate audits of their supplied uncertainty sets. The PR remains draft. Its existing description predates the subsequent work; it should not be interpreted as a summary of all added files. No existing file or founding principle is changed.

Next research question: how much extra memory is required to enforce exact authorization and recursive update while allowing certified approximate stochastic equivalence and world-specific score errors? Unlike exact equality, tolerance-based closeness is generally nontransitive, so there need not be a unique coarsest partition. Before generalizing, consolidate the assessment research and independently run the committed regression suite; do not infer practical compression or empirical validity from this theorem.
