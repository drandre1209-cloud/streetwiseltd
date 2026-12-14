# Streetwise Limited Website Architecture

## Approved design direction
A premium cartographic editorial system: precise, confident and tactile, combining deep ink blue with electric cobalt, warm paper and a signal-lime accent drawn from the supplied logo.

### Design movement
Contemporary cartographic editorial with technical field-notes and production-studio restraint.

### Core principles
- Lead with the buyer's project problem, not a generic company greeting.
- Make technical information legible, layered and useful.
- Treat maps, grids and route lines as a signature language, not decoration.
- Keep conversion actions persistent but calm; never invent prices or contact details.

### Color philosophy
Ink blue creates trust and technical depth. Cobalt echoes the supplied logo and modern mapping interfaces. Warm paper keeps the experience human and editorial. Signal lime is used sparingly for active states and project flow.

### Layout paradigm
Asymmetric editorial sections with a left-side index rail, off-grid content blocks, and wide project bands. The design should feel like a field atlas that opens into a production workspace.

### Signature elements
1. Coordinate-grid backgrounds and thin route-line overlays.
2. Numbered capability cards with expandable buyer context.
3. Warm paper panels that feel like plotted map sheets.

### Interaction philosophy
Every interaction reduces uncertainty: service tabs clarify fit, the builder turns a vague request into a useful brief, and project filters help visitors find evidence without a maze of pages.

### Animation
Use subtle 180–320ms fades and 1px route-line reveals. Avoid parallax, looping distractions and large motion; respect reduced-motion preferences.

### Typography
Use a crisp sans for interface and body copy with a sturdy display serif for occasional editorial emphasis. Hierarchy: compact uppercase labels, assertive 48–72px headlines, 18–20px explanatory text, and dense but readable service metadata.

### Brand essence
A Zambian technical and visual production partner for organisations that need geographic information made useful and presentable.
Personality: precise, practical, assured.

### Brand voice
Headlines are direct and outcome-led. CTAs are specific and low-friction.
Examples: “Turn project information into decisions people can use.” / “Tell us what the site needs to communicate.”

### Wordmark & logo
Use the supplied Streetwise Limited logo as-is; do not redraw or alter it. Pair it with restrained all-caps metadata and a simple wordmark lockup.

### Signature brand color
Cobalt blue: #1648C8.

## Technical architecture
- Next.js App Router with TypeScript and static export.
- Shared data arrays for verified services, sectors, projects and FAQs.
- Client-side interaction only where needed: tabs, accordions, filters and configurator.
- No database, authentication, payments or invented contact integration.
- Public routes: `/`, `/solutions`, `/projects`.
- SEO files: `public/robots.txt`, `public/sitemap.xml`, `public/manus-routes.json`, route-aware metadata.
