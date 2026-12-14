# Rubin GP — Personal Website (v1.0)

**Public language:** Romanian (Moldova/Romania).  
**Type:** static personal presentation website — HTML/CSS/vanilla JS; no accounts, no database, no trackers, no external API, no recurring hosting costs on GitHub Pages (eligible public repo).

## What is included

- Hero portrait, positioning and contact CTA.
- About Rubin GP and personal principles.
- Four competence areas (strategy, marketing, sales, systems).
- RGPBusiness explained as a separate professional project (not confused with the personal identity).
- Process, human/personal perspective, social/contact links.
- Responsive mobile navigation, accessible anchor navigation, semantic HTML, text email copy action, SVG favicon, Open Graph, Person JSON-LD, optimized WebP portrait.

## Grounding and publication controls

Content is based on the user's current Rubin GP Master Context v2.2, user-supplied branding preferences and other account information, plus publicly accessible LinkedIn. It makes **no claims about clients, case-study results, years of experience, formal degrees, revenue or guaranteed business outcomes**.

**Contacts requiring final profile check before broad promotion:**
- Instagram `https://www.instagram.com/rubingpsocial/` appears in prior account notifications, live status could not be independently checked.
- Facebook `https://www.facebook.com/Rubyn.G.Freeman` appears as the personal website in the indexed Rubin GP LinkedIn profile, live status could not be independently checked due to Facebook access restrictions.
- LinkedIn `https://md.linkedin.com/in/rubin-gp-0a3654163` was found in public search.
- Email `rubin.gpb@gmail.com` was explicitly provided by the user.

Portrait was cropped from an image appearing on the user's publicly shared Facebook story screenshot, stripped of screenshot UI. If this is AI-edited or AI-generated imagery, it should not be represented as documentary evidence of an actual business event. The site only uses it as a portrait, not to assert any event.

## Test

Run a local static server:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. No build step. Review on 360px, 390px and desktop. Test menu open/close, anchors, email link/copy and all external social destinations.

## Deploy — GitHub Pages

Create a **new empty** repository `Rubin-rgpb.github.io` for a short default URL `https://rubin-rgpb.github.io/`. Push **contents** of this folder to the main branch (not parent folder). In repository Settings → Pages, choose source **Deploy from a branch**, branch `main`, folder `/ (root)`; confirm HTTPS deployment. This is independent from `RubinGP-Today` and `rgpb-founder-command-center`.

**Custom domain later:** Register a domain the user owns (e.g. `rubingp.com` only if available), configure its DNS records and set the same domain in GitHub Pages settings. Do not place a `CNAME` file without actual ownership.

## Visual system

Midnight ink `#0D1321`, warm ivory `#F5F1E8`, burgundy red `#AD3849`, muted champagne `#C9A66B`; Manrope + Lora with system font fallbacks. Note that the full `Rubin_GP_Identity_v2_1` source artifacts were not found in the accessible Library, so treat this as a closely aligned **working design**, not proof of identical final brand kit implementation.

## Privacy

No client-side contact form, no analytics, no cookies created by site JavaScript. The email copy control uses browser clipboard permission and falls back to showing the email.

## Version and status

v1.0 — finished static website package. Not a verified live deployment until the separate GitHub repository is created, uploaded and Pages confirms the public URL.
