# Case study: Klipipe

Klipipe is a Unix CLI for Klipper through Moonraker, initially aimed at shell pipelines and interactive console use rather than fleet management. The December 2026 experiment explored a human-directed mobile workflow.

## Development record

| Iteration | Suite size | Reported outcome |
| --- | ---: | --- |
| Internal 0.1.0 | 26 | Mock-qualified prototype; four review blockers |
| Internal 0.2.0 | 47 | Pinned upstream software-MCU qualification; original blockers independently verified as resolved |
| Internal 0.3.0 | 60 | Responsive output path; independent review found burst loss |
| Internal 0.4.0 | 66 | Revised bounded buffering; milestone accepted |
| Official 0.1.0 beta | 66 | 66 tests on each of seven hosted Linux/macOS jobs; GitHub prerelease published in private repository |

See [sanitized evidence record](klipipe-evidence.md) for revision anchors, verification boundaries and source descriptions. The underlying repository and reports are private; outsiders cannot independently fetch the originals. The public record is a curated summary, not a complete reproducibility package.

## Useful failure and creative direction

A bounded-output implementation improved responsiveness but lost records even with a fast sink. The independent reviewer withheld acceptance. The nonzero CLI exit reported failure despite a completed RPC; it was not a silent successful exit. The implementer chose byte-budgeted buffering and coalescing rather than the reviewer's proposed design. Subsequent independent host tests reported 10,000 ordered records against a software-MCU bench and 50,000 against loopback.

From shared repository context, agents separately proposed Afterimage (narrow macro-state snapshots) and Witness (general queries and expectations). The owner selected Afterimage because it fit the owner's needs. Neither was in the first beta. Shared context limits claims of independence.

## Mobile operation

The owner used iPhone/Blink and tmux for interaction with the remote development environment, coordination in ChatGPT and inspection of console output. The subsequent terminal sprint was explicitly motivated by that workflow. Its candidate introduced compact presentation at 40 columns or fewer; independent PTY verification reported 81 tests on three Python versions and 42 differential cases. At the recorded review, actual Blink verification of that candidate and hosted CI remained outstanding.

Historical device-time share, reconnect count, usage cost and human intervention counts were not systematically recorded. Do not infer them from the case. Prospective records should collect lightweight measurements where practical.

## Limits

This is a single uncontrolled project. No productivity or superiority claim is established. Software-MCU integration and ARM emulation are not native ARM or physical qualification. A later owner screenshot showed a ready response and position data on a real-printer console, but does not establish full physical acceptance or a recorded release risk decision. The beta is not a printer safety certification.
