# Common Technical Diagram Patterns

Reference catalog for `diagram-design`. Choose the pattern that matches the mechanism you are explaining, respect the complexity budget (≤ 9 primary nodes, 1–2 accent focal points), and pair structural clarity (ByteByteGo) with concrete visual intuition (3Blue1Brown).

---

## 1. Request–Response & Dispatch Flow

- **Use when:** showing how structured inputs enter a processing core and fan out into distinct outcome paths (e.g., API contract → stateless inference → response dispatch).
- **Layout:** 3-column left-to-right (`Input Zone` → `Focal Core` → `Outcome Dispatch Zone`).
- **Concrete primitives:** stacked input building blocks on the left; one accented core card in the center (optional probability bar chart or formula); fanned exit paths with dashed lines for error/incomplete branches.
- **Anti-patterns:** equal visual weight on happy path and error branches; cramming raw JSON blobs inside boxes.

## 2. Closed Loop with Runtime Boundary

- **Use when:** showing an iterative feedback system constrained by an outer harness, guardrail, or verification gate (e.g., autonomous Agent loop, evaluator–optimizer).
- **Layout:** outer dashed boundary rectangle enclosing a top forward path (`State → Policy → Gate → Output`) and a bottom feedback return loop (`Action → Verify → Execute → Observation back to State`).
- **Concrete primitives:** accented primary feedback loop with numbered step rings; opaque label chip on the long bottom return path; explicit rejection/failure loop-back.
- **Anti-patterns:** unlabeled return arrows; hiding who owns authorization/termination.

## 3. Side-by-Side Contrast (Before/After or Hit/Miss)

- **Use when:** contrasting two architectures or runtime states where spatial comparison tells the whole story (e.g., single-agent shared window vs. multi-agent isolated windows; prefix cache hit vs. cache miss).
- **Layout:** two equal-width side-by-side panels (or two stacked full-width horizontal tapes for sequence comparison).
- **Concrete primitives:** align corresponding segments vertically/horizontally so the divergence jumps out; highlight the winning/cached segments with the single accent and mute congested/recomputed segments in neutral fill.
- **Anti-patterns:** comparing two differently ordered flows; highlighting every single difference instead of the critical divergence.

## 4. Architecture & Trust Boundaries

- **Use when:** clarifying ownership, security isolation, or what crosses a boundary (e.g., Model Domain vs. Host Runtime; client vs. server responsibilities).
- **Layout:** 2–3 distinct dashed/tinted zone containers separated by a clear crossing channel with numbered handoff arrows.
- **Concrete primitives:** uppercase mono zone kickers (`MODEL DOMAIN`, `HOST RUNTIME`); shield/lock linear icons at the validation gate; explicit "proposal only / no side effects" vs. "real execution" boundary callout.
- **Anti-patterns:** putting components from different trust zones inside one container; ambiguous bidirectional arrows.

## 5. Topology / Pattern Grid (2×2 or 3-Column)

- **Use when:** comparing 3–4 canonical structural patterns of equal rank (e.g., 4 workflow topologies; 3 conversation-state continuation architectures).
- **Layout:** symmetric 2×2 grid or 3 equal columns, each inside its own crisp neutral zone with a numeric kicker (`01`–`04`) and a 1-line tradeoff takeaway at the bottom.
- **Concrete primitives:** mini self-contained micro-diagrams (3–5 tiny boxes each) sharing identical card height and arrow styles across panels.
- **Anti-patterns:** inconsistent internal layouts between panels; exceeding 4 panels in one diagram.

## 6. Stream Assembly & Termination Gate

- **Use when:** explaining incremental event streams (SSE, chunked protocols) where partial display differs from committed consumption.
- **Layout:** left-to-right 4 stages (`Ordered Event Stream` → `Client Buffer` → `Termination Gate` → `Commit vs. Abort`).
- **Concrete primitives:** stacked monospace event pills highlighting key timestamps (e.g., `TTFT`, `done`); explicit gate card checking `stop_reason` before JSON parsing or side-effect execution.
- **Anti-patterns:** drawing a single arrow from stream to execution that hides partial-chunk buffering and truncation checks.

## 7. Growing State / Sequence Tape

- **Use when:** visualizing how linear growth, window limits, or token budgets behave over time (e.g., multi-turn history concatenation, context window budget `T_in + T_gen ≤ W`).
- **Layout:** top-to-bottom progression (`Turn 1` → `Storage` → `Turn k`) or a segmented horizontal capacity bar.
- **Concrete primitives:** discrete token/segment blocks (`x₁`, `y₁`, …, `xₖ`) that visibly lengthen; dashed empty segment for remaining capacity; dimmed segments for historical/invisible tokens vs. accented active input.
- **Anti-patterns:** writing "context grows linearly" as plain text inside a box without visually showing the lengthening sequence.

## 8. State Machine / Lifecycle

- **Use when:** one entity moves through explicit states with guards, waits, retries, and terminal outcomes.
- **Layout:** left-to-right happy spine with clean orthogonal loop-backs below and terminal failure/cancel states separated clearly.
- **Concrete primitives:** distinct visual weight for active vs. terminal states; short guard labels on opaque chips; explicit distinction between retryable and terminal outcomes.
- **Anti-patterns:** spaghetti criss-cross transitions between every pair of states; missing terminal/timeout paths.

## 9. Fan-in Queue & Bottleneck

- **Use when:** multiple producers converge on one constrained resource, reviewer, or rate-limited service where queuing and backpressure matter.
- **Layout:** fanned sources on the left → explicit slotted queue box → single accented constrained gate → admitted vs. deferred/rejected outputs.
- **Concrete primitives:** visible discrete queue slots with concrete units/capacity labels; separate evenly spaced fan-in attachment points.
- **Anti-patterns:** equal-width pipes that hide contention; encoding overload only via red color without text/slot evidence.

## 10. Paired Policy / Decision Traces

- **Use when:** showing why two similar inputs diverge under the same ordered ruleset.
- **Layout:** two parallel horizontal tracks aligned column-by-column under shared ordered rule headers (`Rule 1` … `Rule N`).
- **Concrete primitives:** explicit status text + shape (`PASS`, `FAIL`, `SKIPPED`, `NOT REACHED`); one accented marker calling out the **first divergence**.
- **Anti-patterns:** using color-only dots without status words; continuing a blocked trace as if downstream rules still ran.
