---
title: Research
type: guide
description: Compressible and incompressible flow research at the Experimental Flow Physics Lab.

topper:
  _bookshop_name: design-system/topper/default
  heading: Research
  subheading: >-
    Two flow regimes, one experimental toolkit: optical diagnostics and
    data-driven analysis from still water to supersonic jets.

content_blocks:
  # --- Overview: a short description of the lab's research ---
  - _bookshop_name: design-system/section/rich-text
    heading: Overview
    text: |
      The Experimental Flow Physics Lab studies how unsteady flows organize
      themselves across the full range of speeds, from vortex rings in still
      water to supersonic jets and arc-heated hypersonic plasma. Our work
      centers on vortex dynamics, free-surface flows, fluid–structure
      interaction, and the shocks, shear layers and instabilities of
      supersonic jets.

      We measure these flows with time-resolved particle image velocimetry
      (PIV), volumetric particle tracking, high-speed schlieren,
      laser-induced fluorescence (LIF) and Lagrangian coherent structures
      (FTLE), and we analyze them with data-driven modal decomposition (POD,
      SPOD and BMD) and pressure estimated directly from PIV. The goal is
      physical insight that helps engineers design safer, quieter and more
      efficient aerospace, marine and energy systems.
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
      layout:
        padding: py-6 py-xxl-7
      config:
        name: overview
        include_heading_postscript: true
    use_common_wrapper: true

  # --- Applications: where the research matters (one short paragraph each) ---
  - _bookshop_name: design-system/section/cards
    heading: Applications
    items:
      - title: Aerospace Propulsion and Launch
        text: >-
          Supersonic jets that strike launch pads, landing surfaces and nearby
          structures create intense unsteady loads and noise. We map their
          shock cells, feedback loops and the effect of swirl, which bears on
          vertical takeoff and landing, rocket launch and jet noise.
        ctas:
          - text: Free and impinging jets
            url: /research/free-and-impinging-jets/
          - text: Swirling jets
            url: /research/swirling-jets/
      - title: Hypersonic Flight
        text: >-
          Our arc-heated tunnel produces air plasma at speeds near 4 km/s for
          plasma diagnostics and low-Reynolds-number hypersonic aerodynamics,
          the extreme conditions met by high-speed vehicles and thermal
          protection materials.
        ctas:
          - text: Arc-heated tunnel
            url: /facilities/
      - title: Marine Hydrodynamics
        text: >-
          Hydrofoils, underwater vehicles and offshore structures often work
          close to the water surface. We measure how the surface changes their
          wakes, vortex shedding and loads.
        ctas:
          - text: Free-surface flows
            url: /research/free-surface-flows/
      - title: Vibration and Energy Harvesting
        text: >-
          Flexibly mounted plates in a current can lock into self-sustained
          oscillations. Knowing when these start and stop helps engineers
          suppress unwanted vibration or harvest energy from moving water.
        ctas:
          - text: Plunging plates
            url: /research/plunging-plates/
      - title: Cryogenic Fuels and LNG
        text: >-
          Supersonic ejectors have no moving parts and can recover boil-off
          gas from cryogenic tanks, such as those holding liquefied natural
          gas, and send it to an engine or boiler.
        ctas:
          - text: Supersonic ejector
            url: /research/ejector-design/
      - title: Bio-Inspired Propulsion
        text: >-
          Jellyfish and squid swim by shedding vortex rings. Our experiments
          show how a nearby water surface changes a ring's path and strength,
          which matters for swimmers and small vehicles near the surface.
        ctas:
          - text: Vortex rings
            url: /research/vortex-rings/
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-4
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: applications
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: efpl/section/speed-bar
    heading: Our Projects at a Glance
    subheading: Point to or tab to a project to preview it, or select it to learn more.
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
    heading: Compressible Flows
    subheading: Supersonic jets, their interactions with surfaces, and ejectors.
    regime: compressible
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
        bg_subtle: false
      layout:
        padding: py-6 py-xxl-7
      config:
        name: compressible-projects
        include_heading_postscript: true
    use_common_wrapper: true


  - _bookshop_name: efpl/section/project-tiles
    heading: Incompressible Flows
    subheading: Vortices, free surfaces and oscillating bodies in water.
    regime: incompressible
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: incompressible-projects
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: design-system/section/columns-2
    heading: Our Toolkit
    subheading: The same measurement and analysis tools run through every project.
    column_a:
      _bookshop_name: design-system/column/rich-text
      text: |
        ### Measurement

        - Planar and time-resolved particle image velocimetry (PIV)
        - Volumetric particle tracking velocimetry (3D-PTV)
        - High-speed schlieren imaging
        - Hydrogen-bubble visualization
        - Laser-induced fluorescence (LIF)
        - Lifetime-based phosphor thermometry
        - Surface oil-flow visualization
        - Free-surface imaging with LED backlighting
    column_b:
      _bookshop_name: design-system/column/rich-text
      text: |
        ### Analysis

        - Proper orthogonal decomposition (POD) and spectral POD (SPOD)
        - Dynamic mode decomposition (DMD) and bispectral mode decomposition (BMD)
        - Phase-averaged reduced-order models
        - Lagrangian coherent structures (FTLE)
        - Pressure and force estimation from PIV
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-2
      layout:
        padding: py-6 py-xxl-7
      config:
        name: toolkit
        include_heading_postscript: true
    is_nested: true
    use_common_wrapper: true
---
