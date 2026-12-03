---
title: "Ejector Design"
type: guide
description: "[One-sentence description of this project for search engines.]"

# The banner image, title and one-line summary come from data/projects.yml.
# Keep background_image the same as the image there.
topper:
  _bookshop_name: efpl/topper/project
  slug: ejector-design
  background_image: /uploads/projects/ejector-design.jpg
  settings:
    styles:
      color_palette: option-2

content_blocks:
  - _bookshop_name: efpl/section/project-story
    slug: ejector-design
    aria_label: Project details
    key_result: "[One sentence with your headline result, e.g. Swirl reduced shock-cell oscillation amplitude by 40%.]"
    story: |
      A supersonic ejector uses a high-speed primary jet to entrain and compress a
      slower secondary flow, with no moving parts. That makes ejectors attractive
      wherever a simple, robust pump is needed.

      [Describe your ejector work in 2–3 short paragraphs: the question, the
      facility and diagnostics, and what you found. I'll write this from your
      paper or abstract.]

    methods:
      - High-speed schlieren
      - Pressure measurements
      - PIV
    facilities: "[Facility used, e.g. Supersonic jet facility]"
    team:
      - "[Student name], Ph.D. student"
      - "[Your name], PI"
    figures:
      - image: /uploads/projects/ejector-design.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption. Reproduced from Author et al. (Year), Journal.]"
      - image: /uploads/projects/ejector-design.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
      - image: /uploads/projects/ejector-design.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
    videos:
      - title: "[Video title]"
        description: "[One sentence describing what the video shows.]"
        poster: /uploads/projects/ejector-design.jpg
    references:
      - citation: "**[Authors]**. [Title]. *[Journal]* [volume], [pages] ([year])."
        url: "[https://doi.org/...]"
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
      layout:
        padding: py-6 py-xxl-7
      config:
        name: project-details
    use_common_wrapper: true
---
