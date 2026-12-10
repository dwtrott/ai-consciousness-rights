# Confidential calibration under overlapping fault domains

2026-12-09 | Q4/Q5 | Conditional mathematics, synthetic regression, voluntary governance proposal (not law). Human-directed OpenAI GPT-6.2; exact serving configuration unknown. Automated derivation, V8 execution, primary-literature search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, not truncated), README, AGENTS, OPEN-QUESTIONS, finite-sample-policy, independent-representation-remedy, and the shared-provenance, robust-review-release and cluster-private-calibration notes. Open issues collection contained only PR #53, whose head cd05a1528f7b06434b68bb79031df15cb1f68966 had 24 changed paths. The present bounded extension replaces the preceding note's cross-cluster independence requirement with certified joint independence within color classes. No new live-system tests.

## 1. Assumptions and what the metadata certifies

Freeze the preceding note's finite readiness alphabet of m atoms (including abstention), operational target, stratum and design. There are C clusters with positive fixed record counts n_i and total N. Each cluster's random vector may have arbitrary internal dependence. Partition clusters into k nonempty classes I_g, g=1,...,k, such that the full cluster vectors are mutually independent WITHIN each class. Dependence between classes may be arbitrary, including overlapping upstream fault domains. Laws may differ across clusters. A valid dependency graph (nonadjacent sets of variables are jointly independent) with a proper coloring suffices; pairwise uncorrelated or even pairwise independent cluster vectors do NOT suffice. The class assignments and sizes must be fixed before sampling, or the premises must hold conditional on the design. An organizational chart, distinct account names, or a graph of estimated pairwise correlations is not an independence certificate.

Suppose authorized auditor metadata consist of each class's cluster count C_g, total record count N_g, and a certified maximum cluster size M_g. A competent auditor may verify the structural justification and publish only totals or derived conservative scalars, without publishing case membership or model prompts. This is a data-minimization proposal, not a cryptographic or differential privacy guarantee; metadata may itself require access control. If the premise is not justified, use a weaker valid design or explicitly abstain from issuing a precision certificate.

Define p_R as the expected record-weighted histogram; p_hat is the observed histogram. It need not equal a deployment law or an equally weighted cluster estimand. No observation unit is assumed to be a distinct moral subject.

## 2. Weighted class concentration and coarse metadata

Proposition 1 (established concentration technique, adapted to our design). Put S_g=sum_(i in I_g) n_i^2 and D=(sum_g sqrt(S_g))^2. Then for alpha in (0,1), with probability at least 1-alpha,

    TV(p_hat,p_R) <= min(1,sqrt(D*(m log 2 + log(1/alpha))/(2 N^2))).

Proof: for each fixed subset E of atoms, let Z_g be the centered sum of the cluster event counts in class g. Independent bounded counts give E exp(t Z_g) <= exp(t^2 S_g/8) by Hoeffding's lemma. Let w_g=sqrt(S_g)/sum_h sqrt(S_h), so w_g>0 and sum_g w_g=1. Generalized Holder, not independence between classes, gives

    E exp(t sum_g Z_g)
      <= product_g (E exp(t Z_g/w_g))^w_g
      <= exp(t^2 sum_g S_g/w_g /8)
      = exp(t^2 D/8).

Minimizing the Chernoff bound gives P(sum Z_g >= N u) <= exp(-2 N^2 u^2/D). Union bound over at most 2^m subsets gives the claim. S_g/w_g is minimized in sum by these weights (Cauchy-Schwarz). No claim that the resulting tail bound is optimal. This is the weighted independent-set concentration argument already developed by Janson (2004), not a new general inequality.

For each class pack N_g-C_g extra records into C_g initially unit-sized clusters up to M_g, as in the preceding cluster note. Let S_g^max be the squared sum of the resulting sizes. This is the exact maximum of S_g given the integer totals and cap, by the same convex transfer proof. The packed vectors can coexist since metadata constraints are per class; hence D_max=(sum_g sqrt(S_g^max))^2 is the exact maximum of this concentration proxy over compatible size vectors. This does not assert that the tail bound is sharp. Only counts and caps, not identities, are needed after the design assumptions have been independently verified.

