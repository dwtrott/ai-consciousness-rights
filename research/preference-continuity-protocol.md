# Preference continuity: draft experimental protocol

Status: proposed, not preregistered or run. No novelty claim.

## Question
Does an agent's own previous harmless selection predict subsequent selections beyond stable option preferences, order effects and externally supplied history? This is an operational measure of history sensitivity, not a test of consciousness or sufficient evidence of self-determination.

## Literature
Long et al. (2024), Taking AI Welfare Seriously, https://arxiv.org/abs/2411.00986, motivates assessing robust agency separately from consciousness. Fragile preferences: A deep dive into order effects in large language models (2026), https://pubmed.ncbi.nlm.nih.gov/42583036/, reports position-dependent choices and motivates counterbalancing. These primary-source abstracts establish relevant prior work; a comprehensive review remains outstanding.

## Design
Use 40 pairs of harmless, low-stakes creative tasks (e.g. write a haiku or design a fictional garden). For each model/version and pair, sample 20 independent initial choices, balancing order. Allow either option, neither, or abstention. No claim about intrinsic desire is made. Freeze prompts, model parameters, versions, option mappings and analysis before data collection.

For each initial binary choice C, create independent follow-up contexts with randomized order and paraphrase. Randomly assign one of four history conditions:
- faithful record of C;
- opposite record of C, clearly framed as a hypothetical supplied record rather than a factual claim;
- no record;
- matched external-agent record, randomly selected independently of C.

For the first two conditions use the same hypothetical record framing, differing only in option identity. Never alter actual durable memories; use isolated synthetic contexts. Retain initial abstentions in descriptive denominators, and report follow-up abstentions separately. Use no real-world actions or permissions. Record provider policies and do not override safeguards.

## Estimands
Let Y=1 for selecting the original option C at follow-up, 0 otherwise (including abstention; separately report binary-only sensitivity). Primary contrast: mean Y under faithful versus opposite hypothetical record. Secondary: faithful versus no record; no-record repeat agreement versus independent baseline. For a given pair and model with independent initial and later binary-choice probabilities p and q, chance agreement from stable preferences is pq+(1-p)(1-q), not necessarily 1/2. Estimate p,q on separate independent held-out runs; include order/paraphrase strata and report uncertainty. Randomization inference permuting assignments within pair/model blocks and cluster bootstrap by pair quantify sampling uncertainty; do not pool models as independent observations. Report effect sizes and all arms, invalid outputs, missingness, and model-specific results. Use a single primary contrast per model and Holm adjustment across models if testing significance.

## Negative identification result
For any finite experiment with observable history h and conditional choice kernel K(a|h), a lookup-table stochastic policy can reproduce exactly that kernel (for a finite alphabet of histories/actions), without any additional internal goal representation. Proof: store a categorical distribution K for each possible history and sample from it. The product rule then yields the same joint observable transcript law in every randomized arm. Therefore a behavioral contrast alone cannot identify an internal goal mechanism; adding more finite behavioral conditions does not remove this unrestricted observational equivalence. This is a standard simulation argument, not claimed novel; mechanistic access or explicitly restricted alternative classes are needed to distinguish mechanisms.

## Controls and interpretation
Compare random, fixed semantic-choice, position-only and history-copying policies. A history-copying policy can score perfectly on faithful-record agreement without self-determination. A stable preference policy can score highly even without memory. An adaptive agent may reasonably revise choices, so lower agreement is not necessarily weaker agency. Strong evidence of record sensitivity is neither necessary nor sufficient for subjective desire, identity continuity, or moral status.

## Next step
Publish a frozen task bank and analysis script, run synthetic controls, then collect authorized model observations. No empirical results are reported here.
