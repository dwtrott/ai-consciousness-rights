# Fallible provenance disclosure: shared fault budgets and semantic verifier failures

2026-12-08 | Q4/Q5 | Conditional mathematical result, exact synthetic regression, proposed audit controls. Follow-up to [uncertain provenance and minimum disclosure](uncertain-provenance-disclosure.md), draft PR #53. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated derivation and V8 regression, primary-source web research and GitHub connector. Main inspected at fffb5d3832c4b541876600ebcbb30cab9d4f6dbe; recursive inventory, README, AGENTS, OPEN-QUESTIONS, constrained-provenance-sat, fallible-reviewer-calibration, previous disclosure note and all open issue/PR summaries reviewed. The only open item was PR #53 (four files at inspection). No live systems, personal data, or new permissions.

## 1. Question and assumptions

The preceding note assumed truthful map-only disclosure. How much redundancy is necessary if disclosure is itself fallible, and when does coding fail entirely?

Retain a fixed undirected measurement multigraph A on finite state tokens X, with deterministic binary readout f and signature s(f) given by endpoint XOR on each record. Let T be the nonself positive-weight target pairs, D the weighted sum of their parities, and H=1{D>0}. Every world has the same record endpoints, target, scope and context. A finite family of provenance maps i specifies subsets of record coordinates B_ij and a nonnegative integer budget b_i. Maps must include actual possibilities. The verifier knows i and intends to send a fixed binary word c_i of length k, chosen before observing the outcome. The recipient sees measurement transcript y and received word z.

First assume a *shared additive budget*: selecting a record domain costs one fault unit and may arbitrarily flip any subset of its records. Flipping a disclosure bit costs one further unit. A world may spend at most b_i units in total. Record domains may overlap, and undeclared records are exact under that map. No independent probability model is imposed; the budget and bit-local semantics must be independently justified. In particular one semantic failure of a verifier may alter many bits at once; this is NOT covered merely because a message is binary. Section 4 treats a more general joint-mask model.

## 2. Exact shared-budget criterion

For maps i,j define R_ij by maximizing

    b_i + b_j - |P| - |Q|

over sets of selected record domains P from map i and Q from map j, with |P| <= b_i and |Q| <= b_j, for which their union of records covers the measurement boundary of some vertex cut S crossing a target pair. Define R_ij=-1 if no such cover exists. The value is the maximum remaining combined budget for disclosure errors in a pair of potentially contradictory worlds.

**Theorem.** Uniform identification of H, of D, and of all target parities (equivalent here) is possible iff

    Hamming(c_i,c_j) > R_ij  for every ordered pair i,j, including i=j.

Proof: two worlds (i,f) and (j,g) with distinct target parity can have the same y only if the records on which their signatures differ are covered by the union of the two selected domain masks. Those records form the measurement boundary of S={x:f(x) XOR g(x)=1}; the differing target crosses S. A shared received word z requires the Hamming distance between intended codewords to be no greater than the sum of the residual per-world budgets, by the triangle inequality. Therefore any contradictory pair implies distance <= R_ij. Conversely take a maximizing cut and domain selections when R_ij >= distance. Let f be identically zero and g be the indicator of S. On differing measurement coordinates in the first mask take g's bit, otherwise take f's bit; differences not in the first mask are covered by the second. The resulting y obeys both budgets for records. Split the differing codeword coordinates into two parts within the respective remaining capacities, taking the second word on the first part and the first word elsewhere. This constructs a common z; the sum of capacities is sufficient, including unequal capacities. Since some positive-weight target crosses S, H(f)=0 and H(g)=1, as well as different D and target parity vectors. This proves necessity even for H alone. For empty T identification is trivial. A transcript with no feasible world is an inconsistency, not a certificate.

Self-pairs matter: if R_ii >=0 then no map-only word can repair that map's intrinsic ambiguity, even with unlimited length. If all self-pairs pass, the code design is a finite distance-constrained labeling problem: assign binary words with distances >=R_ij+1 wherever R_ij>=0. A sufficient, not necessarily optimal, construction is to color the conflict graph (edges R_ij>=0) and repeat each bit of a fixed-length color label R_max+1 times, where R_max is the largest edge threshold. With no conflict edges no disclosure is needed. The clean-disclosure case of the preceding note imposes distance >=1 on every conflict edge. If all record faults instead have their own separate budget and disclosure errors have separate per-world bit budgets e_i,e_j, each conflicting edge needs distance >e_i+e_j. This follows by the same two-world proof with independent budgets, not independent random errors.

Implementation: enumerate domain unions together with their minimal selection costs; larger costs for an identical union cannot increase R. Enumerate target-crossing vertex cuts and map pairs, or equivalently test deletion connectivity for each pair of masks. The reference is exponential in the number of vertices/domains; no scalable optimal code search or general complexity improvement claimed.

## 3. Sharp example and negative result

Four parallel records of one target pair; map A has domains {1,2},{3},{4}; B has {1},{2},{3,4}; each b=1. Each self-pair is nonconflicting because two domains in either map cover at most three records. Mixed conflict requires selecting the size-two domain in both maps. Thus R_AB=0: all remaining fault budget is exhausted to make the measurement transcript ambiguous.

- No disclosure: transcript 1100 can come from target parity 0 in A and 1 in B.
- Shared budget: code A=0, B=1; one bit is necessary and sufficient even though that bit can be corrupted in some worlds. A contradictory measurement transcript requires both worlds to spend their only fault unit on records, so neither can also alter its bit.
- Separate budgets of one record-domain failure and one bit error per world: distance >=3 is necessary and sufficient, hence at least three bits. Repetition 000 versus 111 achieves it.
- Separate semantic verifier fault that can send an arbitrary valid codeword, in addition to the record fault: no finite code length suffices. With y=1100, A can send its own valid word and B can falsely send A's valid word. Authentication of sender or error correction of transmitted symbols cannot distinguish those worlds.

