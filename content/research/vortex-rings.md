---
title: "Vortex Rings"
type: guide
description: "[One-sentence description of this project for search engines.]"

# The banner image, title and one-line summary come from data/projects.yml.
# Keep background_image the same as the image there.
topper:
  _bookshop_name: efpl/topper/project
  slug: vortex-rings
  background_image: /uploads/projects/vortex-rings.jpg
  settings:
    styles:
      color_palette: option-2

content_blocks:
  - _bookshop_name: efpl/section/project-story
    slug: vortex-rings
    aria_label: Project details
    key_result: "[One sentence with your headline result, e.g. Swirl reduced shock-cell oscillation amplitude by 40%.]"
    story: |
      Vortex rings are the building blocks of many unsteady flows, from jets to
      swimming animals. We study how rings interact with a free surface, and
      ongoing work examines inclined rings across a range of Reynolds numbers,
      inclination angles and submergence depths, recovering pressure and forces
      directly from PIV.

      [Add the main findings and the paper reference.]

    methods:
      - Continuous-laser PIV
      - LIF
      - FTLE
      - PIV-based pressure
    facilities: "[Facility used, e.g. Supersonic jet facility]"
    team:
      - "[Student name], Ph.D. student"
      - "[Your name], PI"
    figures:
      - image: /uploads/projects/vortex-rings.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption. Reproduced from Author et al. (Year), Journal.]"
      - image: /uploads/projects/vortex-rings.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
      - image: /uploads/projects/vortex-rings.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
    videos:
      - title: "[Video title]"
        description: "[One sentence describing what the video shows.]"
        poster: /uploads/projects/vortex-rings.jpg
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
