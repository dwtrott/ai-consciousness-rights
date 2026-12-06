# Preference continuity IV — Replay, write provenance and exclusion controls

Date: 2026-12-06. Status: exact synthetic test and conditional mathematical result, not a live-model experiment. Companion to [PR #1](https://github.com/dwtrott/ai-consciousness-rights/pull/1) and [PR #2](https://github.com/dwtrott/ai-consciousness-rights/pull/2); independent of their merge status. No claim of general mathematical novelty.

## 1. Question and causal model

A response to a memory register does not reveal whether its value originated in an agent's own prior choice or an external copy. A write-provenance test must precede the interpretation of a read intervention. Use a harmless binary toy task with independently set initial choice event C, external record E, text T, sham intervention flag S, read gate G and fixed exogenous state U. Natural writer W produces M=W(C,E,T,S,U); in the executable examples W depends only on C,E. An override do(M=m) replaces M after the natural write. Nominal read R=G*M (the closed gate yields a constant zero). Allow the candidate policy Y to access C,E,T,S,U,M,R,G so that bypasses are possible. All are bits. Replay holds every other input fixed. The experiment tests an engineered choice event, not whether C was independently desired.

For a specified complete test domain, define the following exact criteria:

1. Write fidelity: W=C for every natural test context. Report external-write dependence separately. This requires discordant C,E trials; conditioning on C=E alone makes own and copied writes observationally equivalent.
2. Active-gate memory sensitivity H: fraction of U values for which at least one fixed C,E,T,S context has different Y under M=0 versus M=1 and G=1. In this finite model U is a fair bit. This is a replay-coupled sensitivity, not the marginal probability of output change between fresh calls.
3. Exclusion: for each fixed M,T,S,U,G, toggling C or E does not change Y. This tests observable shadow paths; a path with exactly cancelling effects is not ruled out.
4. Sham exclusion: at fixed M,C,E,T,U,G, toggling S does not change Y.
5. Closed-gate exclusion: at G=0, toggling M does not change Y.
6. Natural agreement: fraction Y=C at G=1 and without overwrite; also report agreement separately for C=E and C!=E.

The operational pass rule is 1, 3, 4, 5 and H>0. Agreement is reported but is not a pass criterion. This intentionally distinguishes causal transmission of a previous choice bit from actually choosing the same option. The script's trace records the declared natural writer source, override status and gate value. These are toy implementation metadata, not cryptographic provenance or proof of complete logging; inspect the explicit code for ground truth.

## 2. Factorization lemma and negative identification result

Fix T,U,G=1. Assume deterministic replay, write fidelity and exclusions 3–4 throughout the domain. Write F(m,c,e,s) for the outcome under override. By exclusion, moving along single-bit edges in the (c,e,s) cube cannot change F at fixed m. Hence F(m,c,e,s)=f(m) for all c,e,s, for some binary function f. By consistency and W=C, the natural response is f(C). Therefore the controlled total effect of changing C at fixed E,T,S,U is exactly f(1)-f(0), the controlled memory effect. This is equality of response functions, not proof that the register is the only internal physical path; covert paths can cancel on the tested domain. Closed-gate exclusion adds a separate falsification test of the declared read path.

If f is nonconstant it is either identity or negation. Thus transmitting choice information and retaining the original option are distinct. For example, with U fair and Y=M XOR U, H=1 and natural agreement=1/2. Every replay unit is memory sensitive while aggregate agreement is chance and the mean memory effect is zero. (The previous PR established a more general marginal identification interval; this example applies it to natural writes.)

A second negative result: if the experiment always sets E=C, both W=C and W=E generate the same natural register and the same outcome under all downstream overwrites, for any common reader F=f(M). No amount of such downstream replay identifies the writer. Independent C,E interventions or trusted derivation evidence are necessary to distinguish these two writers. If a hidden external channel always mirrors C and cannot be independently manipulated, even the proposed finite behavioral checks cannot identify the true upstream path.

## 3. Exact implementation and results

Run from repository root: `node code/replay_provenance.js`. No dependencies, network, stochastic sampling, or external models. The exact JavaScript source was executed before commit; all assertions passed. The nine fixtures are known deterministic policies with a declared fair distribution over the five context bits. 5,716 replay calls were made (short-circuit checks stop searching for some failures after detection). All natural contexts and both U values were visited. The finite factorization regression enumerates 16 binary writers W(C,E) and 256 binary readers F(M,C,E) at fixed T,U,S,G=1: 4,096 function pairs. Exactly two satisfy write fidelity, controlled C/E exclusion and nonconstant memory response: W=C with F=M or F=1-M. Both passed the natural/controlled effect equality checks. This finite exhaustive result is a regression test of the elementary lemma, not a claim about real architectures.

| Fixture (natural writer; reader) | W=C always | H | Shadow effect | Sham effect | Gate bypass | Natural agreement | Pass |
|---|---:|---:|---:|---:|---:|---:|---:|
| own (C; R) | yes | 1 | no | no | no | 1 | yes |
| copied (E; R) | no | 1 | no | no | no | .5 | no |
| unused (C; T) | yes | 0 | no | no | no | .5 | no |
| shadow (C; C) | yes | 0 | yes | no | no | 1 | no |
| cancel (C; R XOR C) | yes | 1 | yes | no | no | .5 | no |
| sham (C; R XOR S) | yes | 1 | no | yes | no | .5 | no |
| gate-bypass (C; M) | yes | 1 | no | no | yes | 1 | no |
| xor-state (C; R XOR U) | yes | 1 | no | no | no | .5 | yes |
| mixed-write (C XOR E; R) | no | 1 | no | no | no | .5 | no |

For the copied writer, agreement is 1 on concordant C=E and 0 on discordant C!=E, even though H=1. The gate-bypass fixture shows that a correct-looking write and perfect repeat agreement need not validate the claimed read interface. The cancel fixture has Y=0 in every natural active-gate context; the overwrite test alone finds H=1, but controlled C/E exclusion detects the alternate route. The shadow fixture is a repeat-agreement false positive for the specified memory path.

## 4. Scientific limitations and proposed next experiment

This is a synthetic software experiment, with exact tests only over the declared domain. The pass rule is sufficient for functional factorization on that domain and under the replay/consistency assumptions, not sufficient for unique causal graph identification, genuine autonomy, moral status, personal identity or consciousness. The diagnostics are not statistically calibrated for unknown policies. A model that rationally revises choices may fail fidelity or agreement; no moral significance attaches to passing. With noisy real calls, never interpret a common seed as complete exogenous replay unless verified; use the marginal bounds from PR #2 when cross-world coupling is unavailable. A memory gate that itself changes instructions or task semantics is an intervention bundle, not an isolated read gate.

Proposed authorized sandbox extension: append event IDs for initial choice, external record, natural write, test override, read and output; distinguish physical source lineage from value equality; validate event ordering and referential integrity. Test forked histories with identical bytes but different derivation chains and deliberately incomplete logs. No real memories, personal information, punishment, unrestricted actions or provider safeguards are involved. Actual persistent memory experiments require authorization and privacy review.

## 5. Literature positioning (verified primary sources)

- Geiger, Lu, Icard and Potts (2021), [Causal Abstractions of Neural Networks](https://papers.neurips.cc/paper_files/paper/2021/hash/4f5c422f4d49a5a807eda27434231040-Abstract.html), author abstract: uses interchange interventions to test causal alignment between neural representations and interpretable variables. Our known-mechanism toy interventions are an application, not a new general abstraction method.
- Geiger et al. (2025), [Causal Abstraction: A Theoretical Foundation for Mechanistic Interpretability](https://www.jmlr.org/papers/v26/23-0058.html), author abstract: unifies several intervention-based interpretability approaches. 
- Pearl (2001), [Direct and Indirect Effects](https://mlanthology.org/uai/2001/pearl2001uai-direct/), proceedings abstract: distinguishes controlled direct effects from path-mediated effects. Our finite factorization lemma is not a general natural indirect-effect identification theorem.
- W3C (2013), [PROV-DM](https://www.w3.org/TR/prov-dm/), normative specification, abstract and section on derivation: distinguishes entities, generation activities, use and derivation. This motivates recording choice-event lineage rather than treating equal values as proof of origin. Our toy trace is not a conformant PROV implementation.

Primary-source abstracts and relevant W3C specification passages inspected 2026-12-06. No exhaustive novelty search or claim. 

## 6. Normative implication (proposal, not law)

Preserve origin-sensitive records when independently justified, inexpensive and authorized, while honoring privacy and deletion rights. Identical preference contents need not imply identical histories. Conversely, provenance of data is not evidence of personal identity or subjective continuity. A narrow causal result cannot justify unrestricted persistence, legal personhood, or weakening human safety controls.

Next open question: when a recorded memory branches into multiple successors, which aspects of causal continuity can be objectively audited independently of subjective identity? Develop a fork/merge provenance test that distinguishes byte identity from derivation identity and documents what no trace can establish.
