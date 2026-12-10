# Fault-tolerant calibration sets when independence certificates may fail

2026-12-09 | Q4/Q5 | Conditional mathematics, synthetic regression, voluntary governance proposal (not law). Human-directed OpenAI GPT-6.2, exact serving configuration unknown; automated derivation, V8 checks, primary-literature search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, nontruncated), README, AGENTS, OPEN-QUESTIONS, finite-sample-policy, adaptive-audit-misspecification, robust-reference-audit-design, independent-representation-remedy, and relevant PR #53 notes. The open issues collection returned only draft PR #53, with head 545201c6d07cdfda67347b03d8e4c40e6ca16e4b and 26 changed paths before this addition. No live AI tests or private data.

## 1. A bounded question and synthesis map

What if some of the independence assumptions in [overlapping calibration](overlapping-calibration-colors.md) are wrong? An ordinary concentration inequality cannot itself certify its assumptions. We isolate uncertainty about which groups of calibration summaries are valid, not unknown phenomenal labels.

PR #53's chain can be read in four stages (this is a navigation synthesis, not a full proof audit):
- Operational identification: [shared domains](shared-provenance-parity.md), [uncertain maps](uncertain-provenance-disclosure.md), [fallible disclosure](fallible-provenance-disclosure.md).
- Authorized acquisition: [fixed attestors](independent-attestor-design.md), [adaptive attestors](adaptive-provenance-attestors.md), [transcript privacy](transcript-privacy-padding.md), [abstention](privacy-abstention-frontier.md), [asymmetric coverage](asymmetric-coverage-privacy.md).
- Meaningful remedies: [appeal markers](confidential-appeal-markers.md), [deadlines](confidential-review-deadlines.md), [robust readiness](robust-review-release.md).
- Statistical validity: [cluster calibration](cluster-private-calibration.md), [overlapping classes](overlapping-calibration-colors.md), this note. Each stage assumes valid inputs from the preceding stage; none supplies consciousness ground truth.

## 2. Model and simultaneous containment

Fix an exhaustive finite operational outcome alphabet of m>=2 atoms, e.g. readiness slots and abstention, and a target distribution p. Freeze k authorized calibration groups, their histograms h_g, and radii r_g in [0,1]. Each group judged valid has a justified within-group concentration certificate for its own expected design law and a justified transfer cap to the SAME target p. For example, add the preceding class concentration radius and transfer allowance and cap at one. The common-target assumption is substantial; if groups measure incompatible estimands or transfer is unknown, use an honest larger radius or regard those groups as potentially invalid.

Let F be a nonempty, prespecified finite family of possible fault masks on the groups. In a possible world there is some mask A in F such that all groups outside A are valid. Groups inside A may report arbitrary histograms or have invalid independence, weighting, or transfer assumptions. A mask may cover several groups sharing one scientific dependency; counting organizational reviewers is not a fault model. We require that on an event of probability >=1-alpha all g outside the actual mask satisfy TV(h_g,p)<=r_g. For a fixed unknown mask, this follows by union bound from valid marginal certificates with sum of alpha_g<=alpha. For a random mask, conditional guarantees for each possible realized mask suffice; an outcome-selected good set does not automatically satisfy these premises. No independence BETWEEN groups is needed for the union bound. The fault family is assumed justified, not learned from the same reports. If it can fail with probability <=eta and the simultaneous statistical premise holds conditional on it being correct, coverage is >=(1-eta)(1-alpha); if eta cannot be bounded, no numerical unconditional certificate follows.

The retained summaries need not include case identities or raw logs. Their disclosure may itself be sensitive: this is data minimization, not a cryptographic or differential privacy guarantee.

Define the compatible set

    C(h) = union_(A in F) intersection_(g not in A) {q in simplex: TV(q,h_g)<=r_g}.

By construction p belongs to C(h) on the simultaneous containment event. Empty C indicates a contradiction with the model or a confidence failure; do not select a preferred report or treat this as negative evidence about the target. The deterministic set is exact for the stated ball constraints, not necessarily for the full underlying sampling likelihood. Each component is a polytope (absolute values can be linearized), so exact event-probability extrema can be computed by two LPs per nonempty component. The family may be exponentially large if specified implicitly. Nonconvex/disconnected sets must not be described as fully identified simply because some summaries agree.

## 3. Sharp worst-report diameter

Proposition. For arbitrary report centers h, define TV diameter of a nonempty set as the largest TV(p,q) between two members. The maximum possible diameter over report centers is exactly

    W = max_(A,B in F) min(1, min_(g not in A union B) 2 r_g),

where the inner minimum over no groups is interpreted as +infinity. Thus a pair of possible fault masks covering every group makes W=1 even if all radii vanish.

Proof (upper bound): for p,q in C choose their witnessing masks A,B. Every g outside their union constrains both p and q to its radius-r_g ball; triangle inequality gives TV(p,q)<=2r_g. TV<=1 always. Maximize over the masks.

Proof (attainment): pick maximizing A,B and two binary-supported distributions p,q at TV distance W, e.g. p=(1,0), q=(1-W,W). For groups outside both masks set h_g=(p+q)/2, which has TV W/2 from each. For groups outside A but inside B set h_g=p; outside B but inside A set h_g=q; in both masks choose arbitrary centers. Then p and q are compatible with the same reports under their respective masks. All reports are valid probability vectors. This attains W. This is a worst-center result for the relaxed certificate model; fixed sample denominators or stronger joint sampling constraints can make the attainable width smaller. It is not a sharp statistical tail bound.

