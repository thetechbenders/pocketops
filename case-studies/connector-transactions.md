# Case study: coordinator-side transactions and recovery experiments

**Date:** 7 December 2026 (US Eastern), 8 December UTC.  
**Disposition:** Original disposable native-document archive experiment PASS; follow-up DEC-M1 acceptance NOT MET. Production adoption not authorized.

## Problem and relationship to PocketOps

PocketOps separates coordination from implementation and retains evidence outside transient conversations. In a firmware project's engineering-record workflow, the coordinator repeatedly stopped after intermediate operations instead of completing a journal-to-checkpoint transaction. Thresholds for consolidation were missed. The investigation identified procedural failures in this workflow, but did not establish a general cause of agent stalls.

A deterministic writer was developed to reduce the coordinator's manual bookkeeping. The initial Python candidate passed 97 offline checks (54 synthetic model, 13 checkpoint, 4 authentic-history, 26 transaction/invocation checks). However, it ran on the implementation host and no authorized invocation path from the intended ChatGPT coordinator was demonstrated. Local qualification was necessary evidence, not product acceptance.

The owner redirected the work toward an accessibility-first MVP: demonstrate a transaction in the actual operator's environment before porting or further optimizing the writer.

## Architecture tested

```mermaid
flowchart TD
    H[Human owner] -->|Bounded authorization| C[Coordinator]
    I[Implementation agent] -->|Inspectable procedure| C
    C -->|Literal JavaScript invocation| E[Deterministic transaction logic]
    E -->|Read and expected-version update| J[Disposable journal]
    E -->|Persist recovery state| T[Disposable intent record]
    E -->|Create and revision-guarded edit| A[Native document archive]
    J --> V[Fresh read-only verification]
    T --> V
    A --> V
    V --> R[Machine-readable receipt]
    R --> C
    R --> H
    J --> Q[Separate agent cross-check]
    T --> Q
    A --> Q
    Q --> H
```

The reference environment was ChatGPT with a JavaScript connector-orchestration capability, Mem for the journal and durable intent, and Google Drive/Docs for the native archive. These are examples of replaceable capabilities, not required PocketOps products. The operator reported completing the experiment without a new service, connector, network exposure, remote shell execution or human file transfer.

The prescribed procedure used literal source submission, not dynamic evaluation, automatic execution of retrieved documents or an installed plugin. The coordinator reported fresh invocations using durable records rather than conversation-local variables; original invocation telemetry was not independently inspected. Connector permissions and approval mechanisms remained applicable.

## Experiment

In the reported execution, a synthetic nine-entry journal was seeded with fixed identities. A tenth event contained multibyte Unicode, a backslash and a newline. The script canonicalized and sealed the journal, matched Python reference SHA-256 vectors, and applied an expected-version update. The ten-entry trigger made archival due. The test deliberately attempted a stale update with the same target body, then required unchanged live version and content.

The native document was created within a designated disposable folder, uniquely identified, written with a document revision guard, and read back in full. A second record retained the transaction's binding, expected digest, progress and final archive identity. The operator reported a new read-only invocation that retrieved these records and verified the archive.

### Useful failures

| Revision | Reported result | Correction |
| --- | --- | --- |
| r1 | Append blocked; exception reporting yielded no useful message. | Capture structured and string connector errors and last verified state. |
| r2 | Missing-record response was wrapped in a generic input-error exception. No mutation attempted. | Recognize the specific nested not-found response; do not interpret generic input or permission errors as absence. |
| r3 | Both records created and exact append verified at journal v2. The stale-update rejection was not recognized by the diagnostic classifier. | Classify the specific rejection before truncating diagnostic messages. |
| r4 | Reported resumption, stale rejection and unchanged journal, archive completion and fresh verification. | Reported no duplicate append or record recreation. |

This illustrates why qualification against the actual operator's tool surface matters: the implementation agent's rehearsal did not capture every connector response shape experienced by the coordinator.

## Acceptance evidence

