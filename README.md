# Experimental Flow Physics Lab (EFPL) website

The lab website, built with WVU's official Hugo theme (WVU Design System v3).
This follows **Option A** of WVU's Faculty and Lab Website Guidelines: a static
site hosted on GitHub Pages that can use the `efpl.wvu.edu` address after it
passes WVU's branding and accessibility review.

- **To edit pages:** see [EDITING-GUIDE.md](EDITING-GUIDE.md). No software is needed;
  you can edit everything on github.com.
- **Before launch:** work through [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md).

---

## How the site is put together

| Folder or file | What it holds |
|---|---|
| `content/` | One file per page (`_index.md` is the home page; `research/` holds the research overview, the two regime pages and one page per project). |
| `data/projects.yml` | **The list of research projects.** The home-page speed bar, the research tiles and every project banner read it. |
| `data/news.yml` | **All news items.** The home page shows the newest three; the News page shows all of them. |
| `data/settings/settings.yml` | Masthead, main menu and footer. |
| `assets/uploads/` | All images: `hero/` (home slideshow), `projects/` (one per project), `people/`, and `videos/` for short .mp4 clips. |
| `assets/scss/_efpl.scss`, `assets/js/efpl-flow-gallery.js` | Styles and the slideshow script for the lab's custom sections. They use only WVU colors and type. |
| `layouts/` | The lab's custom sections (flow-gallery banner, speed bar, project tiles, project story, news, people cards, video grid, course cards) plus an accessibility fix for the theme's breadcrumbs. |
| `hugo.yml` | Site settings and the list of WVU theme modules. |
| `.github/workflows/deploy.yml` | Builds and publishes the site every time `main` changes. |

The design comes from three modules that Hugo downloads automatically:

- `github.com/wvuweb/wvu-ds-v3-hugo` (the WVU theme)
- `github.com/wvuweb/wvu-ds-v3-bookshop-components` (WVU page sections: heroes, cards, profiles and so on)
- `github.com/cloudcannon/bookshop/hugo/v3` (the system the sections are built on)

Their exact versions are locked in `go.mod` and `go.sum`, so the site will not
change unexpectedly when WVU updates the theme. To pull in WVU's latest theme
updates, run `hugo mod get -u`, then test the site locally before committing.

---

## One-time setup on GitHub (about 20 minutes)

1. **Create a GitHub organization for the lab** (free), for example `efpl-wvu`,
   with the PI as owner. This keeps the site under the lab's control when
   students graduate.
2. **Create a repository named `efpl-wvu.github.io`** (use your
   organization name + `.github.io`). This name makes the preview site load at
   the root address `https://efpl-wvu.github.io/`, which the WVU theme needs.
   The theme's links all start with `/`, so a project subfolder will not work.
3. **Upload these files** to the repository (drag and drop the unzipped folder
   contents on the repository page, or use `git push`).
4. In the repository, open **Settings → Pages** and set **Source** to
   **GitHub Actions**.
5. Open the **Actions** tab. The "Build and deploy site" workflow runs
   automatically. After about 2 minutes the site is live at
   `https://efpl-wvu.github.io/`.
6. **Give students access:** Settings → Collaborators and teams → add them with
   the **Write** role. WVU's web team confirmed there are no requirements for
   giving graduate students edit access.

## Moving to efpl.wvu.edu (after WVU approval)

1. Pass WVU's branding and accessibility review (see the checklist).
2. Ask WVU ITS to point `efpl.wvu.edu` at GitHub Pages. GitHub's custom-domain
   instructions tell them which DNS record to create (a `CNAME` to
   `efpl-wvu.github.io`).
3. In **Settings → Pages**, enter `efpl.wvu.edu` as the custom domain and tick
   **Enforce HTTPS** once it becomes available.
4. Ask WVU's web team to add the site to SiteImprove. They have offered to do this.

---

## Previewing changes on your own computer (optional)

Small text edits can be made on github.com without previewing. For layout
changes, preview locally:

1. Install **Hugo extended 0.152.2** (the version the theme is tested with):
   <https://github.com/gohugoio/hugo/releases/tag/v0.152.2>
2. Install **Go** (<https://go.dev/dl/>) and **Dart Sass**
   (<https://github.com/sass/dart-sass/releases>) and make sure both are on your PATH.
3. In this folder run:

   ```bash
   hugo server
   ```

4. Open <http://localhost:1313>. The page reloads every time you save a file.

Note: newer Hugo versions (0.153 and later) removed features the WVU theme
still uses and will fail to build. Stay on 0.152.2 until WVU updates the theme.

---

## Notes for the technical maintainer

- Pages use `type: guide` so they get a "topper" (page header) plus a list of
  `content_blocks`. Every block's `_bookshop_name` matches a component in
  `wvu-ds-v3-bookshop-components/component-library/components/`. Copy the
  `blueprint:` from that component's `.bookshop.yml` to add a new kind of section.
- Custom sections live in `layouts/partials/bookshop/components/efpl/`. They use
  only WVU Design System and Bootstrap classes and WVU brand colors, with no
  rounded corners or decorative borders (WVU guideline).
- The home slideshow follows the WAI-ARIA carousel pattern. It has a visible
  Pause/Play button, pauses while the pointer is over it, stops when keyboard
  focus enters it, and starts paused with no fades when the visitor's
  device asks for reduced motion.
- `layouts/_partials/breadcrumbs.html` overrides the theme's breadcrumbs. The
  only change is moving the `/` separators inside each `<li>`, which fixes a
  WCAG list-structure error that the original markup triggers.
- In production builds, the theme adds WVU's Google Tag Manager container, so
  WVU analytics apply to the site.
- The theme loads WVU fonts and the Flying WV logo from `static.wvu.edu` and
  Adobe Fonts. These may not display on the `github.io` preview address but
  will work on `efpl.wvu.edu`.
- The WVU components also support visual editing in CloudCannon, the CMS
  WVU's demo site uses, if you ever want a point-and-click editor. It's not required.