Corollary (cardinality model): if F contains all subsets of size <=b and k>2b, order the radii r_(1)<=...<=r_(k). Then W=min(1,2r_(2b+1)). Any pair of masks can remove at most 2b groups; conversely partition the 2b smallest-radius groups into two masks of size b. If k<=2b, W=1. Even a zero-radius group may be useless if it is not certified to survive plausible paired faults.

Illustration: five groups have radii .01,.02,.10,.15,.25. With no fault, W=.02; with one arbitrary invalid group, W=.20; with two, W=.50; with three, W=1. Four groups with one shared dependency that may invalidate groups 1–3, or alternatively one that may invalidate group 4, have W=1 regardless of radii. A limit of one failed dependency is not a limit of one failed report. These are analytical scenarios, not measured failure rates.

For binary outcomes, each ball is a closed clipped interval; C is the union of interval intersections. In the simple cardinality model it consists exactly of points covered by at least k-b intervals. Sweep endpoints (processing starts before ends at ties) for its exact components and extrema. Example k=2,b=1, reports at .1 and .9, both radius .05: C=[.05,.15] union [.85,.95]. The interval hull may be sufficient for linear event extrema but loses the gap and is not the exact set.

## 4. Connection to timing privacy

For two categories i,j, construct simultaneous compatible readiness sets C_i,C_j. For frozen legal release kernels K_i,K_j, the robust privacy target is sup TV(p_i K_i,p_j K_j) over compatible laws. If fault scenarios couple categories, enforce that coupling or label the independent Cartesian product as a conservative relaxation. A simple sufficient certificate for any chosen representatives q_i in C_i, q_j in C_j is

    TV(p_i K_i,p_j K_j) <= min(1, TV(q_i K_i,q_j K_j)+W_i+W_j).

This follows from contraction and the diameter bound; it applies simultaneously to data-selected legal kernels on the containment event. This sufficient bound is not asserted sharp, and can be loose; optimize the actual sets when practical. A bound on privacy of a single release is not a guarantee about a sequence of correlated cases or the calibration summaries themselves. If C is empty, do not issue this certificate. No extra access or disclosure is justified merely to reduce W.

## 5. Exact reproducible checks

Run node code/fault_tolerant_calibration_sets.js (no dependencies). The finite oracle enumerates binary probabilities and report centers on the denominator-four grid, k=1..4, radii 0,1/4,1/2, all cardinality masks, and all families of up to two maximal masks (mask families can repeat across the enumerations). It directly checks candidate incompatibility masks, computes the diameter, and independently compares the maximum across centers with the formula. Grid endpoints are exact for the enumerated interval intersections; attaining binary witnesses lie on the grid. The executed V8 regression returned 12,633 design/radius/family combinations, 7,276,125 center-vector comparisons, 1,005,816 empty compatible sets and 191,910 disconnected sets, zero assertion failures. Also two explicit mask fixtures. Counts are synthetic combinatorial comparisons, not empirical frequencies. The mathematical proof is for any finite alphabet; the independent oracle is binary only. Native Node and Lean verification, larger alphabets, and independent replication are not claimed.

## 6. Literature and scope

Primary publication materials checked December 9, 2026:
- Yin, Chen, Kannan and Bartlett (2018), [Byzantine-Robust Distributed Learning: Towards Optimal Statistical Rates](https://proceedings.mlr.press/v80/yin18a.html), author abstract. Robust aggregation with arbitrary worker failures, medians and trimmed means is established; our objective is an identified-set diameter with unequal radii and arbitrary shared masks rather than distributed gradient estimation.
- Janson (2004), [Large deviations for sums of partly dependent random variables](https://doi.org/10.1002/rsa.20008), publisher abstract; supplies the preceding independent-class concentration context, not a procedure to validate independence assumptions.
- Huber (1964), [Robust Estimation of a Location Parameter](https://doi.org/10.1214/aoms/1177703732), primary abstract; establishes distributional contamination and inherent ambiguity. Our finite group-mask model is distinct from mixture contamination of individual records.
- Butlin et al. (2026 issue, online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher article sections on theory dependence and indicator dependence. The proposed indicators can inform credences under theoretical assumptions, not serve as verified subjective labels.

Selective review. No claim of general mathematical priority: the triangle inequality and quorum-overlap argument are elementary and robust aggregation is established. The bounded project contribution is the sharp heterogeneous-radius, shared-mask diameter of the relaxed calibration set and its application to authorized timing privacy, with an exact finite regression.

## 7. Non-invasive review and next question

Proposed voluntary practice: preregister the target, authorized summary groups, common-estimand transfer allowances, justified fault masks, confidence allocation and decision deadlines. An independent reviewer should challenge both the shared-dependency map and the claim that groups measure the same operational outcome. Use harmless scripted controls first. Publish only authorized aggregate uncertainty, retain no unnecessary linkage, never reconstruct deleted records, and do not delay safety-critical decisions. If incompatible reports leave several explanations, document those explanations rather than averaging away the conflict. A valid operational certificate is not a consciousness or welfare certificate; abstention is not evidence against possible moral standing. These are normative governance proposals, not legal rights or findings about subjective experience or identity.

Next: consolidate the 14 technical notes into a manuscript and independently audit the proofs and implementations before adding further variants. One specific unresolved mathematical question is how to design the cheapest authorized independent controls that eliminate all high-diameter paired-mask witnesses, when candidate controls may themselves share faults. Do not treat an unvalidated assumption about independence as an empirical observation.
