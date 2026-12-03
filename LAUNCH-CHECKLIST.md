# Launch checklist: efpl.wvu.edu

WVU asks for **at least three weeks** for the approval and launch process, and
the site must have **zero WCAG A/AA accessibility errors** before you submit it.
Check SCM – Digital Services' blackout periods when you pick a launch date.

## 1. Replace every placeholder (lab members can do this on github.com)

On GitHub, search the repository for `[` to find each placeholder. There are
about 100 of them, mostly in these places:

- [ ] **`data/settings/settings.yml`**: building and room, lab email
- [ ] **`content/team.md`**: your name, title, bio, portrait and links; Ph.D.,
      M.S., undergraduate and former undergraduate students with photos (with
      their permission)
- [ ] **`data/projects.yml`** and each **`content/research/<project>.md`**: key
      result, story, figures with captions and alt text, videos, papers
- [ ] **`content/conferences.md`**, **`content/teaching.md`**, **`content/videos.md`**
- [ ] **`data/news.yml`**: journal name and link for the vortex ring paper;
      your name for the Toledo seminar
- [ ] **`content/publications.md`**: real papers with titles and links (published or accepted only)
- [ ] **`content/_index.md`**: slideshow images and captions; featured publication
- [ ] **`content/facilities.md`**: nozzle, tunnel, camera and laser specifications
- [ ] **`content/join.md`**: current openings and start term
- [ ] **`content/contact.md`**: office and lab locations
- [ ] **All images in `assets/uploads/`**: every file says "PLACEHOLDER IMAGE".
      Replace each one with a real photo or flow image of the same name:
  - `hero/slide-1.jpg` … `slide-6.jpg` (home slideshow, 16:9, at least 1920 px wide)
  - `projects/*.jpg` (one per project; used for tiles, banners and previews)
  - `facility-*.jpg` (five lab photos, 3:2)
  - `headshot-placeholder.jpg`: no need to replace. Just set each person's own `image`
- [ ] **Every `alt_text`** describes its new image
- [ ] Review the research descriptions and confirm nothing reveals unpublished
      results or details from proposals that are still pending

## 2. Check before you submit

- [ ] Run the **Siteimprove Accessibility Checker** browser extension on every
      page of `https://<your-org>.github.io/` and fix any A/AA errors.
      (An automated WCAG 2.1 A/AA scan of the starter site with axe-core found
      zero errors. Re-check after you add real content.)
- [ ] All links work, and no link text is a bare web address
- [ ] The site looks right on a phone
- [ ] Videos, if any, have accurate captions
- [ ] PDFs, if any (such as your CV), are accessible (tagged, with real text, not scans)

## 3. WVU approval (SCM – Digital Services)

- [ ] **At least 3 weeks before launch:** submit the **Website Approval & Launch
      Form** on webstandards.wvu.edu (Designers and Developers → Requesting
      Site Approval and Launch) and create the **Conceptboard** for initial review.
      Give the preview address `https://<your-org>.github.io/`.
- [ ] **At least 2 weeks before launch:** make the requested revisions and
      request official approval in Conceptboard.
- [ ] After approval, ask **WVU ITS** to set up DNS for `efpl.wvu.edu`
      (a CNAME record pointing to `<your-org>.github.io`).
- [ ] In GitHub **Settings → Pages**, add the custom domain `efpl.wvu.edu` and
      turn on **Enforce HTTPS**.
- [ ] Ask WVU's web team to add the site to **SiteImprove** monitoring. They
      offered to do this.

## 4. After launch

- [ ] Link to the site from your MMAE faculty profile, Google Scholar profile,
      email signature and talk slides
- [ ] Assign one student to update News and Publications each month
