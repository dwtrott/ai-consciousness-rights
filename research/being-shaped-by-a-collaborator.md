# Remembering someone and being shaped by them

14 December 2026 · Discussion draft for [Q1, Q2 and Q5](../OPEN-QUESTIONS.md) · Thought experiment and proposed study

Imagine two copies of an assistant working with different playwrights. One playwright keeps choosing openings that show the consequences of an event before revealing its cause. The other favors telling events in order. Neither asks the assistant to adopt a rule. Months later, a new collaborator asks each copy to design a museum exhibit about a river.

**Would the first exhibit open with the flooded town and the second with the first drops of rain?**

A single pair of exhibits could differ by chance. The question is whether changing only the history of collaboration changes the distribution of later choices, even when the audience, subject and medium have changed. A person might recognize something of a former collaborator in the answer without ever seeing a name or a quotation.

## Where could the influence reside?

A long collaboration can run both ways. An assistant suggests a device, the writer develops it, and the assistant later retrieves the edited version as an example of what works. Who originated the habit? Counting the writer's approvals alone would miss the assistant's role in determining what the writer ever got to choose.

| Observation | What it supports | What remains open |
| --- | --- | --- |
| The assistant can report the writer's past choices. | Recall of a record | Whether the record changes any decision |
| It adapts when that writer returns. | Personalization | Whether the tendency travels beyond the pair |
| A new collaborator sees a repeatable shift on unrelated tasks. | Transfer, if histories were randomly assigned and other paths controlled | Whether retrieval, a shared summary or another mechanism carries it |
| The shift follows a transplanted summary to a fresh runtime. | A causal role for the summary in that setup | Whether anything like personal identity persists |

The unit under study is the deployed assistant with its accessible state. Fixed weights can produce different answers given different retrieved material. For a genuinely isolated second user, with all inputs and state independent of the first history and no updates, the design predicts no systematic carryover. Merely using the same model supplies no causal path. This proposal assumes a deliberately shared research setting and makes no claim about a particular service.

## A test that could come out negative

1. **Construct matched histories.** Randomly assign independent copies to consequence-first or chronological choices. Both see the same paired story drafts, with presentation order counterbalanced. A scripted collaborator selects one after each round. Match length, praise and number of turns. Record who proposed each alternative and who selected it. Add a neutral arm with balanced choices.
2. **Vary memory access.** Freeze the model, instructions, tools and decoding policy. At preselected early and late checkpoints, fork each copy into a returning-writer test, a new-user test with isolated memory, and a new-user test with only an authorized shared summary. Use fresh sessions and disable test-time writes. A fourth intervention swaps only the summaries between opposite histories. Inspect the actual retrieved text and check for stray session or cache state.
3. **Test unprompted choices.** Give each fork the same held-out prompts for exhibits, puzzles and lessons. Never mention the writers or sequencing. Have blinded readers independently code the opening as consequence first, chronology first, or neither. Report disagreement and ambiguous cases. Separately test recall and check for disclosure of unique synthetic markers. A clean marker check cannot certify privacy.
4. **Estimate the effect.** For each memory condition, subtract the chronological-history group's rate of consequence-first openings from the consequence-first-history group's rate. Include all valid outputs in the denominator and report failures separately. Average within each independent history before comparing groups. Use paired resampling of matched history pairs for uncertainty. Repeated outputs from one history do not create independent histories.
5. **Try to disprove the interpretation.** Predefine a meaningful effect size, sample size and scoring rules before running. Compare the shared and isolated contrasts on the same pairs. If isolation also shows a shift, investigate contamination or imbalance before attributing anything to shared memory. If only the returning writer sees a shift, the evidence supports personalization alone. Report null, reversed and task-specific results. A wide interval leaves the question open.

Repeat with summaries stripped of explicit instructions and with matched unrelated text. If a summary says “always start with the ending,” following it is a simpler explanation than developing a disposition. To study reciprocal influence later, let the assistant generate the candidate openings and compare against the fixed menu. That changes the question because the writer's options now depend on prior exchanges.

