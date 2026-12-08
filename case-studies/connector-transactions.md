# Case study: recoverable coordinator-side transactions

**Date:** 7 December 2026 (US Eastern), 8 December UTC.  
**Disposition:** PASS for a disposable native-document archive experiment; production adoption not authorized.

## Problem and relationship to PocketOps

PocketOps separates coordination from implementation and retains evidence outside transient conversations. In a firmware project's engineering-record workflow, the coordinator repeatedly stopped after intermediate operations instead of completing a journal-to-checkpoint transaction. Thresholds for consolidation were missed. The investigation identified procedural failures in this workflow, but did not establish a general cause of agent stalls.

A deterministic writer was developed to reduce the coordinator's manual bookkeeping. The initial Python candidate passed 97 offline checks (54 synthetic model, 13 checkpoint, 4 authentic-history, 26 transaction/invocation checks). However, it ran on the implementation host and no authorized invocation path from the intended ChatGPT coordinator was demonstrated. Local qualification was necessary evidence, not product acceptance.

The owner redirected the work toward an accessibility-first MVP: demonstrate a transaction in the actual operator's environment before porting or further optimizing the writer.

## Architecture demonstrated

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

The reference environment was ChatGPT with a JavaScript connector-orchestration capability, Mem for the journal and durable intent, and Google Drive/Docs for the native archive. These are examples of replaceable capabilities, not required PocketOps products. No new service, connector, network exposure, remote shell execution or human file transfer was required for the successful experiment.

The coordinator retrieved the procedure and submitted its source literally in the supported execution environment. This was not dynamic evaluation, automatic execution of retrieved documents, or a reusable installed plugin. Each invocation was a fresh execution; durable records, not conversation-local variables, carried transaction state. Connector permissions and approval mechanisms remained applicable.

## Experiment

A synthetic nine-entry journal was seeded with fixed identities. A tenth event contained multibyte Unicode, a backslash and a newline. The script canonicalized and sealed the journal, matched Python reference SHA-256 vectors, and applied an expected-version update. The ten-entry trigger made archival due. The test deliberately attempted a stale update with the same target body, then required unchanged live version and content.

The native document was created within a designated disposable folder, uniquely identified, written with a document revision guard, and read back in full. A second record retained the transaction's binding, expected digest, progress and final archive identity. A new invocation independently retrieved these records and verified the archive without writing.

### Useful failures

| Revision | Observed result | Correction |
| --- | --- | --- |
| r1 | Append blocked; exception reporting yielded no useful message. | Capture structured and string connector errors and last verified state. |
| r2 | Missing-record response was wrapped in a generic input-error exception. No mutation attempted. | Recognize the specific nested not-found response; do not interpret generic input or permission errors as absence. |
| r3 | Both records created and exact append verified at journal v2. The stale-update rejection was not recognized by the diagnostic classifier. | Classify the specific rejection before truncating diagnostic messages. |
| r4 | Resumed the existing transaction, verified stale rejection and unchanged journal, completed archive and fresh verification. | No duplicate append or record recreation. |

This illustrates why qualification against the actual operator's tool surface matters: the implementation agent's rehearsal did not capture every connector response shape experienced by the coordinator.

## Acceptance evidence

| Phase | Observed status | Verified state |
| --- | --- | --- |
| Append/resume | APPEND_VERIFIED_ARCHIVE_DUE | Journal v2; 10 pending entries; 4,450 UTF-8 bytes; due=true; staleRefused=true |
| Archive | EXACT_NATIVE_ARCHIVE_VERIFIED | One matching archive; intent v5; journal v2; same bytes and digest |
| Verify | EXACT_NATIVE_ARCHIVE_VERIFIED | Fresh read-only execution; identical archive identity, versions, bytes and digest |

All three successful r4 phases ran sequentially in separate fresh calls without an intervening owner step. The implementation agent subsequently read the complete journal, sealed intent and native document separately, matched the exact text and digest, confirmed the intent was ARCHIVED and confirmed archive uniqueness within the designated folder. The final report was filed and its revision verified. This was a separate agent cross-check, not an external independent audit.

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

Raw Markdown archival, same-ID canonical HQ replacement, committed-prefix journal reset, full production trigger coverage, authentic historical compatibility in the portable implementation, and cross-service concurrency remain unqualified on this operator surface. The offline Python reference does not close those gaps. No production records changed in this experiment.

The literal-source invocation also imposes code-transcription and context overhead. Loading a trusted procedure as an installed, versioned executable was not demonstrated. Future work should evaluate source identity, maintenance overhead, provider-specific guards, recovery under additional failure modes and the smallest authorized production pilot. Do not infer a general-purpose autonomous execution capability from this bounded test.

See [Architecture](../ARCHITECTURE.md), [Governance](../GOVERNANCE.md) and [Lessons learned](../LESSONS-LEARNED.md).
