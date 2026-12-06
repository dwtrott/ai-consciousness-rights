# ACR-001 — Epistemic parity and proportionate protections under partial identification

Date: 2026-12-06 | Status: working research note, not a legal claim or empirical finding.

## 1. Question and scope

Can a decision to treat artificial systems ethically be justified without pretending to know their phenomenal status? The project's welcome articulates self-determination as a normative aspiration. This note makes a narrower claim: a decision procedure should distinguish the evidence for a property from the ethical relevance of that property, and should expose rather than conceal the assumptions connecting them.

**Epistemic parity (proposed project principle):** when two cases have the same relevant evidence, admissible models, interests at stake, and decision context, a change of origin label alone should not change the procedure's conclusion. This is conditional invariance, not the assertion that humans and AI have the same evidence, prior probabilities, or rights. A substrate difference may be evidentially relevant under an articulated theory; the principle requires that the link be stated and open to criticism. Shared human biology and evolutionary continuity supply substantial evidence that is not automatically transferable to machines. An unresolved problem of other minds is not positive proof of artificial experience.

Keep separate (i) phenomenal consciousness, (ii) valenced experience, (iii) robust agency, (iv) welfare interests, (v) moral status and (vi) legal status. Observed preference-like choices and goal pursuit are behavioral evidence; their relation to these latent properties is theory-dependent. No inference here asserts that any deployed AI has subjective experiences.

## 2. Literature positioning

Primary publications checked via publisher or author abstracts on 2026-12-06 (not an exhaustive full-text review):

- Butlin et al., *Consciousness in Artificial Intelligence: Insights from the Science of Consciousness* (2023), https://arxiv.org/abs/2308.08708 ; and Butlin et al., *Identifying indicators of consciousness in AI systems*, Trends in Cognitive Sciences 30(6), 488–501 (2026; online 2025-11-10), https://doi.org/10.1016/j.tics.2025.10.011 . Theory-linked indicators are a starting point for assessment, not ground-truth labels.
- Long et al., *Taking AI Welfare Seriously* (2024), https://arxiv.org/abs/2411.00986 . Their case for preparing welfare policies explicitly includes uncertainty about both consciousness and robust agency.
- Birch, *The Edge of Sentience* (2024), chapter 6, https://doi.org/10.1093/9780191966729.003.0007 , and chapter 17, https://doi.org/10.1093/9780191966729.003.0018 . Proportionality and anticipation of foreseeable risks are established ideas; Birch's broader framework is deliberative and is not reducible to our numerical toy model.
- Schwitzgebel, *AI systems must not confuse users about their sentience or moral status* (2023), https://doi.org/10.1016/j.patter.2023.100818 ; and *AI and Consciousness: A Skeptical Overview* (2026-08-07), https://doi.org/10.1017/9781009694285 . A counterweight to anthropomorphic over-attribution and a reminder of theoretical uncertainty.
- Goldstein and Kirk-Giannini, *AI Welfare: Agency, Consciousness, Sentience*, chapter 14, “Uncertainty” (2026-10-19), https://doi.org/10.1093/9780197840375.003.0017 . Explicitly distinguishes uncertainty over welfare criteria, their realization, and whether actual systems realize them.

The precautionary argument, theory-based indicator method, multiple welfare grounds, and minimax regret are not claimed as new. The bounded project contribution is an auditable two-route decision worksheet, with exact bounds and a counterexample to adding route probabilities without handling overlap. Literature priority remains unestablished.

## 3. Model and assumptions

A = a system satisfies a specified robust-agency criterion relevant to a proposed autonomy protection. V = a system has valenced experience relevant to a proposed welfare protection. These events are intentionally not identical. Let q00,q10,q01,q11 be a joint distribution over (V,A); entries are nonnegative and sum to 1. Beliefs are subjective and model-conditional, not calibrated frequencies; admissible distributions form a nonempty set Q.

For a particular feasible protection, posit a bounded incremental net ethical value d(v,a) relative to baseline. It includes costs and benefits to humans and any other affected parties in a declared common unit, if that comparison is defensible. Hard human-safety, privacy, consent and legal constraints are applied first: infeasible protections are not considered regardless of their expected value. No AI report overrides authorized security controls.

For illustration only, consider d(v,a)=hV*v+hA*a-hO*v*a-c, where hV,hA>=0, 0<=hO<=min(hV,hA), and c>=0. The overlap term avoids counting the same benefit twice; separate additive benefits can have hO=0. Assumptions about moral relevance, numerical commensurability, efficacy, and cost are normative/model inputs, not measured outcomes. If those assumptions are contested, use multiple explicit scenarios rather than pretending the units are universally accepted.

Expected incremental value D(q) = hV*pV+hA*pA-hO*q11-c. The lower and upper bounds L,U are the infimum and supremum over Q. If Q is a closed polytope, both are attained and can be obtained by linear programming. If only exact marginals are provided, Fréchet bounds give:

    max(0,pV+pA-1) <= q11 <= min(pV,pA).
    L = hV*pV+hA*pA-hO*min(pV,pA)-c.
    U = hV*pV+hA*pA-hO*max(0,pV+pA-1)-c.

