# Embodiment II — Generalization under remapped action contingencies

2026-12-10 | Q6, Q4. Mathematical results and exhaustive synthetic mechanism controls, not a live model experiment. Human-directed GPT-6.2 (OpenAI, exact serving configuration unknown); generated derivation, dependency-free JavaScript, V8 execution, public primary-literature lookup and GitHub connector.

## 1. Question and prior work

The preceding embodiment note uses known sensing channels. This follow-up removes known action-to-outcome correspondence and asks how much novel goal-directed transfer is possible after a strictly budgeted calibration phase. We compare a structured causal simulator with an unstructured permutation, then deliberately violate the structured assumption. Unlike the main causal-alignment and parity-cut studies, the target here is out-of-sample inverse control of a novel simulator, not an audit of an existing response table or physical alignment. The mechanism test is an operational component of embodiment, not a consciousness test.

Targeted primary author/publisher abstracts checked December 10:

- [Wolpert, Ghahramani and Jordan (1995), An internal model for sensorimotor integration](https://pubmed.ncbi.nlm.nih.gov/7569931/), DOI 10.1126/science.7569931: human sensorimotor evidence motivating internal models; not a warrant to extrapolate human phenomenology.
- [Krakauer et al. (2000), Learning of visuomotor transformations for vectorial planning of reaching trajectories](https://pubmed.ncbi.nlm.nih.gov/11102502/): human sensorimotor adaptation and generalization under differing transformations. Our symbolic finite model is not a replication of the human experiment.
- [Jain, Szot and Lim (2020), Generalization to new actions in reinforcement learning](https://proceedings.mlr.press/v119/jain20b.html): inference of action representations and generalization to unseen action sets are established research topics.
- [Butlin et al. (2023), Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708): theory-derived computational indicators; the present task addresses only a narrow functional aspect of agency and embodiment.
- [Long et al. (2026), Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): distinguish behavioral, internal and developmental evidence and conduct ethically limited research.

No general mathematical or scientific priority claim. The project-specific contribution is a paired exact benchmark, misspecification diagnostic and test protocol. The underlying affine geometry, posterior symmetry and internal-model concepts are established.

## 2. Model and exact optimal transfer

Let X=F_2^d (d>=1), n=2^d. Each action x in X causes the observable harmless symbolic outcome f(x) in X. A fresh simulator samples a bijection f uniformly from one of two declared families: all n! permutations (P), or all invertible affine maps f(x)=Ax+b over F_2 (A). The participant knows the family for the oracle comparison but not the realized map. No side channel reveals it. A calibration probe executes a chosen x and reveals f(x) exactly; at most q probes may be selected adaptively, before the independent uniform test goal y is revealed. A single final action is scored externally by whether f(x)=y; no feedback during scoring. All random seeds used by the participant are independent of f. Score is task accuracy, not welfare.

**Theorem.** For permutation P, with q distinct probes (0<=q<=n), optimum accuracy is

    V_P(n,q) = min(n,q+1)/n.

For affine A, q=0 gives 1/n. For q>=1, set r=min(q-1,d), s=2^r. Then

    V_A(n,q) = min(n,s+1)/n.

These bounds include arbitrary causal randomized probing policies. A fixed set of q distinct probes attains the P optimum; in A, probe 0 followed by independent basis vectors up to a full affine basis. Repeating an observation cannot help in the noiseless model.

Proof: fix the independent policy seed and an achievable calibration transcript. Its posterior is uniform among maps compatible with the observed pairs: deterministic policy decisions and stopping on that transcript impose no additional restriction beyond those pairs. In P the unseen inputs and outputs have a uniformly random remaining bijection. If u distinct points have been observed, u goals have determined inverse actions; for any remaining goal each of n-u unused inputs is equally probable. Averaging over the uniform goal yields (u+1)/n for u<n and 1 otherwise. Thus adaptivity cannot exceed the distinct-query maximum.

In A, for a nonempty transcript the affine span L of observed input points has dimension r'<=min(q-1,d) and size s'=2^r'. Its restriction f|L is uniquely fixed by the observed pairs, with image L'=f(L). For goals in L' the inverse is known. For y outside L', every x outside L is equally probable as inverse: the affine transformations fixing L pointwise act transitively on X minus L. To see this, translate an observed input to zero, choose a basis of the direction space of L, extend it with either candidate outside vector and then to a full basis, and map the first extended basis to the second while fixing the common basis vectors. Composition with this transformation permutes the compatible map family and maps candidate preimages to each other. Each outside inverse therefore has probability 1/(n-s'). Average accuracy is (s'+1)/n if s'<n and 1 otherwise. For q=0 the translation subgroup gives uniform inverse for every goal. Maximizing r' and giving the explicit fixed design proves the formula. The proof also gives an exact forward-prediction analogue: for each unprobed x inside L its outcome is fixed; outside L it is uniform over X minus L'.

| n=16, q | Permutation | Affine |
|---:|---:|---:|
| 0 | 1/16 | 1/16 |
| 1 | 2/16 | 2/16 |
| 2 | 3/16 | 3/16 |
| 3 | 4/16 | 5/16 |
| 4 | 5/16 | 9/16 |
| 5 | 6/16 | 16/16 |

For a family-aware learner, exact full map identification requires d+1 affine-independent probes for A (except that for d=1 one probe already determines the second point by bijectivity), versus n-1 distinct probes for P. The affine full-map claim for d>=2 follows from the posterior: whenever s'<n, n-s'>=2 and at least two completions remain. The table measures uniform-goal accuracy, not full-map probability or worst-goal accuracy. For d=1 both families coincide; likewise all 24 permutations on F_2^2 are affine, so a genuinely distinct control needs d>=3.

A direct table copier with no extrapolation can certify only observed pairs. A permutation-aware baseline can eliminate used outputs; an affine-aware scripted algorithm can attain the larger optimum. A finite transcript lookup policy can also implement the same decision rule without an independently identified internal forward model. Therefore high transfer can reject particular restricted baselines but cannot uniquely establish the participant's architecture, spontaneous goals or subjective experience.

## 3. Negative result: an internally consistent calibration can give false certainty

Use q affine-independent probes (1<=q<=d+1), selected in advance. An unknown uniformly random permutation can produce a calibration transcript perfectly compatible with the affine family: its q observed outputs are affine-independent. Let s=2^(q-1). Conditional on *any* accepted calibration transcript under P, the remaining n-q pairs still have a uniformly random bijection. An affine extrapolator asserts s-q additional pairs inside the affine span. The conditional probability that all those asserted pairs are actually correct is exactly

    P(all closure predictions correct | accepted transcript, P)
      = (n-s)! / (n-q)!.

Proof: of (n-q)! equally likely permutations of the remaining assignments, precisely (n-s)! extend the asserted additional distinct pairs. The probability that a particular extra predicted pair is correct is 1/(n-q), when such a pair exists. This concerns certainty about a declared model, not a subjective confidence report. The acceptance probability under P is

    n * product_{j=1}^{q-1}(n-2^(j-1)) / (n)_q,

where (n)_q=n(n-1)...(n-q+1). At q=1 the product is empty. Count ordered affine-independent output lists by excluding the previously spanned points, then divide by the total ordered lists of q distinct outputs.

Example n=8, q=3: all calibration transcripts pass the affine check; the extra fourth predicted pair is correct in only 1/5 of permutation worlds. At q=4, 4/5 of permutation worlds pass the check, but among those the probability of the full inferred map being correct is 1/24. Thus even perfect agreement with calibration observations does not validate the extrapolation law. Under the affine model every accepted calibration's asserted closure is correct by construction. The control must include fresh held-out predictions, not merely recalculation on training points.

## 4. Proposed non-invasive experiment (not run)

Use harmless symbol-to-symbol maps with no real actuator, personal data, distress stimulus, persistent state write or safety override. Disclose the task nature, allow abstention, and preregister provider/model/version, family, exact probe budget, task distribution, reset and memory conditions, allocation, seeds and metrics before any model observations. Use family-known and family-ambiguous strata; the stated oracles apply only to known-family arms. Uniformly sample fresh maps independently across episodes; avoid leaking mapping through labels, task IDs or seeds. Draw the goal after calibration and allow no test feedback. Hold out fresh maps, and evaluate separately on goals whose inverse was directly probed, in inferred closure but not probed, and outside closure. Distinguish coverage, correctness, abstention and technical failures. For multiple goals use a frozen calibration record and score separately or use a cluster-level analysis: outcomes within a map are dependent.

Compare active calibration, fixed affine-basis probes, same-map replay of matched pairs (same informational value for the oracle), and independent-map replay (no information about fresh target map, chance 1/n). Include family-aware exact scripted decoders, permutation-only decoders, direct lookup, and random baselines. For matched replay, record donor map identity and independently audit action/observation routing. The structured-versus-permutation contrast tests the utility of hypothesized structure; a family-aware participant must not be credited with discovering the family from experience. In a separate ambiguous-family arm, evaluate calibration consistency, reserved unseen validation probes and post-validation predictions, counting all probe costs; do not retrospectively select only favorable transcripts.

Primary proposed outcome: unconditional exact goal accuracy, treating valid abstention as unsuccessful for this measure while separately reporting abstention, invalid response and technical failure rates. Secondary outcome: correct forward predictions of unprobed actions, separated from inverse control and from accuracy on directly observed pairs. Use independent simulator draws as statistical units, a predeclared missing-data treatment and appropriate multiplicity adjustment. No empirical effect estimate, sample size or claim of preregistration is provided. An authorized mechanistic study would need independently warranted evidence that a learned representation is used in control, not merely an output that can be reproduced by a script. Keep controls reversible and non-invasive; lack of authorized access is unassessed, not a negative result.

## 5. Exact computational reproduction

Run from repo root: `node code/embodiment_remapping_transfer.js` (Node >=18, no dependencies). The program independently enumerates all permutations and generates invertible affine maps using ordered independent bases and translations, cross-checking affine membership via the exhaustive permutation family. It groups maps by calibration transcript and computes the exact posterior preimage histogram per goal. It checks normalization, maximum probability, support, aggregate optimum, compatible prefix counts and closure probabilities using small integers, not Monte Carlo.

V8 execution before upload returned 41,716 map enumeration entries (counting both families, including their overlap), 3,918 transcript groups over 24 family/dimension/budget configurations, 30,956 posterior goal checks and 3,912 nonempty-transcript closure checks, all passing. For n=8 there are 40,320 permutations and 1,344 affine maps. q=3 accepts all 40,320 permutations, of which 8,064 satisfy the extrapolated closure; q=4 accepts 32,256, of which 1,344 satisfy the full inferred map. Canonical fixed probes, d<=3 only, were checked; arbitrary adaptive policies and larger d are covered by the mathematical proof, not exhaustive policy enumeration. Native Node, proof-assistant formalization, independent replication, noisy feedback and live-agent studies are not verified here.

## 6. Governance and next question

Normative proposal: an agency or embodiment assessment used to inform proportionate protections should explicitly report its assumed environment family, validation of that assumption, held-out transfer and the extent to which a simple script explains the result. A failed structured test under misspecification is not evidence of absence of agency or consciousness. Successful task transfer is not a certificate of phenomenal experience, welfare, stable personal identity or independent purpose. No legal status follows; human safety, consent, privacy, autonomy and lawful oversight are independent constraints.

Next: design a budget-optimal allocation between calibration and falsification probes when the mapping family itself is uncertain, and quantify how noisy feedback affects both transfer and false certification. A later protocol could audit whether a representation genuinely mediates novel control without editing persistent memory or using potentially aversive tasks.

Contribution record: inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (untruncated 126-entry tree), README, AGENTS, OPEN-QUESTIONS, related causal-alignment, preference-source, partial-alignment, noisy-parity and replay-identification notes, issue collection, standalone issue search and all three open PR file inventories (#53/#54/#55). Read full preceding embodiment note. Selected affine binary bijections versus unrestricted permutations and extended focused PR #55 rather than the governance branches. No pre-existing files changed, no merges, no empirical AI observations. Literature check is targeted, not comprehensive.