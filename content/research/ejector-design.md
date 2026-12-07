---
title: "Ejector Design"
type: guide
description: "Design of supersonic ejectors with CFD, the adjoint method and experiments."

# The banner image, title and one-line summary come from data/projects.yml.
# Keep background_image the same as the image there.
topper:
  _bookshop_name: efpl/topper/project
  slug: ejector-design
  background_image: /uploads/projects/ejector-design.jpg
  settings:
    styles:
      color_palette: option-2

content_blocks:
  - _bookshop_name: efpl/section/project-story
    slug: ejector-design
    aria_label: Project details
    key_result: "Reshaping the mixing chamber and moving the nozzle exit raised the entrainment ratio of a low-temperature ejector to 1.06, about 34% above the baseline design."
    story: |
      A supersonic ejector uses a high-speed primary jet to entrain and compress a
      slower secondary flow, with no moving parts. One use is removing boil-off gas
      from cryogenic storage tanks, such as those that hold liquefied natural gas,
      where a simple and robust pump is valuable.

      The lab director's earlier work combined theory, CFD and experiments to
      design ejectors for this role. For a two-dimensional ejector, the adjoint
      method reshaped the divergent section of the primary nozzle, the nozzle exit
      position and the inlet of the mixing chamber at the same time, raising the
      entrainment ratio by about 37% over the baseline geometry. For an
      axisymmetric low-temperature ejector, CFD-guided changes to the
      mixing-chamber diameter and the nozzle exit position were confirmed in
      experiments, and the simulations reproduced the double-choked, single-choked
      and backflow operating modes seen in the tests.

      This work was carried out at Pusan National University with the Rolls-Royce
      and Pusan National University Technology Centre.

    methods:
      - CFD
      - Adjoint method
      - Experiments
    figures:
      - image: /uploads/projects/ejector-design-flow-schematic.jpg
        alt_text: "Schematic of a supersonic ejector: the primary flow leaves a converging–diverging nozzle and forms shock cells, entrains the secondary flow through the effective throat, mixes in the mixing chamber and slows in the diffuser"
        caption: "Flow features inside a supersonic ejector. Reproduced from Samsam-Khayani et al., *International Journal of Thermofluids* 20, 100407 (2023), under a CC BY-NC-ND 4.0 license."
      - image: /uploads/projects/ejector-design-cfd-schlieren.jpg
        alt_text: "Numerical schlieren from a CFD simulation: diamond-shaped shock cells leave the primary nozzle and continue into the mixing chamber of the ejector"
        caption: "Numerical schlieren from CFD: the shock train of the primary jet entering the mixing chamber."
    # Short silent clips in assets/uploads/videos/, with a still image (poster) for each.
    videos:
      - title: "Shock train in an ejector (CFD)"
        description: "Numerical schlieren from a CFD simulation of a supersonic ejector, showing the shock cells of the primary jet entering the mixing chamber."
        mp4: /uploads/videos/ejector-cfd.mp4
        poster: /uploads/videos/posters/ejector-cfd.jpg
    references:
      - citation: "**Hadi Samsam-Khayani**, Sang Youl Yoon, Mirae Kim and Kyung Chun Kim. \"Experimental and numerical study on low-temperature supersonic ejector.\" *International Journal of Thermofluids* 20, 100407 (2023)."
        url: https://doi.org/10.1016/j.ijft.2023.100407
      - citation: "**Hadi Samsam-Khayani**, Seong Hyun Park, Man Yeong Ha, Kyung Chun Kim and Sang Youl Yoon. \"Design modification of two-dimensional supersonic ejector via the adjoint method.\" *Applied Thermal Engineering* 200, 117674 (2022)."
        url: https://doi.org/10.1016/j.applthermaleng.2021.117674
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
