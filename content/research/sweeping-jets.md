---
title: "Sweeping Jets"
type: guide
description: "[One-sentence description of this project for search engines.]"

# The banner image, title and one-line summary come from data/projects.yml.
# Keep background_image the same as the image there.
topper:
  _bookshop_name: efpl/topper/project
  slug: sweeping-jets
  background_image: /uploads/projects/sweeping-jets.jpg
  settings:
    styles:
      color_palette: option-2

content_blocks:
  - _bookshop_name: efpl/section/project-story
    slug: sweeping-jets
    aria_label: Project details
    key_result: "[One sentence with your headline result, e.g. Swirl reduced shock-cell oscillation amplitude by 40%.]"
    story: |
      Sweeping jets (fluidic oscillators) oscillate from side to side on their
      own, without moving parts, which makes them useful for flow control and
      mixing.

      [Describe your sweeping-jet work and findings.]

    methods:
      - High-speed schlieren
      - PIV
      - Phase averaging
    facilities: "[Facility used, e.g. Supersonic jet facility]"
    team:
      - "[Student name], Ph.D. student"
      - "[Your name], PI"
    figures:
      - image: /uploads/projects/sweeping-jets.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption. Reproduced from Author et al. (Year), Journal.]"
      - image: /uploads/projects/sweeping-jets.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
      - image: /uploads/projects/sweeping-jets.jpg
        alt_text: "[Describe what the figure shows]"
        caption: "[Figure caption]"
    videos:
      - title: "[Video title]"
        description: "[One sentence describing what the video shows.]"
        poster: /uploads/projects/sweeping-jets.jpg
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