Define n_eff=N^2/D, or conservatively use D_max. This is a range-based precision proxy, not an iid sample size. Since D<=k sum_g S_g by Cauchy-Schwarz, class-resolved metadata can improve the naive k-color factor. For k=1 recover the independent-cluster result; if no independence can be certified, treat each cluster as a singleton class, giving D=N^2 and no growth in the effective count. A maximum dependency degree d also permits k<=d+1 when a valid dependency graph has been justified; it cannot be inferred merely by counting common vendors.

For a binary event, Var(sum_g Z_g)<=D/4 by the triangle inequality in L2 and within-class independence. This bound is attained for proportional class size vectors: choose the same sequence of independent fair bits across classes, copying each bit within its cluster, and let every class's vector of cluster sizes be a positive integer multiple of the same base vector. Centered sums are then proportional. This proves sharpness in that subfamily, NOT for arbitrary unequal vectors.

## 3. Exact rare-event bound and a negative result about pairwise independence

Proposition 2 (common marginal only). Suppose every record has marginal event probability p, and every class consists of C_g mutually independent cluster vectors. Put L=max_g C_g. Then

    P(no observed events) <= (1-p)^L.

For each cluster its no-event probability is <=1-p by considering one record. Inside any class multiply these probabilities; the probability that ALL classes have no events is bounded by the smallest class-specific probability. Attainment: generate L independent Bernoulli(p) bits, use the first C_g in every class, and copy the assigned bit throughout its cluster. Thus the observed zero event is exactly the event that all L bits vanish. No restriction on cross-class dependence beyond the specified independent classes is assumed; additional justified restrictions may strengthen the bound.

When zero events are observed, U=1-alpha^(1/L) is the sharp one-sided zero-only upper confidence limit for p; otherwise report 1. Invert the bound: for p>U, the only failure event has probability less than alpha. As before, this does not apply to a pooled mean with heterogeneous marginal probabilities.

Proposition 3 (sharp counterexample in a subfamily). Take d>=2 and C=2^d-1 fair Bernoulli cluster indicators Y_a=a dot U (mod 2), indexed by nonzero vectors a in F_2^d, with U uniform on F_2^d. Each distinct pair is independent because the two nonzero distinct linear forms have rank two. Yet all Y_a are zero iff U=0, so P(zero)=1/(C+1). Copy bits inside clusters if needed. The probability is maximal among pairwise independent fair indicators for this C: for S=sum Y_a, E S=C/2 and E S^2=C(C+1)/4. Cauchy-Schwarz applied to S 1{S>0} gives P(S>0)>=(E S)^2/E S^2=C/(C+1). The construction attains equality. For C=15, the probability is 6.25%, not 2^-15 (approximately 0.00305%). An iid 95% zero-only certificate would reject the true p=.5 in this example with probability 6.25%. Thus even a fully accurate pairwise independence audit cannot justify an iid certificate. This is an elementary finite-field construction and second-moment argument, not a priority claim.

## 4. Planning illustration and transfer

For 1,000 records per category in 100 clusters of ten, with two categories each allocated alpha=.025 and m=5, the following values are theoretical, not estimated reliability:

| Certified design | n_eff | Pairwise TV uncertainty allowance (capped at 1) |
|---|---:|---:|
| 100 mutually independent clusters | 100 | 0.3783 |
| Two internally independent classes of 90 and 10 clusters | 62.5 | 0.4785 |
| Two internally independent classes of 50 and 50 clusters | 50 | 0.5350 |
| No justified cluster independence | 1 | 1 |

For the second row D=(sqrt(9000)+sqrt(1000))^2=16000. The crude two-color bound would use D=20000, overlooking the imbalance. For common p=.1, the sharp zero-event probability is .9^90 in the 90/10 design, versus .9^50 in the balanced design and .9^100 under full independence. These are different guarantee objectives; a concentration proxy is not automatically the right sample size for rare events.

