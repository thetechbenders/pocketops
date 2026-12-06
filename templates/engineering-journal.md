# Engineering journal

Use a measured UTC timestamp, for example:

```sh
date -u '+%Y-%m-%dT%H:%M:%SZ'
```

Append at meaningful milestones before beginning the next activity. For long work, record periodic factual updates where practical.

## Entry format

- Timestamp and milestone.
- Objective and observed starting state.
- Experiment or action actually performed.
- Evidence and results.
- Technical decision and concise rationale.
- Limitations, setbacks and next action.

Use literal file-writing mechanisms; avoid unquoted shell interpolation. Do not record a result before observing it. Preserve earlier entries, append explicit corrections, and label retrospective summaries. Do not include secrets, private model reasoning or unnecessary raw transcripts.

Record mission and agent identity/version if known. Corroborate entries with exact commits, CI run IDs or retained output; checkpoint records durably at milestones. A journal alone is self-attested evidence.
