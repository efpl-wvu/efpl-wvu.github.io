---
title: "Free and Impinging Jets"
type: guide
description: "[One-sentence description of this project for search engines.]"

# The banner image, title and one-line summary come from data/projects.yml.
# Keep background_image the same as the image there.
topper:
  _bookshop_name: efpl/topper/project
  slug: free-and-impinging-jets
  background_image: /uploads/projects/free-and-impinging-jets.jpg
  settings:
    styles:
      color_palette: option-2

content_blocks:
  - _bookshop_name: efpl/section/project-story
    slug: free-and-impinging-jets
    aria_label: Project details
    key_result: "[One sentence with your headline result, e.g. Swirl reduced shock-cell oscillation amplitude by 40%.]"
    story: |
      When a supersonic jet strikes a surface, its shock cells, shear layers and
      the wall interact through a feedback loop that can produce strong unsteady
      loads and noise. We image these flows with high-speed schlieren and extract
      their dominant structures with modal decomposition.

      We also study normally impinging jets as a cooling method, pairing PIV of
      the flow with lifetime-based phosphor thermometry of the surface.

      [Add the main findings from your Physics of Fluids paper.]

    methods:
      - High-speed schlieren
      - POD / SPOD
      - PIV
      - Phosphor thermometry
    facilities: "[Facility used, e.g. Supersonic jet facility]"
    team:
      - "[Student name], Ph.D. student"
      - "[Your name], PI"
    figures:
      - image: /uploads/projects/free-and-impinging-jets.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption. Reproduced from Author et al. (Year), Journal.]"
      - image: /uploads/projects/free-and-impinging-jets.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
      - image: /uploads/projects/free-and-impinging-jets.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
    videos:
      - title: "[Video title]"
        description: "[One sentence describing what the video shows.]"
        poster: /uploads/projects/free-and-impinging-jets.jpg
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
