# Methodology

## Roles

The human owner defines objectives, product direction, constraints, consequential approvals and acceptable risk. The coordinator turns objectives into scoped assignments, tracks evidence and reconciles findings. The implementation agent owns technical decisions within its assignment. The independent reviewer challenges the candidate and reports findings without repairing it.

One person or model may fill multiple roles across separate tasks. Independence is stronger when the reviewer did not implement the candidate and can reproduce results without trusting the developer's report. Different model families may help diversify errors but do not guarantee independence or correctness.

## The ordinary development loop

1. Define the objective, starting revision, permitted actions, acceptance evidence and stopping condition.
2. Implement in a scoped workspace. Maintain a contemporaneous engineering journal.
3. Qualify the candidate using proportionate tests and record limitations.
4. Commission an independent review where warranted by complexity or risk.
5. Triage findings by demonstrated impact. Reproduce material claims before remediation.
6. Repair verified blockers, preserve regressions as tests and independently re-review material fixes where needed.
7. Ask the human owner to approve promotion or publication. Verify the actual promoted revision and artifacts.

Do not repeat review merely to obtain another approval. Stop when the agreed acceptance gates are met. New major defects or changed scope can justify another cycle.

## Findings-only handoff

For exploratory development, provide the implementation agent with observed failures, reproduction conditions and constraints without imposing the reviewer's proposed solution. This encourages independent prioritization and technical judgment.

Withhold recommendations, not necessary evidence. If the developer needs reproduction details or upstream facts, provide them. Existing journals and repository documents may expose earlier conclusions; describe the exercise as partially blinded rather than claiming controlled experimental independence.

## Creative-control round

When a stable baseline exists, invite multiple agents to propose independent product directions from the same objective and revision. Give them equivalent time/resource budgets, separate workspaces and a clear proposal-only stopping point. Compare usefulness, feasibility, scope discipline, originality and alignment with actual users.

The human chooses the direction. Preserve rejected proposals as historical alternatives where useful. Do not mistake a larger feature list for a better product.

## Journaling

Write entries during work, not solely afterward. Use actual system-clock timestamps, observed results, concise decision rationales and source references. Mark retrospective entries and corrections explicitly. This is an engineering record, not a request for private model reasoning.

See [templates](templates/README.md).
