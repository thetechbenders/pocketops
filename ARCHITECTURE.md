# Architecture

PocketOps separates the control surface from the execution environment. A mobile device need not compile software, retain a full checkout, or keep a network connection open throughout a build.

```mermaid
flowchart TD
    H[Human product owner] --> P[Planning and coordination]
    H --> M[Mobile SSH client]
    M --> T[Persistent terminal sessions]
    P --> I[Implementation assignment]
    P --> R[Independent review assignment]
    T --> I
    T --> R
    I --> G[Git candidate]
    G --> R
    G --> C[Build and test evidence]
    R --> E[Review findings]
    C --> H
    E --> H
```

## Reference setup

| Layer | Example | Responsibility |
| --- | --- | --- |
| Control surface | iPhone with Blink Shell and ChatGPT | Objectives, inspection, approvals |
| Transport | SSH | Authenticated remote access |
| Session persistence | tmux | Reattach to ongoing development sessions |
| Execution | Dedicated Linux host | Worktrees, agents, local toolchains |
| Implementation | Codex or another coding agent | Scoped changes and verification |
| Independent review | Claude or another reviewer | Evidence-based critique |
| Source of truth | Git and GitHub | Exact revisions, PRs, release provenance |
| Evidence store | Project-scoped document storage | Reports and durable handoffs |

The tools are examples, not requirements. A laptop, tablet or desktop can use the same process.

## Workspace boundaries

Use separate worktrees for routine parallel assignments. Worktrees share Git objects and references, so they are not a security boundary or a guarantee of blinded review. Use isolated clones or containers with restricted access when stronger separation is required. Keep reviewers away from writable production checkouts and devices.

Use a distinct session and task identifier for each assignment. Reattach after a mobile disconnection rather than starting duplicate work. Keep credentials out of prompts, transcripts and repository artifacts. Use least-privilege repository and host access.

## Evidence flow

The implementation agent records the exact candidate revision and verification results. The reviewer receives that revision and returns a report; neither a green terminal nor a confident summary substitutes for the actual evidence. The coordinator compares findings against the current candidate and prepares the next authorized task.

The mobile device is a control surface, not a privileged execution boundary. Losing access to it must not authorize an agent to expand scope.
