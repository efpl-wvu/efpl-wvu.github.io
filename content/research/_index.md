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
