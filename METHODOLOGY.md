# Methodology

## Roles and interfaces

The owner defines the objective, risk, acceptance criteria and authority. The implementer owns technical choices within the mission. The independent reviewer challenges a fixed candidate, reports findings and does not repair it. The coordinator is a replaceable operational role, not ultimate technical or decision authority.

Coordinator inputs: owner intent, standing constraints, current revision, mission state, primary reports and findings. Outputs: scoped mission, evidence-linked summary, triage ledger, next action, contextual approval record and handoff state. Permitted actions: those explicitly delegated by the mission and project rules. Never infer authority from credentials, a review or a summary. Provide original artifact pointers alongside summaries; identify omissions, disagreements, inaccessible evidence and stale revisions. Do not silently suppress material findings. Preserve evidence necessary for reproduction when using findings-only handoffs.

A person or model may perform different roles in separate missions. For an independent review, avoid the implementing session as reviewer; record shared context and any coordinator framing. Separate contexts and tools reduce dependence but do not prove independence. The owner may bypass or replace the coordinator using the mission, evidence index, ledger and approval state. The evidence index is the primary-evidence section of the [coordinator handoff](templates/coordinator.md): a durable mapping of candidate revisions to artifact locations, evidence classes, provenance, and access limitations. Checkpoint it outside the coordinator's chat history in an authorized project store so a replacement can verify the current state.

## Mission lifecycle

1. Define objective, exact starting state, permitted actions, risk, acceptance criteria, adaptive resource budget and stop condition.
2. Implement and verify within scope, recording milestones as work occurs. Routine feature commits, pushes and CI are permitted when within mission authority.
3. Qualify the exact candidate; report observed results and limitations.
4. Commission independent review when warranted by risk or complexity; keep it source-read-only and report-only.
5. Triage findings against primary evidence, reproduce material defects and repair authorized blockers. Record deferred items and reasons.
6. Re-review material changes when justified. Default to one initial review and one focused re-review of blockers, not repeated approvals for minor polish.
7. Present the candidate, evidence and outstanding risks to the owner. Record consequential approval against the exact presented revision and verify the promoted object. See [Governance](GOVERNANCE.md).

The mission can include several ordinary phases without further permission. Separate consequential gates still apply. Stop or seek revised authorization when scope, budget or risk materially changes. Pause or reallocate when progress no longer justifies expenditure.

## Review and parallelism

Use risk-proportionate gates: editorial changes may need only link/content checks; localized behavior changes need targeted regressions; cross-cutting, security, data-integrity, release-sensitive or physical-effect changes warrant broader evidence and independent scrutiny. Project obligations may require human specialists or formal review. Record the rationale for omitted checks.

Coordinate concurrent missions by owner, target branch/workspace, dependencies, resource budget and stop condition. Avoid conflicting edits and duplicated agents. Monitor attention, compute and agent usage; update estimates when available, not invented. Individual-first does not imply team-ready: multi-owner approval delegation, regulated environments and organization-scale incident handling require additional governance.

## Findings-only handoff

Provide observed failures, reproduction conditions and acceptance requirements without imposing the reviewer's proposed solution. Withhold recommendations, not necessary evidence. Record what was omitted and keep the full original report accessible to the owner. Shared journals can expose earlier conclusions; do not claim controlled experimental blindness.

## Creative-control round

Invite separate proposals from the same accepted baseline and objective, with comparable budgets and a proposal-only stopping point. Compare user value, feasibility, originality, scope and acceptance criteria. The owner chooses; preserve useful alternatives. Disclose shared context and differences in actual budgets.

## Engineering records

Six logical artifacts: mission, journal, qualification, independent review, triage ledger and approval. Combine or abbreviate records for small work; note when an artifact is not applicable and why. Journal actual timestamps, observations and concise technical rationale, not private model reasoning. Corroborate with Git, CI, logs or artifact digests. Journals are supporting evidence, not tamper-proof proof. Preserve corrections and commit or otherwise durably checkpoint records at meaningful milestones.
