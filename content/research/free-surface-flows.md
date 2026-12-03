---
title: "Free-Surface Flows"
type: guide
description: "[One-sentence description of this project for search engines.]"

# The banner image, title and one-line summary come from data/projects.yml.
# Keep background_image the same as the image there.
topper:
  _bookshop_name: efpl/topper/project
  slug: free-surface-flows
  background_image: /uploads/projects/free-surface-flows.jpg
  settings:
    styles:
      color_palette: option-2

content_blocks:
  - _bookshop_name: efpl/section/project-story
    slug: free-surface-flows
    aria_label: Project details
    key_result: "[One sentence with your headline result, e.g. Swirl reduced shock-cell oscillation amplitude by 40%.]"
    story: |
      Vortices that reach a free surface shape mixing and transport at the
      air–water interface and leave signatures that can be seen from above. We
      study how coherent vortical structures interact with a free surface using
      PIV, laser-induced fluorescence and Lagrangian coherent structures.

      [Add the main findings from your Journal of Fluid Mechanics paper.]

    methods:
      - Time-resolved PIV
      - LIF
      - FTLE
      - Free-surface imaging
    facilities: "[Facility used, e.g. Supersonic jet facility]"
    team:
      - "[Student name], Ph.D. student"
      - "[Your name], PI"
    figures:
      - image: /uploads/projects/free-surface-flows.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption. Reproduced from Author et al. (Year), Journal.]"
      - image: /uploads/projects/free-surface-flows.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
      - image: /uploads/projects/free-surface-flows.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
    videos:
      - title: "[Video title]"
        description: "[One sentence describing what the video shows.]"
        poster: /uploads/projects/free-surface-flows.jpg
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
