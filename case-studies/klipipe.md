# Case study: Klipipe

## The question

Can a human-directed, multi-agent engineering workflow turn a small Unix CLI idea into a useful, independently reviewed beta while the human operates primarily from a mobile terminal?

Klipipe sends G-code to Klipper through Moonraker. The initial objective was shell pipelines and a terminal console, not a fleet management platform.

## Development record

The following summarizes reported development and independent-review evidence from the December 2026 experiment. Internal iteration versions preceded the first official release.

| Iteration | Automated suite size | Development and review outcome |
| --- | ---: | --- |
| Internal 0.1.0 | 26 | Mock-qualified prototype; independent review identified four release-gating concerns. |
| Internal 0.2.0 | 47 | Pinned Moonraker/Klipper software-MCU qualification; original blockers independently resolved. |
| Internal 0.3.0 | 60 | Improved responsiveness; independent review discovered a high-volume output-loss regression. |
| Internal 0.4.0 | 66 | Revised bounded buffering; independent review accepted the milestone. |
| Official 0.1.0 beta | 66 | Seven hosted jobs, 462 passing test executions across Linux and macOS; GitHub prerelease published. |

Test execution counts are not counts of distinct tests. ARM userspace emulation and a software MCU are not physical hardware qualification. Native ARM and full physical acceptance were not established by these campaigns.

## A useful failure

Internal 0.3.0 separated output from the WebSocket event loop, resolving stalled-reader responsiveness. The new queue policy, however, could discard records during a burst even with a fast consumer.

Independent testing with actual upstream processes found that a 1,100-line burst delivered only 24 lines in one trial. The completed RPC was accompanied by a nonzero exit status. The reviewer withheld milestone acceptance.

The implementation agent subsequently adopted byte-budgeted buffering and coalescing, rather than the reviewer's suggested end-to-end backpressure design. Independent re-testing delivered 10,000 ordered records against the software-MCU bench and 50,000 against loopback. Remaining output limitations were documented, and the milestone was accepted.

## Product direction

Both agents independently proposed machine-state observation after four development cycles.

- **Afterimage:** narrowly scoped before/after macro-state snapshots and offline comparison.
- **Witness:** general state queries, predicates, waits and post-command expectations.

The owner selected Afterimage because macro development and diagnostics matched his needs better than broader automation. Witness was preserved as an alternative. Neither proposal was implemented in the first official beta.

## Why this case matters

The experiment illustrates autonomous implementation with independent evidence, a regression that ordinary tests missed, a reviewer accepting a competing solution, and human selection of product direction. Contemporaneous journals made the sequence observable.

It does not prove that the methodology is faster, cheaper or more reliable than conventional development. The case is a single project, without a controlled comparison, and earlier conclusions were sometimes visible in repository documents.

The release is a software milestone, not a certification of printer safety.
