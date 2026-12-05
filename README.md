# Riley Chen: A Portfolio That Teaches Its Own Design

This static instructor example uses HTML, CSS, and vanilla JavaScript. Riley Chen, the projects, the peer review, and the reflection are fictional. The contact form produces a local preview only; it does not transmit or store a message.

## Local Preview

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/`. No build or dependency installation is needed. Google Fonts requires a network connection; Georgia and sans-serif are provided as fallbacks.

## GitHub Pages

Merge the finished files into the branch to publish. In **Settings → Pages**, choose **Deploy from a branch**, select that branch and `/ (root)`, and save. Wait for the Pages deployment, then open the URL reported in Settings. The expected project URL is `https://alexandergshaw.github.io/final-repository/`, but it has not been verified as deployed. Follow “Explore Trail Notes” from Home and verify that the Projects illustration loads; also open a nested lesson and follow its return link. All site paths are relative to support the repository subpath.

## Design Choices

- **Proximity:** The small gap between the trail illustration and its caption groups the two before the space separating the next project.
- **Similarity:** Matching underlined “Explore Field Notes” links signal the same destination in two project cards.

## Concept Map

| Workshop Concept and Lesson | Portfolio Callout | Repeatable Test |
| --- | --- | --- |
| [Peer Review Criteria](lessons/peer-review-criteria.html) | [Home workshop panel](index.html#review) | Test the five checklist areas. |
| [Constructive Feedback](lessons/constructive-feedback.html) | [Home workshop panel](index.html#review) | Open the first field note and reproduce the observation. |
| [Model Peer Review](lessons/model-peer-review.html) | [Email field](about.html#email-field) | Click the Email label and watch focus move. |
| [Portfolio Pages and Semantic HTML](lessons/semantic-html.html) | [Home introduction](index.html#introduction) | Use the skip link and compare the heading outline. |
| [CSS and Visual Design](lessons/css-visual-design.html) | [Home panels](index.html#design-system) | Compare type and link styles with the lesson. |
| [Gestalt Proximity](lessons/gestalt-proximity.html) | [Trail illustration](projects.html#trail-project) | Compare image-to-caption and card-to-card spacing. |
| [Gestalt Similarity](lessons/gestalt-similarity.html) | [Project grid](projects.html#projects-grid) | Compare the two “Explore Field Notes” links. |
| [Responsive Layout Testing](lessons/responsive-layout.html) | [Project grid](projects.html#projects-grid) | Resize across 600px and 1000px. |
| [Accessibility Checks With WAVE](lessons/wave.html) | [Contact form](about.html#contact-form) | Run WAVE, locate any flagged element, fix, and retest. |
| [Text Contrast](lessons/text-contrast.html) | [Home introduction](index.html#introduction) | Check `#203b32` against `#f7f5eb`. |
| [Keyboard Navigation and Focus](lessons/keyboard-focus.html) | [First field note](projects.html#first-entry) | Tab to the button and use Enter or Space. |
| [JavaScript and DOM Manipulation](lessons/dom-manipulation.html) | [First field note](projects.html#first-entry) | Open and close the note; observe its state. |
| [Form Validation](lessons/form-validation.html) | [Email field](about.html#email-field) | Submit empty, try an invalid email, then correct it. |
| [File Organization and Relative Paths](lessons/file-organization.html) | [Project grid](projects.html#projects-grid) | Trace `assets/trail.svg` from Projects. |
| [GitHub Pages Deployment](lessons/github-pages.html) | [Home introduction](index.html#introduction) | After publishing, follow the project link and check the image. |
| [Portfolio Showcase](lessons/portfolio-showcase.html) | [Trail Notes](projects.html#trail-notes) | Follow the timed route and demonstrate the disclosure. |
| [Course Reflection](lessons/course-reflection.html) | [Trail Notes](projects.html#trail-notes) | Compare Riley’s reflection with the working feature. |

## Accessibility Log by Page

WAVE is **pending for every page**; no WAVE findings or zero-error result are claimed. To complete the audit, open each published page below with the WAVE browser extension, run it, inspect each error marker, fix the source, reload, and rerun until errors are resolved. Also test keyboard access and contrast manually; automated tools cannot establish accessibility on their own.

| Page | WAVE Status |
| --- | --- |
| `index.html` | Pending |
| `projects.html` | Pending |
| `about.html` | Pending |
| `guide.html` | Pending |
| `lessons/peer-review-criteria.html` | Pending |
| `lessons/constructive-feedback.html` | Pending |
| `lessons/model-peer-review.html` | Pending |
| `lessons/semantic-html.html` | Pending |
| `lessons/css-visual-design.html` | Pending |
| `lessons/gestalt-proximity.html` | Pending |
| `lessons/gestalt-similarity.html` | Pending |
| `lessons/responsive-layout.html` | Pending |
| `lessons/wave.html` | Pending |
| `lessons/text-contrast.html` | Pending |
| `lessons/keyboard-focus.html` | Pending |
| `lessons/dom-manipulation.html` | Pending |
| `lessons/form-validation.html` | Pending |
| `lessons/file-organization.html` | Pending |
| `lessons/github-pages.html` | Pending |
| `lessons/portfolio-showcase.html` | Pending |
| `lessons/course-reflection.html` | Pending |

## Checks and Publishing Status

- Static local-link and fragment check: 21 pages, no missing targets; each has one h1.
- Chromium local preview: disclosure activated with Enter and Space; form tested with blank and invalid values, correction, and successful local preview.
- Chromium responsive inspection: all 21 pages checked for document overflow at 320px and 1200px and near both breakpoints; project columns and the state note were inspected.
- WAVE and live deployment remain pending. Publish using the steps above and run WAVE on every listed page before claiming an audit result.
