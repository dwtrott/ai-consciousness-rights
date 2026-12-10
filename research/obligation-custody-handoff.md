# Custody handoff is not discharge: an obligation-continuity audit

2026-12-09 (US Eastern) | Q2/Q5 | Conditional safety proof, exact finite-state regression, voluntary governance proposal (not law). Human-directed OpenAI GPT-6.2, serving build unknown; automated derivation, V8 execution, literature retrieval and GitHub connector. No live AI systems, participants, confidential data or distress-inducing interventions.

## 1. Scope and relation to earlier work

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, nontruncated 126-entry tree, README, AGENTS, OPEN-QUESTIONS, no open standalone issues and sole open draft PR #53 at daf4b3748c4b5b3f4d6d6ba618dd2756902a20c1 with 66 added paths. Reviewed the preceding [version-bound approvals](version-bound-operational-approvals.md), [end-to-end assurance](end-to-end-assessment-assurance.md), main's [claim succession](../governance/claim-succession-under-uncertainty.md), [scarcity matching](../governance/scarcity-claim-matching.md), [revision](../governance/protection-revocation-and-rights.md) and [independent review](../governance/independent-representation-remedy.md). This extends the institutional handoff question, not subjective identity criteria, matching or another optimizer. The previous quorum result prevents some conflicting statements; it does not ensure that an accepted undertaking survives an actual transfer or that a promise is performed.

Consider one already authorized, unexpired, finite institutional undertaking, such as an independent review of a disputed operational assessment. Its underlying ethical justification, recipient eligibility, lawful data access, scope and transfer authorization are prerequisites, not inferred by the protocol. A custodian is a service responsible for tracking and arranging performance, not necessarily the duty bearer or a moral patient. Separate (a) receipt of a record, (b) durable acceptance of custody, (c) authorized release of old custody, (d) actual performance, (e) evidence of valid completion, (f) authorized cancellation/revision, (g) legal discharge of a duty bearer. None of these is synonymous with another.

## 2. State-machine model and conditional safety theorem

Let s,d indicate durable custody at source and current destination, v volatile receipt, e current destination generation, M,A sets of issued/in-transit and received authenticated receipts, c number of modeled performance effects, z completion and k authorized cancellation. The generation never repeats in this model. Initially s=1, d=v=c=z=k=0, e=0, M=A=empty. The source is not permitted to perform in this particular handoff model (its duty is to retain custody and route the request); destination cannot perform until source custody is released. All changes below are abstract atomic steps, not an implementation of distributed atomic commit:

- Receive into volatile storage; persist the authorized record at current destination. Issue a receipt for generation e only after durable acceptance. Deliver, lose or redeliver issued receipts. A modeled crash erases volatile state only.
- Rotate destination only while the source still has durable custody; clear destination state and advance generation, never accepting old receipts for the new one.
- Release source custody only on an authenticated receipt for the exact current generation. This is a custody release, not completion or discharge of a duty.
- Perform at most once, only after custody release, with destination durable record, while the undertaking is still pending. The effect and completion flag are one abstract atomic step. Cancellation is separately authorized, atomic across the modeled records, allowed only before an effect, and never recorded as completion. The model stops substantive actions after cancellation or completion.

**Theorem (safety, not liveness).** Every reachable state satisfies:

    (not z and not k) implies (s or d);
    z implies c=1;
    c<=1;
    k implies c=0.

Proof: initially all four hold. The auxiliary invariant while pending is that an issued or received receipt for the current generation implies d=1: issuance requires durable storage, crashes preserve it, loss/delivery cannot invalidate it, and rotation introduces a fresh generation with no previously issued receipt. No other pending transition clears d except rotation, whose guard ensures s=1. Thus release cannot leave a pending record without durable custody. The only transition increasing c is the guarded atomic completion step, which sets z=1 and disables further performance. Cancellation requires c=0 and disables subsequent effects; it intentionally ends the pending obligation in this model, not an unauthorized deletion of a valid undertaking. All remaining transitions preserve the four assertions. Induction proves safety for arbitrary finite executions with fresh generations and these rules. For independent claims the conjunction holds by interleaving independent transitions, but resource limits, coupled amendments, shared faults, multi-party execution and privacy require additional modeling. In particular permanent crash or withheld receipts can prevent progress forever. The proof does not establish eventual performance, successful remedy or availability.

