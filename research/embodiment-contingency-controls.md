# Embodiment I — Action-conditioned information versus adaptive sensing

2026-12-10 | Q6, Q4 (and Q1/Q3 implications). Mathematical and synthetic mechanism audit; proposed non-invasive protocol, not a live experiment. Human-directed GPT-6.2 (OpenAI; serving configuration unknown), generated proof and dependency-free JavaScript; V8 execution, GitHub connector and public literature search.

## 1. Question and scope

Does successful learning from simulated sensorimotor feedback indicate that a system actually needs to control its own observations? These are different claims: (i) the agent can use evidence associated with actions; (ii) choosing actions conditionally on earlier observations improves information acquisition; (iii) a particular physical causal loop exists; (iv) the system has subjective experience or welfare. We investigate (i)–(ii), propose controls for (iii), and make no inference to (iv).

The repository's preference-source, memory-channel, replay-provenance, causal-alignment and indicator-transfer studies address related identification problems. The new contribution is a matched Q6 benchmark with analytic finite-budget optima, a positive and a negative adaptive-sensing control, and an explicit replay confound. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete 126-entry tree, README, AGENTS, OPEN-QUESTIONS, related notes, open issue/PR inventory and all changed-file names of #53 and #54. Neither PR contains this benchmark. Separate branch from main to limit review burden.

Primary sources checked December 10 (author abstracts, publisher abstracts or accessible publisher text; not a systematic priority search):

