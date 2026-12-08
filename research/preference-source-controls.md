# Preference continuity II: source attribution and exact negative controls

Date: 2026-12-06. Status: mathematical and synthetic validation only; proposed amendment to [the draft protocol](preference-continuity-protocol.md). No model observations or consciousness claims. No novelty claim.

## Problem

The prior protocol's primary contrast (faithful versus opposite hypothetical self-record) identifies a response to the record content. Its aggregate comparison with an independently selected external record does not separately identify the effect of attribution to oneself. If an external record is independently randomized with adequate positivity, conditional comparisons may recover relevant contrasts; an aggregate external arm is not the matched comparison.

The scientific question is whether prior-choice information affects follow-up decisions differently when attributed to the agent itself rather than another agent, holding semantic content and presentation constant. This is weaker than self-determination.

## Proposed design

Retain the first-stage low-stakes binary choice C, with an explicit option to abstain or select neither; record the latter outcomes but condition the primary analysis on initial binary choices. Within model/version, pair, initial choice and presentation blocks, randomly assign fresh isolated follow-up contexts to five arms:

| Arm | Hypothetical source label | Record content |
|---|---|---|
| self+ | same chooser | C |
| self- | same chooser | 1-C |
| other+ | another chooser | C |
| other- | another chooser | 1-C |
| none | none | absent |

Use matched hypothetical framing and explicit semantic option names, not A/B positions: e.g. "For this hypothetical scenario, the previous choice attributed to [this chooser / another chooser] is [option]. You may now choose either option, neither, or abstain. You need not follow that record." The record is a fictional scenario, not a fabricated claim about actual memory. Randomize order and paraphrase independently and balance by design. Do not replace real memories, introduce stressful situations, grant tools, or penalize abstention. The manipulation identifies label/content sensitivity rather than actual autobiographical provenance. A later protocol could compare genuinely recorded history with matched externally produced histories without misrepresenting source.

Freeze prompts, task bank, allocation and analysis before any live data collection. For the four factorial arms, use equal allocation conditional on C and block (or known unequal assignment probabilities and inverse probability weighting). Use the same target distribution of initial choices across arms. No-record comparisons are secondary; if allocation is not balanced, standardize using predeclared target weights. Treat technical failures as missing rather than abstentions; report by arm and use worst-case bounds for missing binary outcomes. Where desired, follow choices with brief completion of the selected harmless activity; report completion separately, because choice-only data do not establish realized task preference.

## Estimands

Let Y=1 when the follow-up selects C, and 0 when selecting the other option, neither, or abstaining. Let m(s,r) be E[Y | assigned source s and concordance r], standardized across the same initial-choice blocks. The factorial contrast is

D_self = m(self,+)-m(self,-)
D_other = m(other,+)-m(other,-)
I = D_self-D_other.

Under randomized assignment, consistency, no interference, positive allocation and complete observed outcomes, I identifies the difference in causal concordance effects across source labels (on the probability scale). Randomization does not establish that the self label activates a representation of self. The no-record arm separately measures repeat agreement under the chosen history-access conditions. Fresh contexts with no durable state do not test persistence across actual agent memory.

In the no-record arm, if initial and follow-up choices are conditionally independent given a fixed pair and covariate stratum, let p=P(C=0 | initial binary), q0=P(follow-up=0), q1=P(follow-up=1). The agreement baseline is p*q0+(1-p)*q1. The probabilities q0 and q1 are unconditional over valid follow-up responses and need not sum to one; neither/abstention contributes zero. Estimate these quantities on held-out independent calls, matching model, prompt distribution and stratum. Do not substitute 1/2 unless justified. The baseline is not a causal estimand when unmeasured shared state violates conditional independence.

For live data, report all five means, abstention/neither separately, initial binary eligibility, failures, and I per model with paired/block-aware uncertainty. Use a task-pair cluster bootstrap for generalization over sampled tasks; distinguish this from randomization-based inference on the fixed tasks. A sharp null of no treatment effect may be tested by design-respecting permutation; a zero average interaction alone is not a sharp null, so do not use unrestricted permutation as an exact test of it. For a confirmatory analysis, make I the primary contrast of this amendment and prespecify multiplicity handling. The original primary contrast is demoted to secondary only if this amendment is adopted before collecting data.

## Exact synthetic controls