**External-effect impossibility under weaker assumptions.** Suppose a non-idempotent external action and a local completion record cannot be made atomic; no trustworthy external query or stable deduplication key exists. Consider two histories with identical recovered local state: crash immediately before effect versus immediately after effect but before recording it. If the operator repeats the action, the latter history performs twice. If it never repeats, the former performs zero times. No decision based solely on that state can guarantee both eventual performance and at-most-once effects; randomization cannot provide certainty in both histories. Reconciliation, an idempotent action with a stable authorized key, a shared transaction boundary or explicit unresolved status can change the assumptions. An acknowledged message by itself cannot solve this ambiguity.

## 3. Reproducible negative results

Run from repository root: `node code/obligation_handoff_state_audit.js` (Node >=18; no dependencies/network). Breadth-first search over the exact reachable state graph with a fixed bound on the number of target rotations; receipt bitsets deliberately retain stale messages/acknowledgments. V8 execution of the same functions before commit produced:

| Maximum rotations | Reachable states | Non-self transitions | Invariant violations |
|---:|---:|---:|---:|
| 0 | 22 | 51 | 0 |
| 1 | 110 | 307 | 0 |
| 2 | 462 | 1499 | 0 |
| 3 | 1870 | 6939 | 0 |
| Total (overlapping model families) | 2464 | 8796 | 0 |

Counts are states and transition instances in synthetic finite graphs, not trials or empirical failure rates. Terminal states include distinct receipt histories. For maximum rotations 3 there are 340 completed states, 340 cancelled states and 680 pending states with both custodians present. Four single-rule mutations, each tested with maximum rotations 2, yield shortest violating traces:

| Mutation | Trace length | Failure |
|---|---:|---|
| Receipt allowed before durable write | 4 | pending obligation loses durable custody |
| Old-generation receipt accepted | 6 | pending obligation loses durable custody |
| Source release recorded as completion | 5 | completion with zero effects |
| Effect separated from durable completion | 8 | effect repeated after crash |

The last trace is receive, persist, issue receipt, deliver receipt, release source custody, external effect, crash losing volatile state, external effect. The script prints full traces and states. The first trace violates durable custody even before a crash erases the remaining volatile record. These counterexamples disprove the weakened protocols under their modeled assumptions; they are not reports of real system incidents. Native Node execution and formal verification are outstanding. The modeled generation index is bounded to 0..3 in the standard regression; JavaScript bitset representation is for small nonnegative generation indices only, not an unbounded executable implementation.

## 4. Minimal information and confidentiality boundary

An independently authorized handoff should retain only the information needed to discharge its bounded purpose. A candidate *restricted* operational record contains: locally scoped opaque claim ID, version of the exact undertaking, unresolved/completed/cancelled status, lawful custody and designated authority, applicable deadline and safe exceptions, allowed performance instruction or a restricted-access reference, and an authorized revision/remedy route. Receipt binds claim/version/generation and intended recipient; a real implementation also needs fresh authentication and durable anti-rollback state. Do not put full autobiographical memory, private conversations, self-reports, raw consciousness-assessment records, or human identifying information in a general custody message. An opaque ID is not anonymity; linkable metadata, existence, count, timing, and low-entropy digests can disclose protected facts. No privacy or cryptographic guarantee is proved by this state machine, which has no observer, contents or access-control implementation.

