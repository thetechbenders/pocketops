# Lessons learned

These observations come from early PocketOps project experience, particularly the Klipipe experiment. They are working hypotheses and practical guidance, not results from a controlled comparison against other engineering methodologies.

| Observation | Practical implication |
| --- | --- |
| A reviewer found a serious output-loss regression after the developer passed its entire suite. | Existing tests cannot establish completeness. Independent adversarial workloads matter. |
| The developer chose a different buffering design; the reviewer later accepted it. | Supply evidence and desired behavior rather than forcing a preferred implementation. |
| A test failed in a container that advertised IPv6 but could not create IPv6 sockets. | Distinguish a product defect from a fixture or environment defect. |
| ARM emulation exposed failures not explained by later successful runs. | Retain failed evidence; do not equate emulation with native hardware qualification. |
| Shell expansion corrupted a journal entry. | Use literal file-writing mechanisms and explicit corrections. |
| Journal timestamps were estimated instead of measured. | Generate timestamps from the actual clock and label reconstructed times. |
| Long review sessions consumed limited agent usage. | Budget reviews, focus re-reviews on blockers and avoid redundant qualification. |
| Separately prepared pitches, from shared repository context, converged on state observation but targeted different users. | Choose product direction using actual needs, not feature count. |

## Mobile lessons

Persistent remote sessions make disconnection less disruptive. Short, readable reports and explicit next actions reduce the need for large displays. Terminal ergonomics deserve their own qualification, especially narrow widths and redirected output.

Mobile-first does not mean mobile-only. Use a larger screen or direct hardware access when the task demands it.

## Open questions

How much independent review reduces defect escape rates, how the workflow compares with conventional development in cost and elapsed time, and how well it generalizes across teams remain unmeasured. Track agent usage, human intervention, accepted changes and escaped defects in future case studies rather than claiming productivity multipliers without a baseline.

## Prospective measurement

At mission close record approximate active owner time, device category, interventions, reconnects, agent usage and elapsed time when available. Unknown is acceptable. Track escaped defects and deferred findings. The owner and coordinator can be bottlenecks; parallel missions compete for host resources. Team and regulated settings need additional governance. These observations are not a measured productivity comparison.
