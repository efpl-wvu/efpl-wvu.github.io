---
title: "Free and Impinging Jets"
type: guide
description: "Shock-cell structure and unsteady dynamics of supersonic free and impinging jets, studied with high-speed schlieren and modal analysis."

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
    key_result: "For a convergent–divergent nozzle with the wall three exit diameters away, the stagnation region \"breathes\" most strongly at NPR = 9, just above the nozzle's design pressure ratio of about 7.9."
    story: |
      When a supersonic jet strikes a surface, its shock cells, shear layers and the
      wall interact through a feedback loop that can produce strong unsteady loads
      and noise. This matters for vertical takeoff and landing vehicles, launch pads
      and other jet–surface problems. We image these flows with time-resolved
      Z-type schlieren and extract their dominant structures with proper orthogonal
      decomposition (POD).

      In our Physics of Fluids study, jets from convergent and
      convergent–divergent (C–D) nozzles struck a flat wall one, two and three exit
      diameters downstream over a range of nozzle pressure ratios (NPR). The
      convergent nozzle stayed underexpanded throughout, while the C–D nozzle went
      from overexpanded to underexpanded as the NPR passed its design value. Moving
      the wall closer pushed the first normal shock upstream. With the wall one
      diameter away, it cut the shock-cell pattern short and left a confined
      compression region; at two and three diameters, the first Mach disk and the
      stand-off shock near the wall became distinct. POD showed that raising the
      NPR spread the strongest fluctuations from small regions near shock
      intersections and the impingement point to the Mach disk, the shock cells,
      the shear layers and the wall jets.

      This work builds on the lab director's earlier schlieren study of free jets,
      which measured how the Mach disk's length and width change with nozzle
      pressure ratio (3 to 20), nozzle geometry and supply temperature (down to
      123 K).

    methods:
      - Time-resolved schlieren
      - POD
    facilities: "[Supersonic jet facility](/facilities/)"
    team:
      - "Grayson S. Hayes, Ph.D. student"
      - "Hadi Samsam-Khayani, PI"
    figures:
      - image: /uploads/publications/pof-2026-impinging-jets.jpg
        alt_text: "Instantaneous schlieren images (top row) and first POD modes (bottom row) of jets from a C–D nozzle striking a wall three exit diameters away at NPR = 7, 9 and 13; the breathing-like motion near the wall is strongest at NPR = 9"
        caption: "Schlieren images (top) and first POD mode (bottom) of a C–D nozzle jet striking a wall at three pressure ratios. From Hayes and Samsam-Khayani, *Physics of Fluids* (2026)."
      - image: /uploads/projects/free-and-impinging-jets-free-jet-structure.jpg
        alt_text: "The same underexpanded supersonic free jet in two schlieren images, taken with a horizontal knife edge (top) and a vertical knife edge (bottom), with labels marking the barrel shock, Mach disk, shear layer, reflected shock, first triple point and slip line"
        caption: "Shock features of an underexpanded free jet, imaged with a horizontal (top) and a vertical (bottom) schlieren knife edge."
    # Short silent clips in assets/uploads/videos/, with a still image (poster) for each.
    videos:
      - title: "Impinging jets from a C–D nozzle"
        description: "Schlieren movies of jets from a convergent–divergent nozzle striking a wall three exit diameters away at NPR = 3, 7, 9 and 19. Recorded at 6,000 frames per second and shown slowed down."
        mp4: /uploads/videos/impinging-jet-cd-nozzle.mp4
        poster: /uploads/videos/posters/impinging-jet-cd-nozzle.jpg
      - title: "Impinging jets from a convergent nozzle"
        description: "Schlieren movies of jets from a convergent nozzle striking a wall three exit diameters away at NPR = 3, 7, 9 and 19, shown slowed down."
        mp4: /uploads/videos/impinging-jet-convergent-nozzle.mp4
        poster: /uploads/videos/posters/impinging-jet-convergent-nozzle.jpg
      - title: "Supersonic jet striking a wall (1)"
        description: "High-speed schlieren movie of a supersonic jet striking a flat wall close to the nozzle, shown slowed down."
        mp4: /uploads/videos/impinging-jet-wall-1.mp4
        poster: /uploads/videos/posters/impinging-jet-wall-1.jpg
      - title: "Supersonic jet striking a wall (2)"
        description: "High-speed schlieren movie of a second supersonic jet striking the wall, with its shock cells and the stand-off shock near the wall, shown slowed down."
        mp4: /uploads/videos/impinging-jet-wall-2.mp4
        poster: /uploads/videos/posters/impinging-jet-wall-2.jpg
      - title: "Underexpanded free jet, NPR = 20"
        description: "Schlieren movie of a supersonic free jet at room temperature and a nozzle pressure ratio of 20, with its shock cells and turbulent shear layers."
        mp4: /uploads/videos/free-jet-npr20.mp4
        poster: /uploads/videos/posters/free-jet-npr20.jpg
      - title: "Low-temperature free jet, NPR = 10"
        description: "Schlieren movie of a supersonic free jet supplied with cryogenically cooled gas at a nozzle pressure ratio of 10."
        mp4: /uploads/videos/free-jet-low-temperature.mp4
        poster: /uploads/videos/posters/free-jet-low-temperature.jpg
    references:
      - citation: "**Grayson S. Hayes** and **Hadi Samsam-Khayani**. \"Experimental investigation of supersonic impinging jets across overexpanded and underexpanded regimes using schlieren and modal analysis.\" *Physics of Fluids* 38, 118113 (2026)."
        url: https://doi.org/10.1063/5.0356931
      - citation: "**Hadi Samsam-Khayani**, Binqi Chen, Mirae Kim and Kyung Chun Kim. \"Visualization of supersonic free jet flow structures subjected to various temperature and pressure ratio conditions.\" *Optics and Lasers in Engineering* 158, 107144 (2022)."
        url: https://doi.org/10.1016/j.optlaseng.2022.107144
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