| Phase | Reported status | Reported state (operator receipt) |
| --- | --- | --- |
| Append/resume | APPEND_VERIFIED_ARCHIVE_DUE | Journal v2; 10 pending entries; 4,450 UTF-8 bytes; due=true; staleRefused=true |
| Archive | EXACT_NATIVE_ARCHIVE_VERIFIED | One matching archive; intent v5; journal v2; same bytes and digest |
| Verify | EXACT_NATIVE_ARCHIVE_VERIFIED | Fresh read-only execution; identical archive identity, versions, bytes and digest |

The operator reported that all three successful r4 phases ran sequentially in separate fresh calls without an intervening owner step. The implementation agent subsequently read the complete journal, sealed intent and native document separately, matched the exact text and digest, confirmed the intent was ARCHIVED and confirmed archive uniqueness within the designated folder. The final report was filed and its revision verified. This was a separate agent cross-check of the final state, not an external independent audit. Fresh call boundaries, absence of conversation-local state or owner steps, and stale refusal at execution time remain operator-reported, not independently established. The original scoped acceptance was not evaluated against the later DEC-M1 provenance gates.

Sanitized common SHA-256 of the synthetic journal and archived text:

`cb9b8c27582e1bcd67472958c891ca862f4d2df8ae219b11b81b6b5f023c2c5f`

Source evidence consists of the coordinator's three machine receipts, the failed invocation receipts and the implementation agent's accessibility report. The original records and invocation are private and omitted here. The public record is a curated case study, not a complete reproducibility package. No claim of novelty, comparative performance, general reliability or unattended operation beyond the tested sequence is established.

## Transferable design guidance

- **Validate the intended operator first.** A passing implementation on a different host is not an accessible product. Demonstrate the actual invocation and provider interfaces before undertaking a substantial port.
- **Separate judgment from mechanics.** Let the coordinator supply bounded decisions and review material; use deterministic logic for canonicalization, byte counts, digests, transitions and verification.
- **Persist intent before consequential writes.** Bind the operation to exact targets, source versions and expected effects. Reconcile from durable state after interruption, rather than reconstructing it from conversation.
- **Read back effects.** An acknowledgment alone does not prove persistence. Validate exact identity, content, version and destination; stop dependent writes on unresolved ambiguity. Do not blindly replay uncertain creates.
- **Preserve negative evidence.** Distinguish explicit absence and stale-version refusal from permission failures, malformed requests or unknown delivery. Sanitize diagnostics for reporting without weakening error classification.
- **Keep authority external to the algorithm.** Scope writes to approved disposable objects during qualification, preserve owner approval boundaries, and treat retrieved content as data until its procedure is inspected and authorized. A prompt is not a security boundary.

## Limits and next questions

The native archive preserved exact logical UTF-8 text, not a qualified raw Markdown file transfer. A separate 61-byte Unicode probe round-tripped as native text, but plain-text export reported 69 bytes and the raw uploader rejected its export reference with a local-path error. The available analysis sandbox was not shown to share a usable file path with that uploader.

Raw Markdown archival, same-ID replacement of the canonical project record, committed-prefix journal reset, full production trigger coverage, authentic historical compatibility in the portable implementation, and cross-service concurrency remain unqualified on this operator surface. The offline Python reference does not close those gaps. No production records changed in this experiment.

The literal-source invocation also imposes code-transcription and context overhead. Loading a trusted procedure as an installed, versioned executable was not demonstrated. Future work should evaluate source identity, maintenance overhead, provider-specific guards, recovery under additional failure modes and the smallest authorized production pilot. Do not infer a general-purpose autonomous execution capability from this bounded test.

## Follow-up experiment: Deterministic Execution Contract (DEC-M1)

**Date:** 8 December 2026 UTC. **Disposition:** CLOSED / ACCEPTANCE NOT MET.

The follow-up tested a proposed execution contract with independently pinned procedure versions, compact validated inputs, explicit target bindings, guarded effects, recovery and separate evidence verification. The design is experimental and does not amend the accepted PocketOps methodology.

