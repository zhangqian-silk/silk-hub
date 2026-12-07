---
name: diagram-design
description: Design and craft publication-grade technical diagrams and mechanism visuals (inline SVG or standalone HTML/SVG) combining ByteByteGo architectural clarity with 3Blue1Brown concrete visual intuition, strict complexity budgets, and mandatory real-browser visual verification.
---

# Diagram Design

Create crisp, publication-grade static diagrams that teach a mechanism or architecture at a glance—avoiding default Mermaid slop, rainbow multi-color boxes, and cluttered arrow tangles.

## Style Anchor: ByteByteGo × 3Blue1Brown

- **ByteByteGo clarity:** explicit zones/trust boundaries, numbered step badges, left-to-right or top-to-bottom reading flow, and immediately scannable component roles.
- **3Blue1Brown intuition:** make invisible mechanics concrete—draw probability bars, growing context tapes, event buffers, queue slots, or side-by-side hit/miss and congested/isolated comparisons instead of generic empty rectangles.
- **Editorial restraint (90/10 rule):** keep **90% of the canvas neutral grayscale/surface** and reserve **10% for a single semantic accent color**. Accent is an editorial spotlight, not a category flag—coloring 5 boxes erases the signal.

## Philosophy & Complexity Budget

The highest-quality edit to a diagram is usually deletion. Before drawing, ask: *Will a reader learn more from this visual than from a crisp paragraph or table?* If not, use prose or a table instead.

| Dimension | Hard Budget (per diagram) |
| --- | --- |
| Primary nodes | ≤ 9 (split into overview + detail if higher) |
| Arrows / transitions | ≤ 12 (remove edges already implied by layout) |
| Accent focal elements | 1–2 focal nodes or one primary loop |
| Target visual density | ~4/10 (complete yet breathable without a guide) |

## Pattern Selection (Semantic First)

Pick the diagram structure from the underlying mechanism, not habit. Read [`references/common-patterns.md`](references/common-patterns.md) when planning concrete layouts, primitives, and anti-patterns for common types:

- **Flow & pipeline:** Request–response dispatch, streaming buffer + gate, multi-stage data flow
- **Loops & lifecycles:** Closed observation–action loop with runtime boundary, state machine
- **Contrasts & topologies:** Side-by-side before/after or hit/miss, 2×2 / 3-column topology grid, paired policy traces
- **Capacity & growth:** Growing state/context tape, fan-in queue/bottleneck, layered trust boundaries

## Mandatory SVG Geometry & Connector Rules

1. **4px alignment & paint order.** Place box origins, sizes, and gaps on a 4px grid. Draw zones first, then connectors, then node cards and foreground labels so lines never cut across boxes.
2. **Clean orthogonal or gentle curves.** Use orthogonal rounded elbows (`r=6–8`) or smooth single-bend curves; avoid messy diagonal crossings. Keep parallel routes ≥ 12px apart.
3. **Spread fan-out attachments.** Multiple edges leaving or entering one box edge must attach at evenly spaced points (`L * k / (N + 1)`, ≥ 12px apart), never stacked on one point.
4. **No box transit.** Never route a connector behind or through an unrelated intermediate node; reroute around it.
5. **Opaque label chips.** Any label near or crossing a line must sit on an opaque background chip matching the surface fill with visible padding—never let a stroke cut through text or let a chip overlap a node border.
6. **Semantic tokens & accessibility.** Consume host CSS semantic variables only (zero hard-coded hex colors) so light and dark themes work automatically. Include `role="img"`, unique `<slug>-t` / `<slug>-d` IDs via `aria-labelledby`, `<title>` as the first child of `<svg>`, a content-focused `<desc>`, valid XML, and no blank lines inside inline `<svg>` blocks in Markdown.

## Mandatory Visual Finish Gate

Never declare a diagram done from source inspection or build success alone:
1. Render in a real browser (pair with `web-verification` if starting a local server) and capture 2x screenshots in **light mode**, **dark mode**, and **narrow mobile (~390px)** width.
2. Inspect every rendered diagram directly for text clipping/overflow, line-through-text, misaligned markers, weak contrast, and horizontal page overflow.
3. Fix any visual flaw and re-capture until clean; keep scratch screenshots outside the Git repository.