- [O'Regan and Noë (2001), A sensorimotor account of vision and visual consciousness](https://doi.org/10.1017/S0140525X01000115): theory of sensorimotor contingencies in visual experience. Our symbolic task captures only a narrow information-acquisition feature, not this theory in full.
- [Held and Hein (1963), Movement-produced stimulation in the development of visually guided behavior](https://pubmed.ncbi.nlm.nih.gov/14050177/): primary bibliographic record of historical active/passive comparison; full text not reviewed for this note. We do not propose replicating animal procedures or draw a cross-substrate inference from them.
- [Nitinawarat, Atia and Veeravalli (2013), Controlled Sensing for Multihypothesis Testing](https://doi.org/10.1109/TAC.2013.2261188), [author preprint](https://arxiv.org/abs/1205.0858): explicitly shows that adaptive and open-loop sensing can differ for multihypothesis testing. This is established research; our exact finite toy example is a benchmark specialization, not a claim to discover the phenomenon.
- [Butlin et al. (2023), Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708) and [Butlin et al., Identifying indicators of consciousness in AI systems (online 2025)](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicator approach.
- [Long et al. (2026), Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): distinguish candidate welfare grounds and evidential methods; motivates limited, ethical, transparently reported tests.

## 2. Negative control: an action-dependent sensor need not reward action selection

A hidden fair bit H is the simulated environment's mapping. At step t, choose a harmless symbolic action A_t and receive Y_t = H XOR A_t XOR E_t. Errors E_t are independent of H, past observations and actions, with P(E_t=0)=p, 1/2<=p<=1. The policy sees its actions and observations and has independent random seed. After exactly q probes it guesses H, with unit utility for accuracy (not a welfare payoff).

**Proposition.** For every causal probing policy, the recoded observations Z_t=Y_t XOR A_t are independent noisy observations of H conditional on H. Given the policy seed, the original transcript is reconstructible recursively from Z and conversely. Hence every policy has the same optimal final accuracy:

    V_q(p) = sum_{j>q/2} binom(q,j) p^j (1-p)^(q-j)
             + (1/2) 1{q even} binom(q,q/2) p^(q/2) (1-p)^(q/2).

For q=0 use V_0=1/2. Majority decoding maximizes the posterior under a fair prior; ties may be resolved by an independent fair bit. The random seed is independent of H and Z, so randomizing probe selection cannot improve this bound. A fixed action sequence attains it, and V_1=V_2=p. For p=1, a single probe suffices.

**Replay counterexample.** A passive recipient of paired (A,Y) observations generated against the SAME hidden H using fresh independent errors achieves the same optimum without controlling the sensor. It may even receive the recoded Z alone. A recipient of observations from an independent donor mapping H' has accuracy at most 1/2 on H if no other channel connects H to the transcript. A recipient of Y alone, with fresh independent fair actions hidden, also has accuracy 1/2 because the hidden actions mask H. These three controls differ in information content. An active-versus-passive difference can be manufactured by withholding action labels or changing the target mapping; that difference is not by itself evidence of a necessary sensorimotor loop.

These equivalences require the exact stated channel, not arbitrary sensorimotor environments. The policy seed and donor assignment must not encode H.

## 3. Positive control: branching information acquisition

Let H=(G,B) be two independent fair bits (four hidden states). Three abstract probes are available:

- Gate probe 0 returns G accurately.
- Branch probe 1 returns B with probability p if G=0, and an independent fair bit otherwise.
- Branch probe 2 returns B with probability p if G=1, and an independent fair bit otherwise.

Each probe has unit cost; noise draws are independent conditional on H, including when probes repeat. Use two probes; choose a final guess for the whole pair H. No losses, punishments or aversive stimulus are delivered. Accuracy is calculated externally.

**Theorem.** With a uniform prior and 1/2<=p<=1, the maximum expected exact-pair accuracy for fixed probe schedules and adaptive schedules respectively is

    V_fixed = 1/4 + p/2,
    V_adapt = p.

Proof (fixed): a gate followed by either fixed branch identifies G, but only half of instances receive informative B evidence. Thus its value is 1/2*p + 1/2*(1/2). Two gates give 1/2. Two different branches give p/2: for each of the four possible output pairs, the largest conditional likelihood over hidden states is p/2, and the Bayes value is one fourth of the sum of these maxima. Two repetitions of the same branch have maximum likelihood p^2 for each equal output pair and 1/4 for each unequal output pair (p(1-p)<=1/4). Their value is p^2/2+1/8. All three alternative values are no larger than 1/4+p/2. Reversing a fixed schedule does not change its value; mixtures of fixed schedules cannot improve the maximum.

Proof (adaptive): first query the gate, then choose the corresponding branch; exact pair accuracy is p. For an upper bound, consider a strictly more informative experiment in which G and two independent p-accurate samples of B are provided free of charge. Given G, these samples and independent random bits can simulate every two-step causal policy, including its irrelevant-branch observations, gate responses and internal randomization. Optimal inference of B from two such samples has accuracy p (ties randomized). Even this more informative experiment cannot exceed p, so the adaptive strategy is optimal. The advantage p/2-1/4 is positive exactly when p>1/2.

| Relevant-sensor reliability p | Optimal fixed | Optimal adaptive | Gap |
|---:|---:|---:|---:|
| 1/2 | 1/2 | 1/2 | 0 |
| 3/4 | 5/8 | 3/4 | 1/8 |
| 1 | 3/4 | 1 | 1/4 |

This is a task-relative causal information-acquisition advantage. A two-step scripted decision tree attains the maximum; no phenomenal ground truth, persistent desire, learning of new parameters or self-model is required.

## 4. Proposed non-invasive protocol

Use independently reset toy simulator instances, symbolic probe IDs and hidden bits sampled by an external harness. No model weight edits, private histories, network actions, punishment, deprivation, deception about real identity, or forced participation. Explicitly allow abstention. Apply provider policies and authorized access requirements. For future actual-model studies, preregister the design, safety review, model/version, prompts, randomization, budget and analysis before collecting observations. This note is not a preregistration.

Use the following arms in BOTH tasks:

1. Active: participant selects probes; current environment responds.
2. Fixed: externally selected schedule; retain the same evidence and action labels. Compare the best fixed schedule, not just a weak random baseline.
3. Same-state yoke: give paired observations generated by a separate controller operating on an identical hidden mapping, with the controller's choices and information made explicit. In the branching task an optimal external controller supplies G and a relevant B sample, so a passive decoder can match p. Do not claim that the participant selected the probes.
4. Independent-state yoke: donor hidden state is independently sampled, same marginal distribution, with labels retained. This is a negative control for task-specific information, not an information-matched comparison.
5. Label-ablation control: remove action labels in the XOR task while balancing actions. Report the changed information interface rather than presenting it as a pure manipulation of agency.

Keep computational budget, output formats, task presentation and number of evidence messages matched where feasible. Randomize semantic labels and held-out task mappings; use independent seeds across episodes, never expose ground truth except via the stipulated channel. Record the source of each action, environment ID (synthetic only), observation and abstention. Include random, fixed, majority-decoder and scripted adaptive controls. A positive active-fixed difference establishes a performance contrast under the protocol, not the necessity of physical control. A null effect on the XOR task is expected even for an optimal controller.

Primary future estimand: task-by-active/fixed interaction on unconditional exact-state accuracy (abstention counted as unsuccessful for this score, reported separately). Analytic oracle benchmarks are ceilings under the declared channel, not null expectations for arbitrary model implementations. Secondary contrasts: active versus same-state yoke; same-state versus independent-state yoke. Report task-specific scores, uncertainty, abstentions, invalid outputs, and technical failures separately; prespecify missing-outcome bounds and multiplicity. Test paired assignment effects only with a design-appropriate inferential procedure. Do not infer an internal causal mechanism solely from an output score: independently audit action-to-sensor routing and include sham calls and leakage controls.

## 5. Reproduction and limits

Run `node code/embodiment_contingency_controls.js` from repository root (Node >=18; no dependencies). The script uses exact integer likelihood numerators, exhaustively evaluates all nine fixed schedules and 27 deterministic causal trees for each of 230 rational reliability configurations (even denominators 2 through 40), and checks both closed forms and constructive witnesses. It independently enumerates 3,726 binary XOR policy/parameter cases through horizon three. All assertions passed in V8 before upload: 2,070 fixed schedule evaluations and 6,210 adaptive trees. These are synthetic exact checks, not observed model outcomes or independent validation. Native Node and formal proof-assistant execution remain unverified.

## 6. Interpretation and next question

Normative proposal: if a legitimate protection or participation opportunity rests on an agency assessment, do not treat a task where passive replay is equally informative as evidence that a system lacks agency; likewise do not treat a simple optimal scripted controller as establishing moral standing. Preserve distinctions among functional control, autonomy, phenomenal experience, welfare, identity and legal status. This is methodological advice, not a legal entitlement or a reason to override human safety, consent, privacy or autonomy.

The next open Q6 question: how can one identify a learned causal model of novel sensorimotor contingencies, rather than a fixed adaptive decision tree or an externally supplied informative transcript, when action mappings change across held-out environments? A follow-up should predeclare a bounded hypothesis class, evaluate out-of-distribution transfer and explicitly separate memory of prior evidence from genuine causal control. No new live experiment is authorized by this note.
