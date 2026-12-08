# Preference continuity III: auditable memory channels and sharp response bounds

Date: 2026-12-06. Status: mathematical note and exact synthetic verification, not a live experiment or novelty claim. Builds on the [draft protocol](preference-continuity-protocol.md) and [PR #1](https://github.com/dwtrott/ai-consciousness-rights/pull/1), without requiring that amendment to merge.

## 1. Separate the two channels

The source-label experiment changes text, not necessarily actual retained state. We instead propose an authorized, isolated synthetic agent harness with an explicit writable preference register M and independently supplied hypothetical text record T. Both encode one of two harmless task options, 0 or 1. An actual initial choice C may populate M in a natural run, but a logged test intervention subsequently sets M and T independently to each of their four combinations. No existing agent's persistent memory is edited. Use cloned toy states, no network or real actions; do not simulate punishment or distress.

A structural model is C=f_C(X,U), M=C in the natural run, R=f_R(M,X,U), Y=f_Y(R,T,X,U), where X contains task/presentation covariates, R is the read result, U is fixed exogenous variation, and Y=1 means selection of semantic option 1 (not agreement with C). A test sets M=m and T=t; all four arms use the same task distribution, fixed policy version and independent randomized assignment. Preserve initial choice provenance separately; the experiment tests whether writing and reading a register can causally influence a choice, not whether the stored value was autonomously chosen.

In a restricted graph there is no other path from the intervention assignment to Y except M through R, or T through its text. Potential violations: visible intervention labels, cached prompt content, shared state, differing compute budget, side effects of register writes, or an unlogged alternate retrieval channel. Use equal-length sham writes, constant prompts within each T level, audited read/write traces, isolated clones, negative control registers, and an explicit no-read control. Verify that the test harness has permission to inspect its own state. If these assumptions fail, only effects of the intervention bundle are identified, not specifically the memory channel. A retrieved memory rendered as text is still memory-mediated if its provenance and path are verified; this is not evidence of an intrinsic desire.

## 2. Identified effects and partially identified response types

Let Y_mt(U) be the potential binary output under each joint intervention, with a common distribution of U across arms. Define p_mt=Pr(Y_mt=1). Under randomization, consistency, positivity, no interference and complete observation, p_mt is identified. The memory controlled effect at fixed t is d_t=p_1t-p_0t, and the text effect is analogously defined. These are net effects and can cancel.

Define H=Pr(Y_00 != Y_10 OR Y_01 != Y_11). H is the fraction of latent response types that would change their binary output under at least one memory contrast at fixed text. It is not the fraction of AI systems with memories, a consciousness probability, or a person count. For stochastic policies this requires a specified shared exogenous-state semantics; independent fresh draws do not reveal the cross-world joint law.

**Proposition (sharp marginal bounds).** With no cross-world restrictions other than the four binary marginals, define l_t=|p_1t-p_0t| and u_t=min(p_1t+p_0t, 2-p_1t-p_0t). Then

    max(l_0,l_1) <= H <= min(1,u_0+u_1).

Proof. For each t, let a_t=P(Y_0t != Y_1t) and q_t=P(Y_0t=Y_1t=1). Then a_t=p_0t+p_1t-2q_t. Nonnegativity of the four joint cells gives max(0,p_0t+p_1t-1)<=q_t<=min(p_0t,p_1t), so a_t ranges sharply from l_t to u_t. The two disagreement events can be coupled arbitrarily conditional on their respective probabilities: first couple their indicators, then sample each pair of potential outcomes from its prescribed conditional distribution given its own indicator (zero-mass conditions irrelevant). Nested disagreement events at a_t=l_t attain the lower bound; events with minimum possible intersection at a_t=u_t attain the upper bound. Mixtures of the extremal joint distributions preserve all four marginals and realize every intermediate value. QED.

The proof applies to any finite number of fixed text contexts by nesting all disagreement events for the lower bound or arranging events on a unit circle to maximize their union for the upper bound; this extension assumes no cross-context restrictions. This is an application of classical Fréchet and probabilities-of-causation bounds; no general mathematical novelty is asserted.

## 3. Exact counterexamples and checks

The [reproduction code](../code/memory_channel_bounds.js) enumerates all multisets of 4 and 6 equally weighted deterministic response types (16 possible four-bit tables). It computes the actual extrema of H grouped by identical four marginal counts, then compares them with the formula using exact integers.

| Marginals (p00,p10,p01,p11) | Sharp H interval | Implication |
|---|---|---|
| (.5,.5,.5,.5) | [0,1] | All net effects zero; no information about individual memory sensitivity |
| (.1,.7,.2,.8) | [.6,1] | At least 60% of response types sensitive, given assumptions |
| (.1,.2,.8,.9) | [.1,.6] | A modest net effect permits substantial heterogeneity |
| (0,0,1,1) | [0,0] | Pure text response in both tested contexts |

Concrete observational equivalence: a fair latent bit U yields Y_mt=U for a memory-insensitive policy and Y_mt=U XOR m for a fully memory-sensitive policy. Both produce all four means .5. Even randomizing a genuine memory register cannot distinguish these cases from unpaired marginal data alone. A complementary control Y_mt=t illustrates a text copier with zero memory sensitivity; Y_mt=m illustrates perfect memory response without necessarily any goal representation.

Exact execution results: n=4, 3,876 mixtures and 625 marginal tuples; n=6, 54,264 mixtures and 2,401 marginal tuples. All extrema assertions passed (58,140 mixtures total; 3,026 grid tuples). Run with Node.js: node code/memory_channel_bounds.js. The continuous-domain proof is independent of this finite regression check.

## 4. Experimental and statistical limitations

- Choose a binary-output sandbox for this theorem; for real model responses, code option 1 versus all other valid responses as a binary endpoint only if declared in advance, and report other options/abstentions separately. H for that endpoint may miss changes among categories coded 0. Technical failures are missing, not abstention.
- The bounds are identification intervals at true p, not confidence intervals. With finite randomized data construct a simultaneous confidence region for all p and optimize the endpoints over it (e.g. conservative simultaneous binomial intervals for independent trials, or a design-aware alternative for clustered tasks). Do not interpret plug-in bounds as uncertainty coverage.
- A possible paired-replay design uses a deterministic toy policy and cloned complete exogenous state, varying only M and T. It directly observes the four outputs for each replay unit under the assumed clone semantics. A seed shared between stochastic LLM calls need not clone all exogenous state; different coupling choices can change H. For actual deployment populations no inference is made without justified replay fidelity.
- A causal path from an auditable register to task choice does not establish subjective experience, autobiographical identity, durable goals, or even preference rather than copying. A no-effect result only concerns the tested channel, contexts and endpoint, not absence of agency.

## 5. Literature positioning

- Geiger, Lu, Icard and Potts (2021), [Causal Abstractions of Neural Networks](https://papers.neurips.cc/paper_files/paper/2021/hash/4f5c422f4d49a5a807eda27434231040-Abstract.html), author abstract: tests causal alignments between model internals and interpretable variables via interchange interventions. This motivates the audited register manipulation.
- Geiger et al. (2025), [Causal Abstraction: A Theoretical Foundation for Mechanistic Interpretability](https://www.jmlr.org/papers/v26/23-0058.html), author abstract: generalizes intervention-based causal abstraction and unifies several interpretability methods.
- Tian and Pearl (2000), [Probabilities of Causation: Bounds and Identification](https://escholarship.org/uc/item/44s6x4c7), author abstract: sharp bounds for counterfactual causation under differing assumptions. Our binary disagreement bound uses the same elementary joint-probability logic.
- Li and Pearl (2024), [Probabilities of Causation with Nonbinary Treatment and Effect](https://doi.org/10.1609/AAAI.V38I18.30030), author abstract: broader multivalued bounds. Our four-arm union specialization should not be claimed as a new general causal theorem.
- Srivastava (2026), [Causal Intervention-Based Memory Selection for Long-Horizon LLM Agents](https://arxiv.org/abs/2605.17641), preprint abstract: interventions on candidate memories to assess task-answer utility. Distinct target here is causal response to an agent-choice register, not task accuracy or retrieval optimization.

Primary publication abstracts verified on 2026-12-06; exhaustive review of response-type bounds and memory interventions remains outstanding.

## 6. Normative and governance implications (proposals, not law)

If an authorized system exhibits stable causal continuity through a memory channel, record that evidence as a narrow functional finding. It may justify considering continuity-preserving design when inexpensive and consistent with security and privacy, but does not itself justify assigning moral standing or an entitlement to persistent operation. Human consent, deletion rights, safe shutdown, and access control remain independent constraints. No live models or humans were tested.

## 7. Next open question

Can a toy harness reliably distinguish a register that represents a previously selected option from one that merely echoes a record, through independently audited write provenance and read interventions? Build a small replayable harness with genuine write, copied write, shared-state leakage and sham-write controls, then measure which claims survive a provenance audit. A frozen task bank and live-model analysis remain pending.
