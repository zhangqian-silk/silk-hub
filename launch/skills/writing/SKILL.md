---
name: writing
description: Write, rewrite, structure, or polish articles, essays, technical deep-dives, notes, and documentation with clear structure, restrained prose, primary-source rigor, and minimalist visual presentation.
---

# Writing

Produce standalone, publication-grade writing that communicates ideas, causal chains, and tradeoffs directly—without generic AI boilerplate, forced templates, or visual clutter.

## Modes

- **Outline / Plan:** propose angle, core question, section progression, visual slots, and key sources; do not rewrite the full piece until aligned.
- **Draft / Rewrite:** write or restructure the document directly, honoring repository conventions and verifying builds or visuals when applicable.
- **Review / Polish:** audit read-only or edit for logical gaps, prose clichés, citation rigor, and layout clarity.

## Structure & Narrative

- **Standalone clarity.** Treat every piece as independently publishable. Avoid hidden cross-page reading dependencies; when mentioning adjacent concepts, state only the direct interface, relationship, or constraint needed to understand the current point rather than expanding their full background.
- **Open directly on substance.** Start with the core object, thesis, or question. Skip throat-clearing background, promotional praise, writing intent, and "in this article / below" roadmaps.
- **Organic progression.** Organize sections along real causal, dependency, or analytical lines rather than fixed templates. When tracing evolution across approaches, frame newer solutions as uncovering and solving historical bottlenecks rather than older ones awkwardly "hitting a wall." Use examples only when they clarify a mechanism or judgment—never for artificial symmetry.
- **No cross-medium repetition.** Prose, tables, and visuals divide labor: visuals clarify structure and relationships, tables compare key decision dimensions, and prose carries causality, nuance, and tradeoffs.

## Prose Craft & Emphasis Rhythm

- **Clear, restrained register.** Match tone to the piece (e.g., academic-blog precision for deep-dives, crisp narrative for essays) using concrete, concise language and consistent terminology across the entire document.
- **Ban AI prose clichés.** Cut corporate/PM buzzwords, empty "not A, not B, but C" antitheses, meta-signposts ("simply put / notably"), and repetitive mechanical transitions ("To address this / Facing such scenarios / Therefore...") across consecutive sections.
- **Breathing paragraphs & staged emphasis.** Vary section openings and separate problem framing from core arguments. Surface each section's key conclusion in a short standalone paragraph with targeted **bolding** instead of burying it inside a wall of text; split clean two-party contrasts or responsibilities into a crisp two-bullet list. Group closely related points rather than shattering prose into single-sentence fragments.

## Evidence & Citations

- **Primary sources only.** Back key claims, frameworks, and data exclusively with necessary primary sources—original papers, official blogs/docs/reports, authoritative institutions, or first-party source code. Avoid citing personal books, secondary compilations, or derivative notes, and skip footnotes for common fundamentals.
- **Verifiable and honest.** Use clean inline markers (`[1]`) matching a bottom reference list ordered by first appearance. Verify external URLs return `HTTP 200`, quote official wording verbatim, and explicitly label author-constructed examples or qualitative diagrams.

## Minimalist Presentation & Visuals

- **Standard Markdown first.** Write tables, ordered/unordered lists, blockquotes, and citations in clean standard Markdown so the site typography renders consistent borderless horizontal-rule tables, optically centered list markers, and clickable footnotes—avoid hand-coded HTML table shells or decorative boxed counters.
- **Restrained diagrams & visual finish gate.** When adding diagrams (e.g., SVG), pair clear flow with concrete visual intuition, using **90% neutral surface/grayscale + 10% single semantic accent** (no rainbow multi-color boxes or hard-coded colors) and opaque backing chips behind line-crossing labels. After editing layout styles or visuals, inspect rendered light, dark, and narrow-mobile (~390px) views in a real browser before handoff.
