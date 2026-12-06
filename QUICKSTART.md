# Quickstart: one mission

This illustrative walkthrough uses a disposable example repository, not a claim that a new adopter has reproduced PocketOps. Install Git, SSH, tmux and your chosen agents using their own documentation. Configure project-appropriate credentials and verify remote access first.

1. Classify the example project and decide permitted actions. Choose a harmless documentation or local utility change. Set a time/resource budget and acceptance criteria.
2. From a phone SSH client (or any terminal), connect to your authorized development host and create a dedicated session and worktree:

```sh
ssh dev-host
tmux new-session -s example-M001
git clone git@github.com:OWNER/REPO.git example
cd example
git worktree add -b feature/M001 ../example-M001 HEAD
cd ../example-M001
git rev-parse HEAD
```

Replace placeholders; use an existing authorized checkout instead of cloning if appropriate. Launch the selected implementation agent in that workspace using its documented interface. Paste the completed mission from the coordinator chat or transfer an authorized assignment file. Store reports in a project folder or tracked documentation as appropriate; never place secrets in either. Detach with tmux's prefix then d; reattach using `tmux attach -t example-M001`. Inspect state before restarting anything.

3. Ask the implementer to return exact candidate, test output and journal. For independent review, use a separate restricted checkout of that candidate and a separate agent session; pass objective and relevant evidence, not instructions to approve.
   For a candidate already pushed to an authorized feature branch, open a separate reviewer session from the host shell. Use a distinct reviewer identity with read-only repository access; for a public repository, anonymous read access is also an option through an appropriate transport. Do not expose the implementer's credentials, writable checkout, deployment secrets or devices. Where stronger isolation is needed, run the reviewer in a restricted disposable environment. The following SSH example assumes the reviewer identity and its read-only access are already configured, and the candidate is available on the named branch:

   ```sh
   tmux new-session -s example-M001-review
   git clone --no-checkout git@github.com:OWNER/REPO.git example-M001-review
   cd example-M001-review
   git fetch origin feature/M001
   candidate='REPLACE_WITH_FULL_CANDIDATE_SHA'
   git checkout --detach "$candidate" && test "$(git rev-parse HEAD)" = "$candidate"
   ```

   Replace the placeholder with the full SHA from the qualification report. Stop if checkout or verification fails. A detached HEAD is not an access control; use the restricted identity/environment above. Keep review outputs separate from tracked source, and execute tests only in an authorized disposable environment. Launch the reviewer using its documented interface, deliver the report through the authorized project store, and leave the candidate unchanged.

4. Review the original report and triage findings. Authorize remediation within scope and retain regression evidence. Use the [templates](templates/README.md) and [worked record](examples/mission.md).
5. Present the final SHA, diff summary, evidence and residual risk to the owner. Record natural-language approval bound to that candidate if promotion is requested; verify the resulting object. Stop.

Track approximate active time, device category, reconnects, human interventions and agent usage when available. Missing metrics remain unknown. A full desktop remains useful when the task requires it.
