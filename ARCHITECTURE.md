# Architecture

Separate the control surface from execution. A phone need not compile software, maintain a full checkout or remain connected throughout a build.

```mermaid
flowchart TD
    H[Human owner] --> C[Coordinator]
    H --> M[Mobile or desktop client]
    M --> T[Persistent remote sessions]
    C --> I[Implementation mission]
    C --> R[Independent review mission]
    T --> I
    T --> R
    I --> G[Exact Git candidate]
    C -. Optional direct execution .-> G
    G --> R
    I --> E[Primary evidence]
    R --> E
    G --> E
    E --> C
    E --> H
    C --> H
    H --> A[Revision-bound approval]
    A --> P[Authorized promotion]
    G --> P
```

## Coordination models

Federated (reference): the coordinator tracks missions, reconciles evidence and may execute delegated repository operations while the human can inspect primary artifacts directly. Centralized: a persistent coordinator handles routing and presentation; preserve an independent evidence store and owner access. Coordinator-optional: the human or tooling performs coordination directly. All retain the same authority and evidence obligations.

## Dan's reference implementation

| Layer | Example | Responsibility |
| --- | --- | --- |
| Owner | Dan | Product and engineering decisions |
| Coordinator | Sara, a ChatGPT-based project management role | Mission preparation, evidence reconciliation, continuity and scoped direct repository operations |
| Client | iPhone with Blink Shell and ChatGPT | Inspection, instructions, approvals |
| Transport and persistence | SSH and tmux | Reattach to running work |
| Execution | Linux development host | Agent workspaces and toolchains |
| Implementation | Codex | Scoped changes and verification |
| Review | Claude | Independent report-only critique |
| Evidence | Git, GitHub, project-scoped document storage | Exact revisions and durable reports |

These are interchangeable examples, not required products. No private memory system, host configuration or account is required. See [Quickstart](QUICKSTART.md).

## Coordinator-direct execution (optional)

The coordinator can also act as a lightweight executor through a connected repository API when the operation does not require a development checkout or local toolchain. This is an additional execution path, not a new authority tier or a replacement for implementation and independent review missions.

In Dan's reference workflow (December 2026), ChatGPT's GitHub connector is used from ordinary chat to inspect pull requests and diffs, post or update review comments, resolve verified review threads, and carry out small repository changes and PR operations. For example, the owner can request a documentation correction in chat, and the coordinator can read the current file, create a feature branch, commit the bounded edit through the connector, and open a draft PR without dispatching Codex to a remote host. Other suitable operations include issue management, labels and authorized CI actions where the connector supports them. Promotion is a distinct consequential operation: merges and other promotion actions require separate, revision-bound owner approval and expected-head preconditions where supported. Capabilities listed here are not all demonstrated by this documentation change.

This keeps routine administrative and editorial work on the mobile control surface, reducing remote-session setup, handoff overhead, and consumption of dedicated coding-agent usage allowances. Chat itself still consumes model resources and is subject to its own service limits; this is not a claim of zero token cost or measured savings. Connector availability, permissions, and operation coverage vary by provider and account. Choose the execution path according to the evidence needed for acceptance, not just the size of the edit. Direct execution fits changes for which inspection and repository readback are sufficient, such as bounded editorial corrections. Route changes requiring compilation, regression tests or workspace-dependent verification to an implementation mission, even if the edit is small.

Apply the same [governance](GOVERNANCE.md) regardless of execution path:

- Confirm the repository, target branch or object, current state, scope, and owner authorization before writing. Tool access is not authority.
- Use bounded, revision-aware writes and verify the resulting commit, PR, comment, or other object by readback. Where supported, use expected-revision preconditions; if an operation's required safeguards cannot be established, defer it or use another authorized path.
- Connector writes may appear under the owner's account. Record actual executor provenance in the project record or PR description. Where the coordinator can write as the owner, account comments or reviews alone do not establish owner intent; verify authorization provenance independently as required by governance. Prefer separately scoped identities where available and record unenforced permission gaps.
- Preserve separate, revision-bound owner approval for merges, releases, destructive changes, permission changes and other consequential operations. Never infer approval from a connector credential or successful review.
- Keep independent reviewers read-only and report-only; the coordinator may publish verified findings or resolve threads only within its own authorized role. Resolve a thread only after verifying a fix at a named commit or a recorded ledger or owner disposition, and cite that evidence in the resolution reply. Do not resolve an independent reviewer's blocking finding on a candidate the coordinator authored without an owner decision.
- Record material changes and evidence links in the project record. Treat successful API responses as evidence of the repository operation, not proof that code builds, passes tests or is safe to deploy.

The connector is an interchangeable implementation detail. Equivalent authenticated repository APIs or other authorized interfaces can provide the same path. The owner retains direct access to primary evidence and may inspect or perform the action independently.

## Workspace and security boundaries

Use distinct mission IDs, branches and session names; reattach rather than duplicating work. Worktrees share objects and refs and are not a security boundary. For stronger separation use restricted clones, containers or separate OS users, scoped credentials and network/device restrictions. Reviewers should not have writable production checkouts or promotion credentials where practical. Coordinate shared host resources and overlapping changes.

The owner classifies each project's confidentiality, data sensitivity, operational impact and obligations; choose controls accordingly. Baseline: authenticated access, device lock, no credentials in prompts or logs, scoped access where available, backups, and a documented revocation/recovery path. For higher-risk work use per-device keys, hardware-backed credentials where supported, short-lived credentials, protected branches, restricted agent identities, and isolation appropriate to the threat. Prompt rules supplement rather than replace technical enforcement. Record gaps and do not claim protections are enforced when they are not.

A stolen or compromised phone can expose host and repository access. Revoke its keys/tokens, terminate affected sessions as appropriate, assess exposure and rotate compromised credentials. Do not resume consequential work until integrity is established. Losing connectivity does not expand agent authority.

## Mobile review

Present concise summaries with direct links to full diffs, reports and tests. If the owner cannot inspect or understand the relevant evidence on the current device, defer approval or switch devices. No screen-size rule substitutes for comprehension. Use a project-approved notification or check-in channel; persistent sessions are not a guarantee that work completed successfully.
