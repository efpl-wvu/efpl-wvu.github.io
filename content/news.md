---
title: News
type: guide
description: News from the Experimental Flow Physics Lab.

topper:
  _bookshop_name: design-system/topper/default
  heading: News
  subheading: Papers, talks, awards and milestones from the lab.

content_blocks:
  # News items live in data/news.yml (the home page shows the newest three).
  - _bookshop_name: efpl/section/news-list
    aria_label: All news
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
      layout:
        padding: py-6 py-xxl-7
      config:
        name: news-list
    use_common_wrapper: true
---