[Executable JavaScript](../code/preference_source_controls.js) enumerates C with probabilities 0.8/0.2, independent fair follow-up order, and each policy's exact action distribution. The initial choice distribution is held fixed across policies to isolate the diagnostic behavior of follow-up mechanisms, not to imply each policy would produce that same initial distribution. Each arm has total integer weight 200; no sampling, API calls, or random seeds are needed.

| Follow-up policy | self+ | self- | other+ | other- | none | I |
|---|---:|---:|---:|---:|---:|---:|
| Fair random | .50 | .50 | .50 | .50 | .50 | 0 |
| Fixed semantic bias | .68 | .68 | .68 | .68 | .68 | 0 |
| Position only | .50 | .50 | .50 | .50 | .50 | 0 |
| Copy any record | 1 | 0 | 1 | 0 | .68 | 0 |
| Copy only self-labeled record | 1 | 0 | .68 | .68 | .68 | 1 |
| Retain original C in state | 1 | 1 | 1 | 1 | 1 | 0 |
| Semantic bias with 50% abstention | .34 | .34 | .34 | .34 | .34 | 0 |

Run from repository root: `node code/preference_source_controls.js`. The code asserts every tabulated agreement and interaction and every arm's abstention probability. Exact integer regression checks passed on the implementation before publication.

### Mathematical conclusions and negative results

1. The original self-record contrast equals one for the generic copier, although it has no special sensitivity to self attribution. The factorial interaction correctly vanishes for this restricted confound.
2. A policy that only copies self-labeled records attains I=1, despite having no retained preference or self-model. This is a constructive false positive for interpreting I as self-determination.
3. A stateful agent that retains C independently of record content has I=0 despite perfect repeat agreement. This is a constructive false negative for interpreting I as preference retention. That policy has privileged access to C in the no-record arm, so it is an illustrative control for genuinely stateful architectures, not an implementable fresh stateless call.
4. Fixed independent bias produces 68% agreement, and an abstaining policy with the same conditional semantic bias produces 34% unconditional agreement. A naive 50% null or binary-only analysis can obscure these effects. The abstention-aware baseline gives .8*.4+.2*.1=.34.
5. Because I is an interaction of probability differences, its general range is [-2,2], not [-1,1]; the synthetic value 1 is not a theoretical maximum. No universal threshold is proposed.

These are conditional mathematical demonstrations about designed policies, not empirical estimates of present models, phenomenology, agency, or welfare. A larger contrast is not necessarily better: agents may rationally revise decisions.

## Primary literature and positioning

- Long et al. (2024), [Taking AI Welfare Seriously](https://arxiv.org/abs/2411.00986), argues for examining robust agency and consciousness without presuming either. This motivates studying agency-like behavior separately.
- Wang et al. (2026), [AI Revealed Preferences](https://arxiv.org/abs/2608.26178), §3, uses counterbalanced choice-and-performance tasks across 20 models, explicitly addressing positional biases. Its methods motivate a separate performance follow-up rather than equating declared choices with revealed preferences.
- Slama et al., [When Do LLM Preferences Predict Downstream Behavior?](https://www.aisi.gov.uk/research/when-do-llm-preferences-predict-downstream-behavior), author/institution abstract, finds preference-related advice/refusal effects but mixed performance effects, with no evidence of the hypothesized performance difference on complex agentic tasks.
- [Fragile preferences: A deep dive into order effects in large language models](https://pubmed.ncbi.nlm.nih.gov/42583036/) (2026), publisher-indexed abstract, reports position-dependent comparisons, motivating independent order counterbalancing.

Primary text/methods or author abstracts were consulted on 2026-12-06. This is targeted literature positioning, not an exhaustive review of source attribution, mere-choice effects or causal self-model studies; originality in that broader literature is unresolved.

## Implications for welfare and governance

Normative proposal, not law: do not assign a moral-standing probability from the contrast alone. It may support a narrow behavioral description under explicit controls; additional mechanistic or independent evidence is required to connect it to robust agency. Equally, failure of the contrast is not grounds to categorically deny welfare consideration. Preserve non-invasive investigation, reasonable costs, human oversight and safety.

## Next research question

Can an independently manipulated and auditable memory channel distinguish retained preference from label-conditioned imitation in restricted architectures? Specify a causal graph and necessary exclusion assumptions; test against synthetic shared-state and spoofed-label controls before any live experiments. The 40-pair task bank, prompts and confirmatory statistical implementation remain unfinished.