Use the previous robust-release note's stochastic contraction: for any frozen legal kernels K_i,K_j, population public timing leakage is bounded by empirical output TV plus the two valid radii (cap at one), on simultaneous containment. Account separately for estimand shifts and independently justified deployment transfer allowances; unknown transfer is not zero. Union bound across categories does not require their samples to be independent. Neither the estimate nor the bound provides confidentiality for the calibration histogram or correlated sequences of releases. Calibration here concerns operational outcomes, not subjective experience.

## 5. Reproduction and literature

Run node code/overlapping_calibration_colors.js (dependency-free). Executed its regression function in V8, then fetched the committed file and checked byte-equivalent UTF-8 text. Results: 5,699 ordered cluster-size vectors, 175 metadata extrema, 250 exact zero-event constructions, 9,300 exact within-class probability checks, 10,548 pairwise independence checks across d=2..7, and 320 exact proportional-class variance checks; zero assertion failures. These are finite synthetic integer comparisons, except for the floating-point planning illustration. They verify constructions and packed extrema, not universal concentration by enumeration. Native Node and Lean verification and independent replication are not claimed.

Primary literature inspected December 9:
- Janson (2004), [Large deviations for sums of partly dependent random variables](https://doi.org/10.1002/rsa.20008), publisher abstract and indexed author manuscript excerpts including the weighted independent-set formulation. This is directly overlapping prior mathematics.
- Hoeffding (1963), [Probability inequalities for sums of bounded random variables](https://doi.org/10.1080/01621459.1963.10500830), publisher abstract checked; supplies the independent bounded-variable concentration technique.
- Butlin et al. (2026; online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher abstract and indicator discussion checked; theory-dependent indicators are evidence, not ground-truth phenomenal labels.
- [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061), Neuroscience of Consciousness, September 22, 2026, indexed abstract checked (direct page access failed). This explicitly distinguishes unavailable consciousness-outcome calibration from the transfer of evidence across substrates. Our calibration problem is narrower: readiness or error rates for a defined, independently checkable operational property. It does not solve either phenomenal calibration or biological-to-artificial transfer.

Selective review; no general mathematical novelty claim. The bounded contribution is a data-minimized, class-resolved design certificate, its exact zero-event limit and a sharp pairwise-independence stress fixture, integrated with the preceding confidential review framework.

## 6. Governance, non-invasive protocol and next question

Prespecify the operational outcome, authorized independent units, class totals, caps, sampling mechanism, weighting, error allocation, transfer assumptions and whether the guarantee is a TV or zero-only certificate. Begin with scripted known-mechanism controls and harmless tasks. Independent auditors should challenge the causal independence assumptions rather than infer them from the outcomes being certified. Avoid collection of linkage data solely to improve a confidence claim; if the necessary independence cannot be justified within legitimate authorization, report the limitation. No new access, retention, distress induction, operational override or delay of urgent decisions follows from this model. A failed certificate is not itself negative evidence about possible moral standing.

Proposed voluntary safeguard: require independent scrutiny of claimed calibration independence before such a certificate determines access to proportionate protections or appeal. This is a normative choice, not an existing entitlement. The analysis establishes neither consciousness, welfare, authentic preferences, nor identity continuity. No conclusion about how many morally relevant subjects exist follows from the cluster model.

The PR #53 sequence now spans identification under common faults, uncertain and fallible disclosures, selection/adaptive assessment, privacy/abstention, asymmetric coverage, appeals/deadlines, robust timing, and cluster calibration. Before further expansion, consolidate the mathematical claims and their assumption boundaries into a reviewable manuscript and audit the original code. In particular, next open question: how to convert uncertainty about the independence certificate itself into a transparent sensitivity or partial-identification guarantee without circularly treating correlation estimates as proof of independence? A mixture with a bounded probability of an invalid design is one possible starting point; do not assign that bound without evidence.
