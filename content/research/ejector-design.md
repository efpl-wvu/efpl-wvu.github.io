---
title: "Supersonic Ejector"
type: guide
description: "Design of supersonic ejectors with CFD, the adjoint method and low-temperature experiments."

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
      - image: /uploads/projects/ejector-design-bog-application.jpg
        alt_text: "Two diagrams: (a) heat leaking into a cryogenic storage tank produces boil-off gas above the liquid; (b) a pump and evaporator drive the primary flow of a supersonic gas ejector that draws the boil-off gas out of the tank and discharges it to an engine or boiler"
        caption: "Why ejectors: heat leaking into a cryogenic tank produces boil-off gas (a), which a supersonic ejector can draw off and deliver to an engine or boiler (b). Reproduced from Samsam-Khayani et al., *International Journal of Thermofluids* 20, 100407 (2023), CC BY-NC-ND 4.0."
      - image: /uploads/projects/ejector-design-flow-schematic.jpg
        alt_text: "Schematic of a supersonic ejector: the primary flow leaves a converging–diverging nozzle and forms shock cells, entrains the secondary flow through the effective throat, mixes in the mixing chamber and slows in the diffuser"
        caption: "Flow features inside a supersonic ejector. Reproduced from Samsam-Khayani et al., *International Journal of Thermofluids* 20, 100407 (2023), CC BY-NC-ND 4.0."
      - image: /uploads/projects/ejector-design-adjoint-flowchart.jpg
        alt_text: "Flowchart of the adjoint design process: baseline geometry, mesh and CFD, an objective function (maximize the secondary mass flow), adjoint shape sensitivity, then a modified geometry checked by CFD, simplified and refined to the final geometry"
        caption: "How the adjoint method reshapes the ejector: the shape sensitivity of the secondary mass flow drives each geometry update. From Samsam-Khayani et al., *Applied Thermal Engineering* 200, 117674 (2022)."
      - image: /uploads/projects/ejector-design-adjoint-geometry.jpg
        alt_text: "Outline of the baseline ejector (dashed) and the adjoint-modified ejector (solid), with labels giving the ratios of the changed dimensions: nozzle exit position, nozzle divergent section and mixing-chamber inlet"
        caption: "Baseline (dashed) and adjoint-modified (solid) geometry, with the size of each change. From Samsam-Khayani et al., *Applied Thermal Engineering* 200, 117674 (2022)."
      - image: /uploads/projects/ejector-design-adjoint-mach.jpg
        alt_text: "Mach number contours of the baseline ejector (top) and the adjoint-modified ejector (bottom), with insets showing where the zoomed views sit"
        caption: "Mach number contours of the baseline geometry (top) and the geometry modified by the adjoint method (bottom). From Samsam-Khayani et al., *Applied Thermal Engineering* 200, 117674 (2022)."
      - image: /uploads/projects/ejector-design-cad.jpg
        alt_text: "Exploded CAD view of the test ejector — primary nozzle, plate, suction chamber, mixing chamber and diffuser — above a line drawing of the assembled ejector"
        caption: "The axisymmetric test ejector: primary nozzle, suction chamber, mixing chamber and diffuser. Reproduced from Samsam-Khayani et al., *International Journal of Thermofluids* 20, 100407 (2023), CC BY-NC-ND 4.0."
      - image: /uploads/projects/ejector-design-test-rig.jpg
        alt_text: "Schematic of the low-temperature test rig: liquid-nitrogen tanks feed the primary line through an evaporator and the secondary line as boil-off gas, with thermocouples, pressure transmitters, cryogenic flow meters and valves around the supersonic ejector"
        caption: "Low-temperature test rig: liquid nitrogen supplies the primary flow through an evaporator and the secondary flow as boil-off gas. Reproduced from Samsam-Khayani et al., *International Journal of Thermofluids* 20, 100407 (2023), CC BY-NC-ND 4.0."
      - image: /uploads/projects/ejector-design-experiment-vs-cfd.jpg
        alt_text: "Two plots of entrainment ratio comparing numerical results (line) with experimental results (red points with error bars): (a) against nozzle exit position, (b) against the primary-to-secondary pressure ratio; the two agree closely"
        caption: "Entrainment ratio from experiments (points) and CFD (lines) for the optimized ejector, against nozzle exit position (a) and pressure ratio (b). Reproduced from Samsam-Khayani et al., *International Journal of Thermofluids* 20, 100407 (2023), CC BY-NC-ND 4.0."
    # Short silent clips in assets/uploads/videos/, with a still image (poster) for each.
    videos:
      - title: "Shock train in the ejector (CFD)"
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
