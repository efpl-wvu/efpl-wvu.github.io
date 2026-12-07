---
title: "Free-Surface Flows"
type: guide
description: "How a nearby free surface changes the flow and vortex shedding around a stationary flat plate, measured with time-resolved PIV."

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
    key_result: "Close to the surface, the flow around the plate falls into four regimes, two Coanda-type regimes, regular shedding and reversed flow, set by the angle of attack and the Reynolds number."
    story: |
      Hydrofoils, marine structures and near-surface energy harvesters all work
      close to the water surface, where the flow around them is no longer
      symmetric. We study how a free surface changes the flow around a flat plate
      using time-resolved two-dimensional PIV.

      Far from the surface, raising the angle of attack from 0° to 35° strengthens
      the leading-edge and trailing-edge vortices that the plate sheds. Close to the
      surface, at a depth of five plate thicknesses, the flow organizes into four
      regimes that depend on the angle of attack and the Reynolds number (about
      10³ to 3 × 10⁴): a Coanda-type regime in which a jet-like flow follows the
      plate, a regular-shedding regime with an asymmetric wake of leading- and
      trailing-edge vortices, a second Coanda-type regime and a reversed-flow
      regime.

      This work began during the lab director's doctoral research at the
      University of Massachusetts with Banafsheh Seyed-Aghazadeh. It leads into the
      lab's current free-surface experiments, including
      [vortex rings near a free surface](/research/vortex-rings/).

    methods:
      - Time-resolved PIV
      - Particle-streak visualization
      - Phase averaging
    figures:
      - image: /uploads/projects/free-surface-flows-streaks-overview.jpg
        alt_text: "Long-exposure photograph of glowing tracer-particle streaks around an inclined flat plate just below a rippled water surface"
        caption: "Long-exposure particle streaks around the inclined plate just below the free surface."
      - image: /uploads/projects/free-surface-flows-leading-edge.jpg
        alt_text: "Close-up of the inclined plate with particle streaks curling into a separated region above it"
        caption: "Close-up of the plate: streaks curl into the separated flow above it."
      - image: /uploads/projects/free-surface-flows-wake.jpg
        alt_text: "Particle streaks swirling in the wake behind the trailing edge of the plate"
        caption: "Particle streaks in the wake behind the trailing edge."
    references:
      - citation: "**Hadi Samsam-Khayani** and Banafsheh Seyed-Aghazadeh. \"Free surface proximity effects on flow dynamics around a flat plate.\" *Journal of Fluid Mechanics* 1010, A26 (2025)."
        url: https://doi.org/10.1017/jfm.2025.270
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
