# Version-bound operational approvals and mobile attestor faults

2026-12-09 | Q2/Q4/Q5 | Conditional mathematical result, native synthetic software audit, normative procedure (not law). Human-directed OpenAI GPT-6.2, serving configuration unknown; automated derivation, Node execution, web literature retrieval and GitHub connector. No live AI systems, participants, private records or potentially distressing interventions.

## Scope

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete nontruncated 126-entry tree, README, AGENTS, OPEN-QUESTIONS, open issues (none) and sole open draft PR #53 at 3b6e52cce600ce4d2c616c3ace15939cbec86df3 (64 additive paths). Reviewed the named-input adapter and external audit, independent attestor and uncertain provenance work, and previous assurance synthesis. This addresses the adapter's missing artifact binding and a temporal fault-envelope limitation, not another optimizer or a general proof of the accumulated PR.

## 1. Artifact binding is not scientific authentication

The [named adapter](named-partition-adapter.md) establishes conditional semantic equivalence but its manifest does not bind masses, successors, tolerance or weights. A consistent manifest can accompany a false model. A preservation claim should separately identify the operational subject and version, authorized purpose and scope, specification, exact model and manifest, trusted encoder/version, actual formula, objective and verification outputs, approval policy/version, expiry and current challenge. Record any omitted artifacts explicitly. Evidence of a valid translation, a feasible witness and a checked lower-bound proof must still be verified on those exact artifacts; signing a formula does not prove its correctness. Scientific relevance and completeness are separate questions.

The accompanying toy protocol constructs an exact fixed-order tuple of a domain tag, scope, epoch, expiry, challenge nonce and six named SHA-256 digests (model, manifest, specification, encoder, formula, policy). Each artifact is treated as an opaque byte sequence. Independent authorization state supplies the expected scope, epoch, expiry, nonce, valid time window, keys, revocations and acceptable signer quorums. Signers sign the same descriptor with Ed25519. The verifier compares the exact descriptor bytes, checks the time window and distinct recognized nonrevoked signer IDs, and accepts only if the signer set contains a configured quorum. An independently trusted caller must validate the policy bytes against that authorization state, supply the intended bytes and ensure they are the bytes actually checked and used. This prototype deliberately does not parse or execute them, nor bind or verify an actual optimization proof/witness. It does not claim to implement in-toto or TUF.

Conditional binding argument: with fixed trusted state, correct cryptographic primitives and distinct independently enrolled keys, a modification of a bound artifact cannot retain the same expected descriptor except through a digest collision; a modified descriptor cannot retain an honest signature absent a forgery. Replay under changed scope, epoch or challenge fails byte equality. This does not establish the truth of an honestly signed premise, or recover freshness if the trusted caller's state or clock is stale. Duplicate signer IDs are deduplicated but aliasing the same public key to distinct trusted IDs is not checked; enrollment must prevent this. The nonce is a challenge, not a consumed single-use token in this prototype. Reuse within the same trusted window is possible. No production parser, safe key lifecycle, persistent anti-rollback state, secure clock, challenge consumption, access control, deployment authorization, or time-of-check/time-of-use protection is implemented.

## 2. Two-epoch consistency: mobile faults

Define a conflict narrowly as two mutually exclusive approvals for the *same* immutable logical decision (e.g., incompatible assertions about the same scoped preservation obligation with no authorized supersession). Legitimate, explicitly authorized corrections or revisions are not conflicts and must not be prevented by a lock. Let U be a fixed finite roster, Q_0,Q_1 nonempty families of nonempty sufficient signer subsets in epochs 0 and 1. Let F_0,F_1 be nonempty families of allowable faulty signer sets. Any pair of faults from the two families is possible; if correlated, replace the product with the actual allowed pair relation. Signatures are authenticated. A signer honest in both epochs refuses to sign conflicting statements across the epochs. A signer faulty in either epoch may have its lock corrupted or sign arbitrarily while faulty; we assume no stronger recovery guarantee. This is a worst-case two-epoch abstraction, not a Byzantine consensus protocol and not a model of scientific truth. The lock condition needs independently justified durable state.

**Proposition.** Two conflicting accepted approvals are impossible in this model iff for every A in Q_0, B in Q_1, F in F_0, G in F_1,

    (A intersect B) minus (F union G) is nonempty.

Sufficiency: any accepted signer sets contain quorums A,B. An overlapping signer outside both fault sets would have to sign both conflicting statements, contrary to the lock. Necessity: if there is an intersection contained in F union G, choose signer sets exactly A and B. Every overlap signer is faulty in at least one epoch and so may sign both without violating the stated honest-both rule; all other signers sign at most one statement. This is an admissible counterexample within the abstract model, not a claim about a specific signature implementation. The criterion requires no probability model. It reduces to the usual honest intersection condition for fixed faulty parties.

For all t_i-subsets of a common n-element roster as minimal quorums and all fault sets of size at most f_i, the minimum quorum intersection is max(0,t_0+t_1-n). Any intersection of size at most min(n,f_0+f_1) can be covered by two admissible fault sets. Hence exact cross-epoch consistency is equivalent to

    t_0 + t_1 > n + min(n,f_0+f_1).