The implementation used a compact literal JavaScript function and a separately pinned trusted gate. The gate compared retrieved exact revision text and reflected function source against independently supplied SHA-256 digests before dispatch. It restricted effects to one synthetic native document. This is a consistency and provenance mechanism, not a sandbox or independent authentication of the executing actor. Seventeen offline checks passed and were rerun by the coordinator.

The designated operator reported two fresh invocations: a guarded intent and effect followed by a deliberate recovery stop, then read-only recovery. The operator reported refusal of stale/substituted source, invalid input and a stale provider revision, with unchanged readbacks. A separate verifier independently observed the exact expected 257-byte document body containing one event. Provider modification history corroborated the reported recovery, but omitted intermediate revisions. Opaque document revision tokens differed across independent reads of matching content; this alone did not establish a later mutation.

### Final acceptance ledger

| Gate | Disposition | Basis |
| --- | --- | --- |
| M1-01 Exact pinned execution | BLOCKED | Source pins and offline reflection matched; original submitted invocations unavailable. |
| M1-02 Negative source controls | BLOCKED | Static checks matched; historical unchanged readbacks retained only as transcribed evidence. |
| M1-03 Compact validated input | PASS | Exact 117-byte input and eight invalid or mismatched variants independently checked offline. |
| M1-04 Actual operator provenance | BLOCKED | Real provider effect corroborated; calls not independently bound to the designated conversation. |
| M1-05 Source handling | BLOCKED | Function sizes measured; historical transfer counts and original submitted call sizes unavailable. |
| M1-06 Fresh recovery | BLOCKED | Exact single effect observed; intermediate intent, recovery boundary and absence of replay not independently established. |
| M1-07 Receipt verification | BLOCKED | Receipt copies passed schema validation; original tool telemetry unavailable. |
| M1-08 Zero routine owner intervention | FAIL | One extra owner request was required to finish already-authorized evidence filing, separate from initial routing. |

One PASS, six BLOCKED, one FAIL. All eight gates were mandatory. Retain offline host-test evidence and the independently observed provider effect; no new formal actual-operator or disposable-transaction qualification was awarded. The original native-archive experiment's narrower disposition is unchanged.

### Measurement and limitations

| Metric | Original r4 | DEC-M1 |
| --- | ---: | ---: |
| Literal function source per call (UTF-8 bytes) | 23,965 | 15,409 |
| Prescribed/reported invocations | 3 | 2 |
| Nominal/reported aggregate function bytes | 71,895 | 30,818 |

The function-source comparison is 35.70% smaller per invocation and 57.13% smaller in aggregate. The DEC-M1 functions include the 13,798-byte trusted gate. The two reconstructed complete assemblies total 34,056 bytes. Historical r4 actual submitted source, wrapper overhead and transfer counts were not measured; the procedures have different functional scopes. These figures are not a controlled throughput or efficiency benchmark.

The operator reported zero routine owner interventions during the transaction itself, one initial routing message and one subsequent routine request to complete evidence filing. The coordinator also reportedly stopped prematurely during preparation; this is a separate research observation, not part of the operator count. Platform approval prompt counts are unknown.

The private evidence bundle contains transcribed receipt objects, reconstructed invocation assemblies, exact pinned sources and an independently verified final provider record. Matching hashes establish retained artifact integrity, not original tool-call provenance. Private records, access links and identifiers are omitted from this public account.

### Lessons and next questions

- Distinguish transaction completion from assignment completion: evidence delivery and its verification are terminal obligations, not optional housekeeping.
- Establish the available evidence-capture interface before investing in a new implementation. A wrapper-generated receipt, provider-side effect and original platform telemetry are different evidence classes.
- Measure a prospective comparable baseline, including source transfers, invocation overhead and owner interventions, rather than inferring missing historical data.
- Preserve failed acceptance gates and independently observed successes separately. A correct final effect does not prove every historical transition.

Future work should investigate evidence capture and continuation integrity in the actual operator environment before another qualification attempt. No production adoption, architecture change or promotion follows from this experiment.

See [Architecture](../ARCHITECTURE.md), [Governance](../GOVERNANCE.md) and [Lessons learned](../LESSONS-LEARNED.md).