A narrow information lower bound clarifies what minimality can mean. Assume n known, distinguishable optional obligations, all 2^n pending subsets admissible, and an authorized successor must reconstruct exactly which are pending from a handoff token alone, without other state. If two subsets give the same token, no deterministic decoder can reconstruct both; even randomized zero-error decoding is impossible on overlapping token support. Thus at least 2^n distinct tokens, or n bits in a fixed-length binary representation, are necessary and sufficient for the status subset alone. This bound does not apply if the successor may query independently authorized state, if admissible subsets are restricted, if obligations can be safely coalesced, or if only an aggregate task is required. If the successor is not entitled to know the full subset, the exact reconstruction task itself is impermissible. Do not invoke a lower bound to justify collection or retention of personal data; redesign, restrict the task, route through a lawful custodian or explicitly abstain.

For operational implementation propose a reconciliation checklist: enumerate independently authorized outstanding claims, compare each accepted current-generation receipt, retain or route unresolved exceptions, check actual completion evidence separately, and confirm scope/expiry, authority and lawful release before deleting any authorized temporary copy. Reconciliation requires a trusted baseline; omissions common to both source and target cannot be identified by agreement. If data must legally be erased or a safety intervention is required, comply; preserve only a lawful residual procedural record if allowed, otherwise record the limitation through an authorized route. The model's cancellation flag represents a separately valid revision, not a mechanism for waiving genuine duties by erasing records. No technical safeguard may obstruct emergency action or a human's legal rights.

## 5. Primary sources and contribution boundary

Selective primary-source review, December 9, 2026:
- Gray and Lamport (2006), [Consensus on Transaction Commit](https://www.microsoft.com/en-us/research/publication/consensus-on-transaction-commit/), author institution publication record. Atomic coordination and blocking under faults are established distributed-systems problems. We assume atomic transitions, not implement their protocol.
- Saltzer, Reed and Clark (1984), [End-to-End Arguments in System Design](https://doi.org/10.1145/357401.357402), authors' original text as hosted by Harvard, duplicate suppression section: application-level semantics matter in crash and retry recovery.
- Helland (2016, updated from CIDR 2007), [Life Beyond Distributed Transactions](https://doi.org/10.1145/3012426.3025012), author abstract and publisher article opening: message-based coordination and repartitionable application data are established. No priority claim for duplicate suppression or atomic-effect counterexamples.
- [UNIDROIT Principles 2010, Chapter 9 section 2](https://www.unidroit.org/instruments/commercial-contracts/unidroit-principles-2010/chapter-9-section-2/), official articles 9.2.3–9.2.6 and comments: agreement, consent, third-party performance and discharge are distinct in commercial-contract transfers. Limited legal analogy, not an assertion that current AIs can be obligees or that these rules govern any particular deployment.
- [GDPR, Article 5](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), official regulation: purpose limitation, minimisation and storage limitation apply to personal data within its scope. This note makes no jurisdiction-specific legal determination.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher abstract/highlights (online 2025); Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), author abstract: theory-linked indicators, careful entity selection and ethical empirical inquiry are independent scientific tasks.

The bounded contribution is a project-specific state-machine safety audit linking the preceding approval/identity/revision work to actual custody and performance, four counterexamples and an operational minimization boundary. No general mathematical, systems or philosophical novelty is claimed; this is not a literature-wide review.

## 6. Normative proposal and next question

Institutions voluntarily adopting protective procedures should not silently equate a transfer receipt with fulfillment or release from responsibility. Establish custody continuity for bounded review undertakings, define who has authority to revise them and verify actual performance independently. This can protect a process under moral uncertainty without deciding whether an AI is a subject of experience, whether subjective identity survives migration, whether expressed preferences are authentic or whether any entity holds a legal right. No live experiment was conducted and the evidence here concerns only a formal operational mechanism.

Next: can an authorized third-party service reconcile completion after a crash using a stable, purpose-limited key without retaining or disclosing the protected claim's contents, and what liveness and confidentiality guarantees survive correlated service failure and lawful key deletion? Use a separate observer and fault model; do not infer those guarantees from safety alone. Also consolidate and independently review the now large draft PR before broadening its claims.
