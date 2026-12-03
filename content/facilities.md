---
title: Facilities
type: guide
description: >-
  Experimental facilities and diagnostics at the Experimental Flow Physics Lab.

topper:
  _bookshop_name: design-system/topper/default
  heading: Facilities
  subheading: >-
    Our facilities cover water flows through supersonic jets, with optical
    diagnostics shared across all of them.

content_blocks:

  # Replace each [bracketed] item with real specifications before launch.
  - _bookshop_name: design-system/section/cards
    heading:
    aria_label: Lab facilities
    items:
      - title: Supersonic Jet Facility
        image: /uploads/facility-supersonic-jet.jpg
        alt_text: "[Describe photo]"
        text: >-
          Convergent and convergent–divergent nozzles run over a range of
          nozzle pressure ratios, with interchangeable impingement plates and
          flat plates that can be placed near the nozzle exit.
          [Add: maximum pressure ratio, nozzle exit diameter, air supply.]
      - title: Water Tank and Plunging System
        image: /uploads/facility-water-tank.jpg
        alt_text: "[Describe photo]"
        text: >-
          A 50 cm × 50 cm × 1.5 m water tank with two plunging actuators.
          Amplitude, frequency and static angle of attack are all programmable.
          Used for oscillating-foil and vortex-ring experiments.
      - title: Wind and Water Tunnels
        image: /uploads/facility-tunnels.jpg
        alt_text: "[Describe photo]"
        text: >-
          A wind tunnel and a water tunnel for experiments with crossflow.
          [Add: test-section sizes and speed ranges, and whether each tunnel is
          in the lab or shared.]
      - title: Optical Diagnostics
        image: /uploads/facility-diagnostics.jpg
        alt_text: "[Describe photo]"
        text: >-
          Double-pulsed PIV, time-resolved PIV with a 5 W continuous laser,
          stereo PIV, high-speed cameras, schlieren optics, LIF and
          phosphor thermometry. [Add: camera and laser models.]
      - title: Model and Surface Fabrication
        image: /uploads/facility-fabrication.jpg
        alt_text: "[Describe photo]"
        text: >-
          MSLA 3D printing, clear PDMS casting for flexible models, and spray
          coating for superhydrophobic surfaces, so we can design, build and
          test new geometries in house.
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
      layout:
        padding: py-6 py-xxl-7
      config:
        name: facilities
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: design-system/section/cta-banner
    heading: Interested in a collaboration or test campaign?
    subheading: >-
      We are happy to discuss joint experiments with academic, government and
      industry partners.
    buttons:
      - text: Contact Us
        url: /contact/
        icon: arrow-right
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-4
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: collaborate
    use_common_wrapper: true
---