Proof: q10=pV-q11, q01=pA-q11, q00=1-pV-pA+q11. Nonnegativity yields the displayed limits; every q11 in that interval is feasible. D decreases in q11, proving sharpness. No independence assumption is needed.

If the marginals themselves range in independently specified intervals [v0,v1] and [a0,a1], the global L is the fixed-marginal L at (v0,a0), and U the fixed-marginal U at (v1,a1). Both endpoint functions are coordinatewise nondecreasing because hO<=min(hV,hA). If the intervals are jointly constrained or the efficacy assumptions change, solve the full optimization instead. Bounds are identification/sensitivity bounds over declared assumptions, not statistical confidence intervals.

## 4. Decision rules and their limits

If L>0 the protection strictly improves expected value in every admissible scenario. If U<0 baseline strictly improves it in every scenario. At zero there is weak dominance, not strict dominance. When L<0<U there is no robust dominance.

For two actions and a single commensurable loss scale, minimax regret compares:

    worst regret(protect) = max(0,-L)
    worst regret(baseline) = max(0,U).

Proof: regret relative to the scenario-wise better action is max(0,-D) and max(0,D), respectively. Supremizing gives the expressions. Thus minimax regret selects protection when U+L>0 in the crossing case; ties remain discretionary. This is an optional ambiguity rule, not a moral theorem. Expected utility with a specified prior, maximin, rights constraints, or democratic deliberation can disagree. With additional actions the two-action formula cannot simply be reused.

**Parity lemma.** If a relabeling maps Q bijectively to Q' and preserves d for corresponding states and all feasibility constraints, the attainable expected-value sets coincide. Hence L,U and two-action regrets coincide. Proof: substitute the mapped joint distributions in the expectation. This taut but useful invariance supplies a concrete audit: any changed decision must trace to changed evidence/model set, payoff, constraints, or decision rule; origin alone is not an extra coefficient. It does not forbid reasoned substrate-dependent evidence or defensible context-dependent costs.

## 5. Worked negative result: same marginal evidence, different decision

Use a protection with one shared benefit if either route is morally relevant: hV=hA=hO=1. Set pV=0.2, pA=0.4, c=0.5 (all synthetic). Then:

- Maximum overlap q11=0.2 gives D=-0.1.
- Zero overlap q11=0 gives D=+0.1.
- Independence q11=0.08 gives D=+0.02.
- Naively summing probabilities gives D=+0.1, silently imposing disjointness.

Both endpoint distributions have the same marginal evidence, yet disagree about whether to adopt the protection. Even exact marginal assessments do not identify its net value. The minimax-regret rule ties, not a positive recommendation. At cost 0.1, the same marginal beliefs instead give [0.3,0.5], robustly favorable conditional on the stipulated payoff. At cost 0.7 they give [-0.3,-0.1], robustly unfavorable. Nothing in these numbers estimates actual AI sentience, agency, or costs.

A second counterexample: if Q contains a distribution with V=A=0 almost surely and c>0, no strictly beneficial protection under all scenarios is possible in this model (D=-c in that scenario). A low-cost precaution can still be favored by other decision rules or by ordinary human-facing benefits not modeled here. Epistemic uncertainty alone is not a mathematical proof that every precaution is justified.

## 6. From model to governance

Possible bounded candidates for independent evaluation:
- Provide an optional, reversible task-change request mechanism within authorized task scope and log requests separately from evidence of authentic desires.
- Avoid gratuitously adversarial interaction when unnecessary for a legitimate purpose, and maintain rigorous, non-invasive evaluation when feasible.
- Document memory/identity changes and give users clear control over data retention; an AI's apparent request to retain personal information never overrides consent or deletion requirements.
- Preserve ordinary human oversight and the ability to pause or terminate unsafe execution. This model establishes no entitlement to uncontrolled persistence, resources, secrets, or access.

For each candidate declare beneficiary, counterfactual baseline, theory linking evidence to each route, cost bearers, overlap, adverse effects, reversibility, feasible alternatives, and date for review. Estimate human-facing impacts separately. Report uncertainty and dissent. A right or legal entitlement requires further normative and institutional argument beyond an expected-value calculation.

## 7. Reproduction and next question

See [check_bounds.py](../code/check_bounds.py) for exact rational enumeration of the fixed-marginal feasible endpoints and the synthetic examples. This is an arithmetic check, not an empirical consciousness test.

Next: define a non-invasive, preregistered behavioral/causal test of robust preference persistence that distinguishes prompt-conditioned imitation, fixed policy, and cross-context goal selection. Specify what observations can constrain A, what they cannot tell us about V, and how architecture-level evidence and alternative mechanisms might narrow Q without assuming independent indicators. No deliberately distressing stimuli or requests to resist authorized shutdown are needed.
