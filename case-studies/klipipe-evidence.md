# Klipipe: sanitized evidence record

Retrospective curated record, 2026-12-06. Sources are the private project's qualification and independent review reports, Git history, release metadata and hosted CI records. The following anchors identify source records for authorized holders; they are not public access links. No private report files, credentials, hostnames, screenshots or source code are republished. Public readers can inspect this summary and its limitations but cannot independently reproduce private-source claims.

| Evidence ID | Source / anchor | Observation | Boundary |
| --- | --- | --- | --- |
| K-E01 | Internal 0.1.0, 788ddb5 | 26 host tests reported; review identified four blockers | Reported mock qualification |
| K-E02 | Internal 0.2.0, ca420e5 | 47 tests reported; reviewer verified original blockers resolved | One independent IPv6 fixture failure; not a universal pass |
| K-E03 | Internal 0.3.0, 94fd87b | 60 tests reported; reviewer found burst output loss and withheld acceptance | Completed RPC did not mean complete output; CLI exited nonzero |
| K-E04 | Accepted internal baseline f8c2488; tested implementation f22d4af | 66 tests; independent 10,000 software-MCU and 50,000 loopback records | Native ARM not established; emulated suite had fixture failures |
| K-E05 | v0.1.0, ee59e097a7bf848c8ec5236c638a2bff19de8010; CI candidate e2e6a6e; run 47614003342 | Seven jobs each passed 66 tests; release tree matched candidate | Hosted Linux/macOS, not physical qualification |
| K-E06 | v0.1.0 release metadata | Wheel SHA-256 6264a39f41c75dcfcae2d7b3533bb1413e3f106439388b1c2ecd08e7c40fbbdc; sdist 1937018ee08d14c9849f71cfbb1e0d2969566aa7ebf0213ba5f425d2fe3cc645 | Metadata matched qualified artifacts; originals private |
| K-E07 | Terminal candidate 0c5c5a5; review head 483dec2 | Independent reviewer reported 81/81 tests on Python 3.11–3.13, 28 redirected and 14 tty differential cases, no unintended differences | Mock/PTY; no independent upstream rerun or actual Blink check |
| K-E08 | Owner interaction and terminal sprint assignment | Mobile use motivated compact header and prompt | Qualitative observation; device-time and cost unmeasured |

## Worked historical disposition extract

K-E03: high-volume output-loss regression (original finding F24). Reviewer withheld milestone acceptance. Implementer selected alternative buffering design. K-E04 independently verified the material fix and accepted the milestone; minor limitations remained. This is a retrospective summary of a real triage sequence, not the original signed ledger.

## Measurement and integrity gaps

Original journals were contemporaneous supporting records with documented corrections; no tamper-proof journal or complete public raw-evidence bundle is claimed. Historical approval wording, timestamps, mobile share, reconnects, costs and intervention counts are not reconstructed here. The public case does not establish that every current PocketOps rule was in effect during the historical experiment. Future case studies should publish authorized primary artifacts and prospective metrics where feasible.
