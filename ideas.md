# Joshua Sakolsky-Madaras Portfolio — Design Exploration

## Approach A — Observatory Ledger
**Very Brief Intro:** An editorial technical portfolio organized like an observatory field notebook: warm paper, ink, and meticulous orbital diagrams. It feels personal, analytical, and unusually tactile for a software portfolio.

**Probability:** 0.07

## Approach B — Blue Hour Systems
**Very Brief Intro:** A dark, cinematic information landscape that uses midnight blue, soft star fields, and precise engineering diagrams to unify an interactive portfolio. The experience feels like tracing a thoughtful path through a living technical system.

**Probability:** 0.04

## Approach C — Campus Archive
**Very Brief Intro:** A restrained academic archive inspired by museum catalogues, pairing off-white space with confident blue typography and annotated study artifacts. It is grounded, clear, and polished without feeling corporate.

**Probability:** 0.08

## Chosen Direction — Blue Hour Systems

### Design Movement
**Neo-editorial technical modernism**, combining the rigor of scientific atlases with a cinematic night-sky interface. It treats the portfolio as a connected ecosystem rather than a series of isolated résumé panels.

### Core Principles
1. **Narrative connection:** A single vertical rail moves through the site, evolving from a timeline into a constellation, carousel guide, and root system.
2. **Cinematic restraint:** Deep fields, sparse light, and considered highlights create drama without noisy gradients or glow overload.
3. **Technical legibility:** Every highly visual gesture is paired with clear labels, generous contrast, and concise explanatory copy.
4. **Earned interaction:** Animation responds to scroll, focus, and choice; it reveals relationships rather than merely decorating the page.

### Color Philosophy
The site begins in nearly-black indigo to create a contemplative, technical setting in which content appears as discoveries. Bone-white typography carries reading comfort, while an **electric chartreuse** accent signals selection, activity, and career momentum. Desaturated ice-blue sits behind it as a calm analytical contrast. The result is memorable rather than generic, with color reserved for meaningful states.

### Layout Paradigm
An **asymmetric guided journey** follows a thin, persistent “signal line” offset from the left edge. Modules interrupt and evolve around this line: centered hero, alternating timeline dossiers, an expansive constellation plane, a horizontal project reel, then a branching degree system. The page does not depend on repetitive centered card grids.

### Signature Elements
1. A chartreuse signal line with tiny index numbers that connects sections and carries scroll progress.
2. Fine technical contours and soft grain, used as background material rather than decoration.
3. Star/project nodes marked by outlined circles and short monospace metadata labels.

### Interaction Philosophy
Interactivity should make relationships intelligible. Timeline entries take focus as their scroll position arrives; constellation skills illuminate their project edges; root courses expand details on selection; projects open detailed overlays. Focus rings and keyboard controls remain visible and intentional.

### Animation
Use Framer Motion with a swift custom ease-out. Hero particles drift at imperceptibly slow speed; timeline focus shifts through opacity, vertical translation, and the signal line fill. Constellation nodes gently oscillate with CSS transforms. The project reel has smooth horizontal drag/scroll inertia; modal panels enter at 0.96 scale with opacity. Motion stays under 300ms for controls and is removed for `prefers-reduced-motion`.

### Typography System
Use **DM Mono** for indexes, labels, course nodes, and interaction metadata, paired with **Space Grotesk** for headings and body copy. Headings use high-weight, tight tracking, often at display scale. Body copy uses a relaxed line-height and a lower-contrast white. Capitalized mono labels organize navigation without being used for long reading.

### Brand Essence
**A visual systems portfolio for a builder translating computer science, data, and finance into intelligent tools.**

Personality: **inquisitive, precise, forward-looking.**

### Brand Voice
Headlines are declarative and slightly cinematic; CTAs name the outcome rather than issuing generic commands. Microcopy is factual, brisk, and anchored in the work.

Example headline: “Building signals from complex systems.”

Example CTA: “Trace the project connections”

### Wordmark & Logo
A compact **JS/ node mark**: two offset vertical bars resolve into a bracketed ‘S’ waveform, suggesting both code and a plotted data path. The wordmark uses a custom-looking spaced mono treatment, with `JSM` presented as an index rather than generic text.

### Signature Brand Color
**Signal Chartreuse — `#D8FF36`**. It is reserved for active data, progress, and key opportunities.

## Style Decisions

- The left-offset signal rail, section indices, and small field metadata are the continuous organizational device across the entire journey.
- All visual evidence must appear as a technical dossier, field-note capture, project artifact, diagram, or authored archive object; generic placeholder panels are not permitted.
- Signal Chartreuse (`#D8FF36`) is reserved for active states, connective lines, numerals, emphasized headlines, and primary actions. The final contact scene remains a dark “system activated” setting, with chartreuse used only for its key conversion signals.
- CTAs must describe the relationship or outcome they unlock, using an inquisitive, precise, forward-looking voice.
