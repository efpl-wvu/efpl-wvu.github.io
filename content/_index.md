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
      video: /uploads/videos/arc-jet-plasma.mp4
      alt_text: "Pink plasma jet glowing inside the round test chamber of the arc-heated hypersonic tunnel"
      video_description: "Slowed-down video of the pink plasma jet inside the test chamber of the arc-heated hypersonic tunnel"
      caption: Plasma jet in the arc-heated hypersonic tunnel
      link_text: See our facilities
      link_url: /facilities/
    - image: /uploads/hero/slide-2.jpg
      video: /uploads/videos/plate-bubbles-near-surface.mp4
      alt_text: "Hydrogen-bubble visualization of a flexibly mounted plate just below a water surface, with a large vortex rolling up in its wake"
      video_description: "Hydrogen-bubble visualization of an oscillating plate just below a water surface, shedding vortices that interact with the surface"
      caption: Oscillating plate near a free surface, hydrogen-bubble visualization
      link_text: View project
      link_url: /research/plunging-plates/
    - image: /uploads/hero/slide-3.jpg
      alt_text: "Schlieren image of an underexpanded supersonic free jet leaving a nozzle, with a train of shock cells"
      caption: Underexpanded supersonic free jet, schlieren
      link_text: View project
      link_url: /research/free-and-impinging-jets/
    - image: /uploads/hero/slide-4.jpg
      alt_text: "Dye visualization in a green laser sheet: a vortex ring rolling up just below the water surface"
      caption: Vortex ring near a free surface, dye visualization
      link_text: View project
      link_url: /research/vortex-rings/
    - image: /uploads/hero/slide-5.jpg
      alt_text: "Long-exposure particle streaks around an inclined flat plate just beneath a deformed water surface"
      caption: Flow around a flat plate below a free surface, particle streaks
      link_text: View project
      link_url: /research/free-surface-flows/
    - image: /uploads/hero/slide-6.jpg
      video: /uploads/videos/plunging-plate-surface.mp4
      alt_text: "Green laser sheet showing tracer particles around a plate tilted just below the water surface"
      video_description: "Laser-sheet visualization of a plate plunging just below the water surface"
      caption: Plunging plate near a free surface, laser-sheet visualization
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
