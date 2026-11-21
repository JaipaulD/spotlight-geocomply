# G'intern Signal Discovery — Interactive Prototype

Front-end only prototype with fictional data and local state. No backend.

## Screens
- **Dashboard (/)**: G'intern header (logo, Dashboard/Assessments nav, Access button, avatar), left Tags sidebar (Integrity Flag, Needs Review, ETP Pick, HM Pick, + New tag), 4 summary cards, search, All Ratings filter, orange Quick Review, candidate table (posting, overall, cognitive, knowledge, video interview, date, star rating, status dropdown New/Reviewed/Shortlisted/Rejected). Only addition: small blue/purple Signal icon under "Submitted" with tooltip "2 responses highlighted for review".
- **Assessments (/assessments)**: simple list of assessment streams matching existing style.
- **Candidate panel** (slide-over, prev/next arrows, close):
  - Left: name + status, pipeline stepper (Applied → Offer), **Signal Discovery** (Candidate's Choice in blue, Suggested Response to Review in purple with "AI-assisted · Response Differentiation" and info tooltip + "How it works" expandable), then full **Video Response** list with inline labels, notes + Save Note, Lever tags, action buttons (Move to Longlist / HM Review / 1st Interview / Reject).
  - Right: overall score, cognitive/knowledge breakdown, collapsible Assessment Details, Contact, résumé preview, integrity info, Lever feedback/answer breakdown.
- Play Response scrolls to the matching question in the panel and starts it, highlighting it briefly.

## Demo candidates
- A: Choice Q1, Suggested Q4, 94%.
- B: Choice and suggestion same question → single combined card.
- C: No suggestion ("Not enough comparable responses yet") — choice only.
- Plus 2–3 filler candidates.
- Videos: public sample clips labeled "Sample footage".

## Technical
- TanStack routes `/` and `/assessments`; React context store for candidates (notes, ratings, tags, status, stage).
- shadcn-style tooltip/collapsible built with Radix if installed, otherwise lightweight custom.
- Blue/white tokens in styles.css plus `--signal-choice` (blue) and `--signal-ai` (purple).
- Tests for scenario rules (combined state, no-suggestion state).