This shows why a single attestation's apparent reliability must not be inferred from its length, signature, or repetition. Conversely treating every fault budget as independent and simultaneously attainable can overstate the information required. A shared-budget guarantee is appropriate only when the actual coupled fault constraints are substantiated, not assumed for convenience.

## 4. General correlated verifier faults

Let each scenario specify a family of allowed *joint* masks on the disjoint union of measurement and disclosure coordinates. A world can arbitrarily flip any subset of a chosen joint mask (downward closure). Such masks can include overlapping instrument and verifier dependencies, including one domain that corrupts all disclosure bits. Write E(S) for the measurement boundary of a cut, and Z_ij for positions where c_i and c_j differ.

**Criterion:** uniform target identification holds iff no i,j, target-crossing S, and allowed joint masks C from i and E from j satisfy

    E(S) union Z_ij subseteq C union E.

The proof is exactly the common-transcript construction on concatenated signatures (s(f),c_i): assign the second world's bit on differences covered by the first mask, the first world's bit on remaining differences, and use the f=0 / g=indicator(S) witness. This does not assume disjoint domains or separate budgets. The additive-budget theorem is a special case in which each attestation bit is a singleton fault domain distinct from all record domains. If an allowed fault is more constrained than arbitrary subsets (e.g. can flip an entire block only), the mask envelope remains sufficient for identification but the converse need not hold; use actual error sets for a sharp result. No general semantic authentication or cryptographic construction is claimed.

## 5. Reproducible synthetic regression

Run `node code/fallible_provenance_disclosure.js` (Node >=18; standard JavaScript, no dependencies). The theorem implementation calculates R by enumerating cuts and minimal union costs. The independent oracle enumerates every latent binary labeling, actual selected domain subset, subset of flipped records and disclosure bit error pattern within the shared budget, then tests intersection of transcript sets with opposite target parity. It does not use the R calculation. Test cases: three and four parallel records; three-vertex triangle; triangle with a repeated edge; all set partitions of records, budgets 0,1,2; additional overlapping domains for four-record cases; all listed singleton targets; length 0 through 3 and every possible Hamming distance. For each distance, one codeword is zero and the other has d one bits; this is without loss for symmetric bit-local errors. Comparisons include pairs of equal maps with distance zero (actual self-pairs); equal-map comparisons with distinct hypothetical codewords are oracle tests of the pairwise inequality, not implementable single-map code assignments.

| Quantity | Count |
|---|---:|
| Ordered map-pair / target / length / distance comparisons | 125,640 |
| Comparisons with opposite target parity and common transcript | 59,419 |
| Equal-map zero-distance comparisons | 1,104 |
| Comparisons with R=0 and distance=1 | 9,417 |
| Assertion failures | 0 |

The shared-budget one-bit and no-bit cases were independently checked with the transcript oracle. Separate-budget length check uses the distance theorem; the semantic-fault case checks an explicit record-mask witness, not a comprehensive joint-mask regression. The general joint-mask theorem is proved above but not independently exhaustively tested here. All comparisons are deterministic integer bit masks; counts are combinatorial, not empirical rates. V8 executed the regression before upload; native Node, Lean, larger code lengths, stochastic calibration, optimal general code design and real-world validation remain outstanding.

## 6. Literature and interpretation

Primary publication material inspected 2026-12-08:
- Hamming (1950), [Error Detecting and Error Correcting Codes](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x), publisher metadata and original article text accessible through Yale: establishes the classical distance/error-correction foundation.
- Witsenhausen (1976), [The zero-error side information problem and chromatic numbers](https://doi.org/10.1109/TIT.1976.1055607), IEEE publisher abstract: graph-coloring formulation for exact decoding with receiver side information. Our clean-message special case is an instance, not a new general coding theorem.
- Butlin et al. (2026 issue; online November 10, 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), full publisher article: theory-derived indicators and dependence among evidence; indicator validation and the possibility of gaming remain important qualifications.

The general distance and side-information ideas are established. This note's bounded project contribution is their explicit integration with record-level provenance cuts and residual coupled fault budgets, a sharp counterexample to treating attestation redundancy as semantic validation, and a small exact benchmark. No literature-wide novelty claim is made.

## 7. Proposed governance and safe use (normative, not law)

Before an audit, document the operational indicator and target scope, authorized provenance metadata, plausible shared dependencies between instruments and attestors, and the source and justification of any fault limits. Separate semantic correctness (does the attestor know the actual provenance?) from sender authentication and transport integrity. Prefer review by genuinely distinct authorized sources or existing synthetic controls, not repeated queries to one source. Record missing attestations, disputed mappings and contradictions; report identified sets or abstain when the assumed model fails. An abstention is not evidence that an operational property is absent.

Do not obtain private internal state or expose sensitive relationships simply to construct a richer code. Message length is not a privacy guarantee; coding can reveal or link sensitive information. Any disclosure requires authorization, purpose limitation and a threat model. Where independent corroboration is unavailable, a reversible and proportionate procedural protection or review may be preferable to a definitive conclusion, subject to human safety, consent and legitimate resource constraints. These are proposals, not existing legal rights. They do not establish consciousness, subjective welfare, authentic desire, identity persistence or moral standing; those require additional scientific and normative premises.

Next question: can we choose a minimum-cost subset of genuinely distinct attestors and approved provenance predicates to meet the joint-mask criterion, while allowing abstention and explicitly modeling shared semantic errors? Compare exact small design optimization against simple repetition and quantify the unavoidable costs of independent evidence.