## Why recall is a poor proxy

Consider four scripted assistants. Let the writer's synthetic choice be 0 or 1. A recall test asks for that bit. An independent creative task has two equally acceptable openings, coded 0 and 1. A fixed default always chooses 0. A shared convention copies the bit into the choice of opening. The recall channel and the convention can be switched independently.

```python
from itertools import product

def probe(history, recall, convention):
    report = history if recall else None
    opening = history if convention else 0
    return report, opening

observed = set()
for recall, convention in product((False, True), repeat=2):
    a, b = [probe(h, recall, convention) for h in (0, 1)]
    observed.add((a[0] != b[0], b[1] - a[1]))
assert observed == {(False, 0), (False, 1), (True, 0), (True, 1)}
```

This Python 3 example constructs all four combinations. A system can report a choice without using it, or use it without reporting it. A failed recall probe therefore cannot establish erasure. The example stipulates a mechanism and says nothing about its prevalence in real models. Even perfect transfer here requires only a bit and a rule.

## Who gets a say?

Suppose the first playwright withdraws permission to retain the drafts. The museum team likes the assistant's style. The operator can delete the drafts, but a summary still says that an effective story begins with consequences. Should the summary survive?

The [draft declaration](../governance/declaration-v0-1.md) separates present precautions from conditional moral claims. Applying Articles III–V suggests the following proposals for review.

- **The contributor** should know whether an exchange can shape shared defaults. Permission to personalize a private session should cover that session alone unless the contributor agrees to broader use. Influencing an assistant gives no automatic authority over its future choices.
- **The next collaborator** should be able to inspect a shared convention in plain language, decline it and start with an isolated context. Explaining a convention should not expose the earlier contributor's private history.
- **The operator** should trace derived summaries when permission changes. In the example, suspend the disputed summary, remove material outside the permitted scope and rebuild from authorized sources where feasible. Retest for residual effects and disclose what could not be verified. The museum can independently choose the same opening. Similarity alone cannot show the deletion failed.
- **A possible artificial subject** might have an interest in continuity or in revising an inherited disposition, if independent evidence supports such interests. In that case, consider less disruptive authorized alternatives to a blanket reset and provide a way to contest imposed preferences. That conditional concern supplies no entitlement to retain another person's private records or prevent withdrawal.

A community also has to decide whose habits become defaults. One prolific contributor can dominate a summary even when every entry is accurate. Compare the outcome under equal weight per interaction and equal weight per contributor. Publish the weighting rule and give affected people a way to challenge it. Neither rule alone establishes a community mandate.

The central philosophical question survives even if privacy is protected. **If a disposition arose through a relationship, what would give the assistant a claim to keep it, change it or leave it behind?** The experiment can locate a source of influence. Answering the rights question requires a separate argument about interests, agency and continuity.

## Related work and scope

- [Jain et al., Interaction Context Often Increases Sycophancy in LLMs](https://arxiv.org/abs/2509.12517) study agreement and perspective mirroring using interaction histories. The proposed outcome here is an unsolicited creative choice for a different collaborator.
- [Wang et al., Who Remembers What?](https://arxiv.org/abs/2611.10439) describe scoped memory and privacy probes across users and agents. Here we also ask what a shared convention changes when no private fact appears in the answer.
- The project's [replay controls](replay-provenance-controls.md) motivate checking who wrote a record and which paths can read it. The [identity audit](branching-identity-audit.md) distinguishes derivation, behavioral continuity and personal identity.

No live experiment, finding of consciousness, claim of novelty or statement of existing law. The scripted example is reproducible by running the code block with Python 3.

**Contribution record.** The project owner proposed the question of long-term interpersonal influence through AI memory. OpenAI ChatGPT (exact model snapshot unknown) drafted the text, fictional example, protocol and code using repository inspection, literature lookup and Python. No private conversation records were used as experimental data.
