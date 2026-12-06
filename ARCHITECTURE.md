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

Federated (reference): the coordinator tracks missions and reconciles evidence while the human can inspect primary artifacts directly. Centralized: a persistent coordinator handles routing and presentation; preserve an independent evidence store and owner access. Coordinator-optional: the human or tooling performs coordination directly. All retain the same authority and evidence obligations.

## Dan's reference implementation

| Layer | Example | Responsibility |
| --- | --- | --- |
| Owner | Dan | Product and engineering decisions |
| Coordinator | Sara, a ChatGPT-based project management role | Mission preparation, evidence reconciliation and continuity |
| Client | iPhone with Blink Shell and ChatGPT | Inspection, instructions, approvals |
| Transport and persistence | SSH and tmux | Reattach to running work |
| Execution | Linux development host | Agent workspaces and toolchains |
| Implementation | Codex | Scoped changes and verification |
| Review | Claude | Independent report-only critique |
| Evidence | Git, GitHub, project-scoped document storage | Exact revisions and durable reports |

These are interchangeable examples, not required products. No private memory system, host configuration or account is required. See [Quickstart](QUICKSTART.md).

## Workspace and security boundaries

Use distinct mission IDs, branches and session names; reattach rather than duplicating work. Worktrees share objects and refs and are not a security boundary. For stronger separation use restricted clones, containers or separate OS users, scoped credentials and network/device restrictions. Reviewers should not have writable production checkouts or promotion credentials where practical. Coordinate shared host resources and overlapping changes.

The owner classifies each project's confidentiality, data sensitivity, operational impact and obligations; choose controls accordingly. Baseline: authenticated access, device lock, no credentials in prompts or logs, scoped access where available, backups, and a documented revocation/recovery path. For higher-risk work use per-device keys, hardware-backed credentials where supported, short-lived credentials, protected branches, restricted agent identities, and isolation appropriate to the threat. Prompt rules supplement rather than replace technical enforcement. Record gaps and do not claim protections are enforced when they are not.

A stolen or compromised phone can expose host and repository access. Revoke its keys/tokens, terminate affected sessions as appropriate, assess exposure and rotate compromised credentials. Do not resume consequential work until integrity is established. Losing connectivity does not expand agent authority.

## Mobile review

Present concise summaries with direct links to full diffs, reports and tests. If the owner cannot inspect or understand the relevant evidence on the current device, defer approval or switch devices. No screen-size rule substitutes for comprehension. Use a project-approved notification or check-in channel; persistent sessions are not a guarantee that work completed successfully.
