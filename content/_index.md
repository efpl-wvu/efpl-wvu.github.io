---
title: Home
description: >-
  The Experimental Flow Physics Lab at West Virginia University studies
  compressible and incompressible flows, from vortices in still water to
  supersonic jets.

# ---------------------------------------------------------------
# ROTATING BANNER ("flow gallery")
# 5–8 of your most striking images. Each needs alt_text (what it shows),
# a short caption, and ideally a link to the paper it comes from.
# A slide can also be a short silent .mp4 clip: add  video: /uploads/videos/<file>.mp4
# (keep clips under ~20 MB) plus video_description.
# ---------------------------------------------------------------
topper:
  _bookshop_name: efpl/topper/flow-gallery
  heading: Experimental Flow Physics Lab
  subheading: >-
    From vortices in still water to shock-laden supersonic jets, we
    measure, visualize and model the physics of flow.
  interval: 7
  ctas:
    - text: Explore Our Research
      url: /research/
      icon: arrow-right
    - text: Join Us
      url: /join/
  slides:
    - image: /uploads/hero/slide-1.jpg
      alt_text: "[Placeholder: describe image, e.g. High-speed schlieren image of a swirling supersonic jet]"
      caption: Swirling supersonic jet, high-speed schlieren
      link_text: View paper
      link_url: /research/swirling-jets/
    - image: /uploads/hero/slide-2.jpg
      alt_text: "[Placeholder: describe image]"
      caption: Vortex pair beneath a free surface, PIV
      link_text: View paper
      link_url: /research/free-surface-flows/
    - image: /uploads/hero/slide-3.jpg
      alt_text: "[Placeholder: describe image]"
      caption: Supersonic jet impinging on a wall, schlieren
      link_text: View paper
      link_url: /research/free-and-impinging-jets/
    - image: /uploads/hero/slide-4.jpg
      alt_text: "[Placeholder: describe image]"
      caption: Vortex ring cross-section, laser-induced fluorescence
      link_text: View paper
      link_url: /research/vortex-rings/
    - image: /uploads/hero/slide-5.jpg
      alt_text: "[Placeholder: describe image]"
      caption: Sweeping jet, phase-averaged flow field
      link_text: View project
      link_url: /research/sweeping-jets/
    - image: /uploads/hero/slide-6.jpg
      alt_text: "[Placeholder: describe image]"
      caption: Wake of a plunging plate, time-resolved PIV
      link_text: View project
      link_url: /research/plunging-plates/

# ---------------------------------------------------------------
# PAGE SECTIONS
# ---------------------------------------------------------------
content_blocks:

  - _bookshop_name: efpl/section/statement
    aria_label: About the lab
    kicker: About the Lab
    text: >-
      We study how fluids move, from **vortices in still water** to
      **shock-laden supersonic jets**, using optical diagnostics and
      data-driven analysis.
    ctas:
      - text: Our Research
        url: /research/
        icon: arrow-right
      - text: Meet the Team
        url: /team/
        icon: users
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
      layout:
        padding: py-6 py-xxl-7
      config:
        name: about
    use_common_wrapper: true

  - _bookshop_name: efpl/section/speed-bar
    heading: From Still Water to Supersonic
    subheading: >-
      Our projects span the full range of flow speeds. Point to or tab to a
      project to preview it, or select it to learn more.
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-2
      layout:
        padding: py-6 py-xxl-7
      config:
        name: speed-bar
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: efpl/section/project-tiles
    heading: Research Highlights
    subheading: Compressible and incompressible flow projects in the lab.
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
      layout:
        padding: py-6 py-xxl-7
      config:
        name: research-highlights
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: efpl/section/news-feature
    count: 3
    aria_label: News and featured publication
    featured:
      journal: Journal of Visualization, 2026
      title: "Experimental investigation of vortex-ring interaction with a free surface"
      authors: "**Asif Shorforaj Chowdhury** and **Hadi Samsam-Khayani**"
      url: https://doi.org/10.1007/s12650-026-01162-0
      image: /uploads/publications/jov-2026-vortex-ring.jpg
      alt_text: "Graphical abstract: vortex rings launched parallel to a water surface and measured with 2D PIV show three behaviors depending on how close they form to the surface: nearly symmetric propagation, rebound and jetting"
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: news-and-publication
    use_common_wrapper: true

  - _bookshop_name: design-system/section/cta-banner
    heading: Join Our Team
    subheading: >-
      We welcome motivated graduate and undergraduate students who enjoy
      building experiments and working with data.
    buttons:
      - text: Openings and How to Apply
        url: /join/
        icon: arrow-right
    settings:
      styles:
        audience: general
        tone: loud
        color_palette: option-2
      layout:
        padding: py-6 py-xxl-7
      config:
        name: join-cta
    use_common_wrapper: true
---