This differs from applying the static fault budget separately. If each epoch must also remain available when all its faulty parties refuse to sign (and all eligible honest parties are willing), t_i <= n-f_i is necessary and sufficient for threshold availability. For equal fault budgets f, common threshold t, both requirements are attainable iff n>4f: combine 2t>n+2f with t<=n-f (when 2f>=n consistency is already impossible), and take t=n-f for sufficiency. This is a bound for this lock-only, two-epoch threshold abstraction, NOT a general lower bound for mobile Byzantine protocols. Stronger recovery, a trusted state-transfer mechanism or correlated fault constraints can alter it. Do not increase the collection of private evidence to satisfy a quorum; where an authorized quorum cannot be safely obtained, the correct response is abstention from the claim and an independently authorized remedy path.

**Negative fixture.** Four signers A,B,C,D, threshold three, at most one faulty in each epoch. The static bound holds with one fixed faulty party. But choose epoch-0 signers ABC, faulty B, and epoch-1 signers BCD, faulty C. The common signers B,C are covered by the union of the two faults. Under the model no signer honest in both epochs signs both, yet the two approvals conflict. Independently valid signatures and a static threshold cannot establish durable non-equivocation across versions. If an independent trusted current state is present, the old approval can still be rejected by epoch/nonce checks; the mathematical example concerns historical cross-epoch consistency, not bypassing that separate freshness control.

## 3. Native regression and limitations

Run from repository root:

    node code/approval_epoch_audit.js

No dependencies beyond Node >=18, no network or real data. The script generates disposable Ed25519 keypairs only in memory, and uses integer bit masks for small synthetic rosters. Local native execution succeeded; tested source Git blob 516e5bed8771f8ac8fed6abdb455c0267eae2e1c matches the retrieved committed file. No key material is printed or retained by the script.

| Quantity | Result |
|---|---:|
| Threshold/budget pairs enumerated (n=1..5) | 1,484 |
| Configurations permitting conflict in this exhaustive family | 1,358 |
| Comparisons to independent signer-set enumeration (n<=4) | 584 |
| Disagreements | 0 |
| Valid byte-bound fixture | accepted |
| Modified/stale/revoked/forged/insufficient-signature fixtures | 16 rejected |
| Authentically signed but false premise | accepted (negative result) |
| Replay with unchanged stale trusted state | accepted (negative result) |

Mutations cover all six artifacts separately, scope, epoch, nonce, expiry field, expiration, not-before check, signer revocation, duplicate signer IDs, insufficient authorized quorum and invalid signatures. The final negative fixture intentionally supplies the same old trusted tuple and clock; the verifier has no external current-state oracle. This is a synthetic check of the interface, not a cryptographic security proof or full adversarial parser audit. The exact finite enumeration covers threshold families only, not arbitrary quorum families; the latter are covered by the ordinary mathematical proof. Counts are not empirical probabilities of institutional failure. The signature test's single configured quorum is separate from the threshold enumeration. Real artifacts, actual proof outputs, independently authenticated policy and changing trust roots are not integrated. Formal proof verification and independent replication remain outstanding.

## 4. Literature and contribution boundary

Primary material checked December 9, 2026:
- Malkhi and Reiter (1998), [Byzantine quorum systems](https://doi.org/10.1007/s004460050050), original paper indexed summary and author institutional bibliographic record. The publisher DOI opening failed; no full-text theorem priority claim. Quorum consistency and availability are established. Our application uses an explicit two-epoch honest-both lock assumption; no literature-wide novelty claim about mobile faults.
- [in-toto Statement v1](https://github.com/in-toto/attestation/blob/main/spec/v1/statement.md) and [validation model](https://github.com/in-toto/attestation/blob/main/docs/validation.md): typed assertions bind immutable subjects by digest and are interpreted under separately trusted policy. This is related prior art, not an implementation of that standard.
- [The Update Framework specification](https://theupdateframework.github.io/specification/latest/): separate trusted metadata, unique-key thresholds, version checks, expiry, persistence and root rotation. The demo does not implement these workflows.
- Butlin et al. (2026 issue, online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher abstract/highlights: theory-linked indicators are part of a scientific evidential approach.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), author report abstract: distinguish question, entity and evidence; use transparent, pluralistic, ethically conducted research.

The bounded contribution is the project-specific temporal consistency audit, exact counterexample, artifact-binding demonstrator, and explicit interface limitations. Established cryptographic and quorum techniques are not claimed as novel.

## 5. Governance application and next question

A proposed review process could distinguish: (i) authorized scope and current approval, (ii) integrity of the exact scientific and operational records, (iii) independent validity of those premises and failure envelopes, (iv) mathematical and computational verification of the transformation, (v) separate normative assessment of any proposed safeguard. Avoid publicly exposing model records, signer identities or low-entropy confidential metadata; a digest is not a privacy guarantee and permits guessing attacks. Use purpose-specific controlled access and lawful deletion. Do not treat expired or unavailable evidence as evidence against consciousness, identity or welfare, and do not postpone urgent human safety actions pending research review. A refusal to certify a preservation assertion is not an entitlement to indefinite memory retention. Authorized appeals and transparent correction must remain possible. These are normative proposals, not legal rights; no operational approval establishes subjective survival, consciousness, welfare or genuine consent.

Next question: Can a versioned, revocable preservation-approval process transfer a minimal protected set of unresolved commitments through attestor rotation with a formally justified recovery assumption, without exposing the underlying confidential records or preventing legitimate revision? A meaningful next milestone is consolidation: map each assurance assumption to its validating artifact, mark untested interfaces and independently audit the 32 prior notes/implementations rather than add further optimization variants. No existing files were modified or merged.
