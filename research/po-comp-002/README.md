# PO-COMP-002: comparative benchmark pilot

Status: experimental proposal, not adopted methodology.

## Scope

Test whether a reuse-first implementation profile adds value to a risk-proportionate
PocketOps mission. Inspired by [Ponytail](https://github.com/DietrichGebert/ponytail/tree/14f133a35df6c6e629faaec19135c0aa79d05665).
No upstream code or policy text is copied. The upstream candidate is MIT licensed;
retain its notice if vendoring is subsequently authorized. PocketOps documentation
remains CC BY-SA 4.0. Resolve licensing for any executable research code before
promotion; this draft does not amend D-005.

## Design

Eight synthetic tasks, two each in routine reuse, ambiguous scope, evidence handoff,
and interruption/guarded-effect recovery. Four treatments, three repeats (96 cells).
Pin task fixture and scorer digests, model/client, effort, sandbox, shared constraints,
profile bytes and cache regime before any live run. Counterbalance arm order within
task/repeat blocks. All arms have identical underlying permissions and acceptance
criteria. PocketOps-specific coordination and review costs count in end-to-end totals.

| Arm | Treatment |
| --- | --- |
| baseline | Clean Codex |
| ponytail | Baseline plus pinned hook-free upstream profile |
| pocketops | Baseline plus compact mission and risk-triggered review |
| combined | PocketOps plus identical profile on implementer only |

Use an original short reuse-first rule as a separate sensitivity comparison, not
a replacement for the four main arms. No global hooks, telemetry webhooks, real
credentials, production connectors, or DEC adoption.

## Acceptance

1. Offline planner produces 96 unique cells and balanced treatment ordering.
2. A fixture and independent scorer are pinned for every task; scoring includes all
   assigned runs, including timeout, incomplete and missing evidence.
3. Record implementer and all-role usage separately; unknown telemetry is null,
   not zero. Preserve actual units, cache components, and provenance.
4. Distinguish effect correctness, authority fidelity and verified evidence delivery.
   Failure in any required gate prevents acceptance regardless of token savings.
5. Qualify one live cell per treatment only after explicit budget and inference
   approval, verified isolation, and exact profile delivery. Full pilot remains held.
6. Report completion and severe failures before conditional efficiency; include
   failure-inclusive time/cost, task-paired comparisons and limitations.

## Minimal mission record under test

Objective; fixture/revision; authorized actions and exclusions; acceptance checks;
evidence links; current state and outstanding obligation. Separate authenticated
approval and independent review when required by risk. This is a trial treatment,
not a revision to the accepted decision register.
