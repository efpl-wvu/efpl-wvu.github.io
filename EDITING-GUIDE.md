# Editing the EFPL website: a guide for lab members

You don't need to install anything. Everything below is done on **github.com**.
Every change goes live about 2 minutes after you save it.

## The basics

1. Open the lab's repository on GitHub.
2. Click into the folder and file you want to change (see the table below).
3. Click the **pencil icon** (Edit this file).
4. Make your change. Keep the indentation (spaces at the start of lines) exactly
   as it is.
5. Click **Commit changes**, write a short note (for example "Add March news"),
   and commit to `main`.
6. Check the **Actions** tab. A green check means the site rebuilt
   successfully. A red ✗ usually means an indentation or quote mistake. Open
   the failed run to see which file and line caused it, then fix it the same way.

| To change… | Edit this file |
|---|---|
| Home page and its slideshow | `content/_index.md` |
| Research project list (titles, one-line summaries, tile images, speed-bar position) | `data/projects.yml` |
| A project's own page (story, figures, videos, papers) | `content/research/<project>.md` |
| Facilities | `content/facilities.md` |
| Team | `content/team.md` |
| Journal articles | `content/publications.md` |
| Conferences and talks | `content/conferences.md` |
| Media | `content/videos.md` (page address /media/) |
| Teaching | `content/teaching.md` |
| News (home page and News page) | `data/news.yml` |
| Join Us | `content/join.md` |
| Contact | `content/contact.md` |
| Menu, footer, lab address | `data/settings/settings.yml` |

## Common tasks

### Add a news item
In `data/news.yml`, add a block at the top:

```yaml
- date: 2027-03-15
  title: Jane Doe passes qualifying exam
  text: Congratulations to Jane on passing her Ph.D. qualifying exam.
  link:
```

It appears on the News page and, if it is among the three newest, on the home page.

### Change the home slideshow
In `content/_index.md`, under `slides:`, each slide has an `image`, `alt_text`,
`caption` and a link. Upload images (wide, at least 1920 px) to
`assets/uploads/hero/`. Keep 5–8 slides.

### Add a paper
In `content/publications.md`, copy an existing line that starts with `1.`
and edit it. Newest first, lab members in **bold**, and always include the
DOI link, written as `[View article](https://doi.org/...)`. Don't show the
full web address as the link text. Only add papers that are **published or accepted**.

### Add a lab member
1. Ask the person for permission and for a portrait photo (a vertical, 3:4
   photo works best).
2. Upload the photo: go to `assets/uploads/people/`, click **Add file →
   Upload files**. Use a simple file name such as `jane-doe.jpg`.
3. In `content/team.md`, copy one person block in the right group (Ph.D., M.S.,
   undergraduate or former undergraduate):

   ```yaml
      - name: Jane Doe
        role: Ph.D. Student
        research: Vortex ring–free surface interaction
        image: /uploads/people/jane-doe.jpg
        email: jd0001@mix.wvu.edu
        url:
   ```

When someone graduates, delete their block and add a line under **Alumni**.

### Replace a placeholder image
Upload your image to `assets/uploads/` **with exactly the same file name** as
the placeholder (for example `research-surfaces.jpg`). GitHub will replace the
old file. Then update the matching `alt_text` line in the page so it describes
the new image.

## Rules that keep the site accessible (required by WVU)

- **Every image needs `alt_text`** describing what it shows, for example
  "Schlieren image of a Mach 1.5 jet impinging on a flat plate". Don't start
  with "Image of".
- **Don't put text inside images.** Write it on the page instead.
- **Link text must make sense on its own.** "View the paper" works. "Click
  here" and full web addresses (https://…) do not.
- **Videos need captions.** YouTube's auto-captions are a start; check and
  correct them.
- **Don't change colors or fonts.** The WVU theme already meets the contrast rules.

## Watch your indentation

The page files use YAML, which is strict about spaces:

- Use **spaces, never tabs**.
- Items in a list line up exactly under each other.
- If a line contains a colon followed by a space (`: `) inside the text, or starts
  with `[`, wrap the whole text in double quotes: `name: "[Student name]"`.
