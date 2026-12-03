---
title: Publications
type: guide
description: Journal articles and conference papers from the Experimental Flow Physics Lab.

topper:
  _bookshop_name: design-system/topper/default
  heading: Publications
  subheading: >-
    Journal articles and conference papers from the lab. Lab members are
    shown in bold.

content_blocks:

  # HOW TO ADD A PAPER
  # Copy one line that starts with "1." and edit it. Newest first.
  # Put lab members in **bold**, and link the DOI with the words "View article"
  # (WVU accessibility rules say not to show full web addresses as link text).
  # Only list papers that are published or accepted. Keep manuscripts under review off the site.

  - _bookshop_name: design-system/section/rich-text
    use_common_wrapper: true
    text: |
      ## Journal Articles

      ### 2026

      1. **[Student name]**, **[Your name]**. "[Vortex ring–free surface interaction paper title]." *[Journal]*, [volume], [pages] (2026). [View article](https://doi.org/xx.xxxx/xxxxx)
      1. **[Authors]**. "[Supersonic impinging jet paper title]." *Physics of Fluids*, [volume], [article number] ([year]). [View article](https://doi.org/xx.xxxx/xxxxx)

      ### [Year]

      1. **[Authors]**. "[Free-surface flow paper title]." *Journal of Fluid Mechanics*, [volume], [article number] ([year]). [View article](https://doi.org/xx.xxxx/xxxxx)

      ## Conference Papers and Presentations

      See [Conferences and Talks](/conferences/).

    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
      layout:
        padding: py-6 py-xxl-7
        max_cols: 18
      config:
        name: publication-list

  - _bookshop_name: design-system/section/cta-banner
    heading: Full publication record
    subheading: Google Scholar lists every paper with citation counts.
    buttons:
      - text: View on Google Scholar
        url: "[link to your Google Scholar profile]"
        icon: arrow-up-right-from-square
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-4
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: google-scholar
    use_common_wrapper: true
---
