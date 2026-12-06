# Qualification report

- Candidate: full revision, branch, version and artifact digests.
- Scope: changes and acceptance gates.
- Environment: OS, architecture, toolchain, dependency versions, configuration.
- Evidence: commands/checks actually executed, results, failures, warnings and skips.
- Findings: stable IDs, dispositions and regression coverage.
- Limitations: distinguish mock, emulated, native, simulated-upstream and physical evidence.
- Provenance: relationship between built artifact, tested revision and promoted candidate.
- Disposition: accepted, changes required or blocked; specify which gate.
- Delivery: verified report and artifact links where authorized.

Do not round partial coverage into a complete pass. Retain failed evidence and distinguish later fixture corrections from product changes. A qualification report does not authorize a merge, release or deployment.

Record mission ID, agent/model/version and budget/usage if available. Use the [canonical evidence classes](../GOVERNANCE.md#canonical-evidence-classes) rather than treating any single class as a substitute for another.
