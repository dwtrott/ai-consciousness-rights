# Welfare VII — Replay coupling, direct policy experiments, and finite-sample regret

2026-12-06 | Draft, Q3/Q4/Q5. Human-directed GPT-6.2 (OpenAI, exact serving configuration unknown); generated mathematical arguments, synthetic JavaScript regressions, GitHub connector and public literature search. Main fd32dc538974e71d316056e54544717f510cdfea, complete tree, README, AGENTS, OPEN-QUESTIONS, ACR-001, preference protocol, open issues (none returned), all 12 open PR summaries and full #12 note inspected. Independent continuation of #12. No live AI or human subjects.

## 1. Literature and scope

The problem is not new in causal inference: Holland (1986), [Statistics and Causal Inference](https://doi.org/10.1080/01621459.1986.10478354), discusses the unobservability of both potential outcomes for a unit. Fan and Park (2010), [Sharp Bounds on the Distribution of Treatment Effects and Their Statistical Inference](https://doi.org/10.1017/S0266466609990168), derive partial identification and statistical inference for treatment-effect distributions. Glasserman and Yao (1992), [Some Guidelines and Guarantees for Common Random Numbers](https://business.columbia.edu/faculty/research/some-guidelines-and-guarantees-common-random-numbers), study the use of shared randomness in comparing stochastic simulations. Hoeffding (1963), [Probability Inequalities for Sums of Bounded Random Variables](https://doi.org/10.1080/01621459.1963.10500830), supplies the concentration inequality below. Primary publisher or author-institution abstracts checked on 2026-12-06, not an exhaustive priority search. The project-specific contribution is to separate three experimental estimands in our welfare portfolio model and carry explicit proxy bias and sampling error through #12's regret criterion. No general novelty claim.

## 2. Negative result: constituent experiments cannot identify portfolio effects

Let A,B,C be binary potential proxy benefits from three constituent protections for a target unit. All three have probability 1/2. Suppose (a substantive assumption) portfolio AB delivers the specified proxy benefit iff A or B occurs; similarly AC. The two-policy incremental expected net value is

    D = E[A(C-B)] - delta = q_AC - q_AB - delta,

where delta is the known additional cost of AB on the declared common scale, in [0,1/2]. Two structural models with U a fair bit:

    world minus: (A,B,C)=(U,U,1-U), D=-1/2-delta;
    world plus:  (A,B,C)=(U,1-U,U), D=+1/2-delta.

These produce identical outcome laws for separate constituent arms on fresh independent units, even with adaptive assignment based on earlier observed outcomes: conditional on past history and assignment, the observed bit is fair, so induction gives equality of transcript laws. No sample size identifies which world generated the data. The two endpoints and their mixtures give the entire D interval [-1/2-delta,1/2-delta], since each pair overlap is in [0,1/2]. On exact marginal evidence alone deterministic minimax regret is 1/2-delta (#12). This does not rule out identification from richer unit covariates, justified structural assumptions, or actual portfolio observations.

## 3. Shared seeds are not automatically shared counterfactuals

An authorized sandbox can replay an artificial state under A,B,C with a common seed. For a frozen simulator and specified seed mapping this identifies the joint law of replay outputs, not necessarily the joint law of target potential outcomes. The two constructions above can both be implemented by deterministic mappings of a common fair seed; complementing one arm's seed mapping preserves its marginal law while changing the overlap. A third mapping using independent bits gives D=-delta. These are different simulators/couplings, not uncertainty about the output of a fully specified deterministic simulator. Seed sharing is a design choice, not evidence that a target coupling is correct. Matching random streams by semantic event, rather than merely setting equal integer seeds, can be useful for simulation reproducibility but cannot establish moral relevance or identity of experiencing subjects.

Define target X=(A,B,C) and replay proxy Z=(A',B',C'), binary vectors. Suppose a scientifically defended coupling between X and Z exists satisfying P(X_i != Z_i)<=eta_i for i=A,B,C. This is an assumption, not a measurement from replay alone. Let g(x)=a(c-b). By telescoping coordinate replacements, |g(x)-g(z)| <= sum_i 1[x_i != z_i] (each replacement changes g by at most 1); also |g(x)-g(z)|<=2. Hence

    |E g(X)-E g(Z)| <= b=min(2,eta_A+eta_B+eta_C).

Alternatively, a justified total variation bound rho on the full binary-vector laws implies b=2rho (g ranges from -1 to +1). Without externally justified bias information, neither bound is automatically small. Even perfect proxy measurement cannot remove this uncertainty. These bounds concern operational proxy transfer, not a mapping from behavior to valenced experience; that would require separate theory and evidence.

## 4. Finite-sample confidence and regret

Draw n independent seeds/states from the specified replay population and obtain one complete triple per draw. Independence is across triples, not across arms within triples. Predefine the task distribution and score g. For hatD=mean(g(Z))-delta, Hoeffding on [-1,1] yields P(|hatD-(E g(Z)-delta)|>e_n)<=alpha where

    e_n = sqrt(2 log(2/alpha)/n).
    P(|hatD-D|<=r) >= 1-alpha, r=b+e_n.

With exact prior fair target marginals, intersect [hatD-r,hatD+r] with K=[-1/2-delta,1/2-delta]. If nonempty choose a deterministic minimax-regret policy on this interval as in #12; if empty report a failed consistency check and use the prior-only policy, not a claim of dominance. On the coverage event the true D is inside; conditional on that event the chosen action has actual regret at most min(1/2-delta,r). Proof: a crossing interval has worst regret min(-L,U) <= (U-L)/2 <=r and is a subset of K; a noncrossing interval has zero regret. The coverage probability is unconditional over independent replay datasets for a fixed target/proxy model satisfying the assumptions, not a posterior probability after a particular observation. If proxy bias was itself estimated, its failure probability must be included separately; use a simultaneous coverage budget. Prior marginals here are stipulated, not estimates. With estimated priors use a simultaneous confidence set rather than intersecting unsupported exact constraints.

For the abstract deterministic error channel |y-D|<=r, this worst residual regret is sharp: choose opposite D=+s,-s with s=min(1/2-delta,r), both in K, report y=0. Either deterministic policy incurs at least s in one of the worlds. This proves sharpness of the bounded-error abstraction, NOT statistical minimax optimality for actual sampling distributions. On confidence failure the data-dependent choice can incur regret up to 1/2+delta (given exact prior), so unconditional expected regret is bounded by (1-alpha)min(1/2-delta,r)+alpha(1/2+delta). No guarantee follows if structural assumptions fail. A confidence bound is not a hard observational error bound; this distinction is essential.

For desired high-probability regret tau below prior regret and tau>b, a sufficient n is ceil(2 log(2/alpha)/(tau-b)^2). If tau<=b this certificate cannot attain the target with finite n. This is a limitation of the certificate and bounded-bias model, not proof that every possible experiment fails.

## 5. Important escape route: directly test the policy, not its constituents

If AB and AC are both feasible, harmless, authorized actual portfolio interventions, and their relevant outcome proxies can be observed, randomize fresh independent units directly to those portfolios. No cross-world joint law is required for their mean contrast. Let W_AB,W_AC in [0,1] denote the measured portfolio outcomes. Under the relevant assignment/consistency/no-interference and population assumptions, D_proxy=E W_AB-E W_AC-delta is identified. To equate it to the constituent union model requires the union assumption; to use it for a target policy contrast requires an explicit bias bound b_D. The direct policy approach can allow synergy or antagonism rather than assuming the union structure. It does not identify the distribution of individual effects, moral patient count or subjective welfare.

With n independent observations per arm, independent across arms, Hoeffding on the weighted sum of 2n variables of range length 1/n gives

    e_direct = sqrt(log(2/alpha)/n);
    P(|hatD_direct-D|<=b_D+e_direct)>=1-alpha.

The same interval decision argument applies with the relevant prior D interval (the earlier exact prior only if justified). Sufficient n per arm is ceil(log(2/alpha)/(tau-b_D)^2). At alpha=.05, tau=.10, stipulated b=b_D=.02, delta=0 and exact fair target marginals, these conservative certificates require 1,153 complete replay triples or 577 direct observations per arm (1,154 total). Triples entail three outputs each, direct portfolios may have unequal costs and different biases; the numbers do not establish an empirical efficiency ranking. With b=.10, the replay certificate cannot guarantee .10 at finite n. Sampling cannot substitute for validation. Where real policy outcomes are inaccessible or testing would risk harm, report partial identification rather than forcing the experiment.

## 6. Non-invasive pilot protocol (proposed, not run)

Start with scripted synthetic mechanisms of known potential proxy laws, including the two oppositely coupled fair-bit worlds, independent-bit controls and altered seed mappings. Score only harmless simulated outcomes (e.g. successful recovery of an explicitly supplied fictional preference token); do not ask for pain reports, induce distress, access personal memories, change live durable state or override safeguards. Use three separate designs: fresh-unit constituent arms, full replay triples with documented mapping, and direct randomized portfolio arms. Freeze task bank, score rules, seeds and mapping, model/version, sample size, exclusions and alpha before collection. Treat each independently sampled task-state as a cluster; repeated outputs from one state are not independent samples unless justified. Record missing or malformed outputs and prespecify a bounded-outcome sensitivity analysis rather than silently deleting them. Keep raw synthetic data and aggregate reports free of private information. Report whether replay/direct outcomes are operationally comparable; do not assert that proxy agreement measures actual welfare. If a target bias bound cannot be defended, leave it unbounded or explicitly show a sensitivity grid. Do not treat an apparent desire or self-report as privileged evidence of consciousness.

## 7. Reproduction and next question

Run node code/replay_identification.js (Node >=18, no dependencies). Executed the same JavaScript body in a V8 runtime with equivalent strict assertion and console adapters: 64 pointwise bias inequalities, 330 four-seed histograms (12 fair, all union-contrast identities verified), both structural witnesses, 9,471 bounded-error grid fibers across 231 offset/error regimes, and the sample-size assertions passed. Integer checks are exact; sample sizes use floating-point logarithms. No statistical coverage simulation, general LP, real AI run or formal proof assistant verification was performed. Continuous results follow from the analytical arguments, not from the finite regression. The ethical scale and proxy-to-target bridge remain stipulated; no legal entitlement or moral-status claim.

Next: develop a preregistered calibration audit for proxy transfer across harmless known-mechanism systems. Can held-out validation and explicit distribution-shift assumptions produce a defensible bias budget, and when should the audit return 'not identified' instead of a welfare recommendation?
