---
title: "Swirling Jets"
type: guide
description: "How swirl changes the instability modes and shock-cell oscillations of supersonic jets."

# The banner image, title and one-line summary come from data/projects.yml.
# Keep background_image the same as the image there.
topper:
  _bookshop_name: efpl/topper/project
  slug: swirling-jets
  background_image: /uploads/projects/swirling-jets.jpg
  settings:
    styles:
      color_palette: option-2

content_blocks:
  - _bookshop_name: efpl/section/project-story
    slug: swirling-jets
    aria_label: Project details
    story: |
      Adding swirl to a supersonic jet changes which instability modes it selects
      and how its shock cells oscillate. We generate swirl in a plenum fed by one
      axial and four tangential inlets, opening different combinations of
      inlets to set the swirl level, and study free and impinging jets with
      time-resolved schlieren, PIV and data-driven modal analysis.

      Results will appear here once the study is published.

    methods:
      - High-speed schlieren
      - PIV
      - POD / SPOD
      - BMD
    facilities: "[Supersonic jet facility](/facilities/)"
    team:
      - "Grayson S. Hayes, Ph.D. student"
      - "Frazer Glen, undergraduate researcher"
      - "Hadi Samsam-Khayani, PI"
    figures:
      - image: /uploads/projects/swirling-jets-piv-particles-1.jpg
        alt_text: "Raw PIV particle image of a seeded supersonic jet leaving a nozzle at the right edge, with shock cells visible as bands in the particle density and a turbulent mixing layer downstream"
        caption: "Raw PIV particle image of a seeded supersonic jet; the flow leaves the nozzle at right."
      - image: /uploads/projects/swirling-jets-piv-particles-2.jpg
        alt_text: "A second raw PIV particle image of the seeded supersonic jet, showing the shock-cell pattern near the nozzle and the turbulent jet farther downstream"
        caption: "A second PIV particle image of the jet."
    # Short silent clips in assets/uploads/videos/, with a still image (poster) for each.
    videos:
      - title: "Swirling free jets"
        description: "High-speed schlieren movies of supersonic free jets from the swirl plenum under different inlet settings, shown slowed down."
        mp4: /uploads/videos/swirl-free-jets.mp4
        poster: /uploads/videos/posters/swirl-free-jets.jpg
      - title: "Impinging jet with and without swirl"
        description: "Schlieren movies of jets from the convergent nozzle striking a wall 3.5 exit diameters away: no swirl at NPR = 4.4 (left), no swirl at NPR = 6.1 (middle) and the strongest swirl setting at NPR = 6.1 (right), shown slowed down. False color: warm colors are brighter than the background and blue is darker."
        mp4: /uploads/videos/swirl-impinging-comparison.mp4
        poster: /uploads/videos/posters/swirl-impinging-comparison.jpg
    references:
      - citation: "**Frazer Glen**, **Asif Shorforaj Chowdhury** and **Hadi Samsam-Khayani**. \"Experimental investigation of swirl-induced oscillations in supersonic jets.\" APS Division of Fluid Dynamics Meeting, Orlando, FL, November 2026."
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
