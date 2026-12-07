---
title: Facilities
type: guide
description: >-
  Water, wind-tunnel, supersonic-jet and arc-heated facilities and the optical
  diagnostics of the Experimental Flow Physics Lab at West Virginia University.

topper:
  _bookshop_name: design-system/topper/default
  heading: Facilities
  subheading: >-
    From a quiescent water tank to an arc-heated hypersonic tunnel, with
    optical diagnostics shared across all of them.

content_blocks:

  - _bookshop_name: efpl/section/statement
    aria_label: About our facilities
    kicker: Our Lab
    text: >-
      A **200 m² lab** for experiments in fluid mechanics, fluid–structure
      interaction and flow diagnostics, in **air and water**, from low speeds
      to **supersonic and plasma flows**.
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
      layout:
        padding: py-6 py-xxl-7
      config:
        name: facilities-intro
    use_common_wrapper: true

  # Each card: title, image (in assets/uploads/facilities/), alt_text
  # (what the photo shows), and one paragraph of text.

  - _bookshop_name: design-system/section/cards
    heading: Water Facilities
    items:
      - title: Quiescent Water Tank
        image: /uploads/facilities/quiescent-tank.jpg
        alt_text: "Glass water tank lit by a green laser sheet in the darkened lab"
        text: >-
          A 1.2 m × 0.5 m × 0.5 m glass tank with 12 mm walls for
          free-surface, vortex-ring and particle-tracking experiments. Two
          Iris Dynamics ORCA-6 smart linear motors drive the foils in
          position or force control, with programmable amplitude, frequency
          and static angle of attack. Each motor has a 178 mm stroke,
          ±15 µm repeatability, built-in force and position sensing and an
          IP68 waterproof rating.
      - title: Vortex Ring Experiments
        image: /uploads/facilities/vortex-ring.jpg
        alt_text: "Dye-visualized vortex ring glowing green in laser light"
        text: >-
          Vortex rings are generated in the quiescent tank, visualized with
          fluorescent dye lit by a green laser and measured with PIV,
          including rings that interact with the free surface.
      - title: Free-Surface Water Tunnel (Under Construction)
        image: /uploads/facilities/water-tunnel.jpg
        alt_text: "CAD rendering of the recirculating free-surface water tunnel"
        text: >-
          An open-top recirculating water tunnel with a settling chamber,
          honeycomb, screens and a contraction. The test section is designed
          for up to 0.45 m × 0.45 m and 1 m long, with flow speeds above
          1 m/s, in a footprint of about 2.7 m × 6.7 m.
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-4
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: water-facilities
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: design-system/section/cards
    heading: Air and High-Speed Facilities
    items:
      - title: Supersonic Jet Facility
        image: /uploads/facilities/supersonic-jet.jpg
        alt_text: "Schematic of the compressed-air tank, manifold and jet test stations"
        text: >-
          A compressor and a 120-gallon receiver tank rated to 200 psi feed a
          manifold with six outlets, giving nozzle pressure ratios from about
          2 to 12. Converging and converging–diverging nozzles (design Mach
          number about 2.2) mount on a plenum with one axial and four
          tangential inlets that open or close to set the swirl, and plates
          can be placed near the nozzle exit. Used for free, impinging,
          swirling and sweeping jets.
      - title: Arc-Heated Hypersonic Tunnel
        image: /uploads/facilities/arc-tunnel.jpg
        alt_text: "Arc-heated hypersonic tunnel: the cream-colored test chamber with its viewing window (left) and the pink air-plasma jet seen through the window during a run (right)"
        text: >-
          A 78 kW electric-arc-heated, continuous-running tunnel that produces
          air plasma with total enthalpy up to about 37,200 kJ/kg and speeds
          up to about 3,960 m/s. Used for plasma diagnostics and
          low-Reynolds-number hypersonic aerodynamics: drag, base pressure,
          wakes and boundary layers.
      - title: Environmental Wind Tunnel
        image: /uploads/facilities/environmental-tunnel.jpg
        alt_text: "Environmental wind tunnel: looking downstream inside the fetch past its observation windows (left) and the array of six drive fans at the end of the tunnel (right)"
        text: >-
          A boundary-layer wind tunnel for flows over terrain and structures.
          Its 10 m (32 ft) fetch, 1.2 m wide and 0.9 m tall with an adjustable
          ceiling, uses spires
          and removable floor roughness to grow a simulated atmospheric
          boundary layer about 0.6 m thick ahead of an open-jet test section.
          Windows along the fetch allow PIV and imaging. Six 15 hp vane-axial
          fans with variable-frequency drives are designed for speeds above
          30 m/s (S. N. Rotruck, M.S. thesis, WVU, 2016).
      - title: Subsonic Wind Tunnel
        image: /uploads/facilities/subsonic-tunnel.jpg
        alt_text: "Blue subsonic wind tunnel with its windowed test section, in front of the CTHA anechoic chamber"
        text: >-
          A low-turbulence tunnel with a 0.22 m × 0.22 m test section and
          speeds from 0 to 8 m/s. Instruments include a
          three-component strain-gauge balance, smoke visualization,
          manometers, hot-wire anemometry and force sensors.
      - title: Anechoic Chamber
        image: /uploads/facilities/anechoic-chamber.jpg
        alt_text: "Entrance to WVU's CTHA anechoic chamber with its wedge-lined walls"
        text: >-
          WVU's CTHA anechoic chamber is lined with sound-absorbing wedges
          that suppress reflections and background noise, for aeroacoustic
          and unsteady-flow measurements with microphones, pressure sensors
          and cameras.
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
        bg_subtle: false
      layout:
        padding: py-6 py-xxl-7
      config:
        name: air-facilities
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: design-system/section/cards
    heading: Optical Diagnostics
    items:
      - title: PIV and Laser-Induced Fluorescence
        image: /uploads/facilities/piv-laser.jpg
        alt_text: "Microvec double-pulsed Nd:YAG laser head on a lab bench"
        text: >-
          A Microvec double-pulsed PIV system: a dual-pulse Nd:YAG laser
          (120 mJ per pulse at 532 nm, 20 Hz), light-sheet optics, a 4 MP
          camera (2336 × 1752) and a timing unit with sub-nanosecond
          resolution for phase-locked runs. A 5 W continuous 532 nm laser
          with the high-speed camera gives time-resolved PIV and
          laser-induced fluorescence.
      - title: High-Speed Imaging
        image: /uploads/facilities/high-speed-camera.jpg
        alt_text: "Phantom VEO high-speed camera on an optical breadboard"
        text: >-
          A Phantom VEO 1010L monochrome camera with 18 GB of memory records
          full 1280 × 960 frames at 8,420 fps, and much faster at reduced
          resolution, with 18 µm pixels and a global shutter. Lenses: 12, 55,
          85 and 100 mm primes and a 150–600 mm zoom.
      - title: Schlieren Imaging
        image: /uploads/facilities/schlieren.jpg
        alt_text: "LED light source of the schlieren system shining toward a parabolic mirror, with the high-speed camera beside it"
        text: >-
          A Z-type schlieren system with two 8 in parabolic mirrors (2 m focal
          length), high-power LED light sources and a knife edge. With the
          Phantom camera it records time-resolved images of shock cells,
          shear layers and density gradients at tens of thousands of frames
          per second.
      - title: Laser Doppler Velocimetry
        text: >-
          A three-component LDV system with a 5 W Coherent Innova 70C
          argon-ion laser, frequency shifting and burst-correlation processing,
          for point velocities, turbulence statistics and near-wall profiles.
          A computer-controlled traverse (1, 2 or 3 axes, up to 1 m × 1 m ×
          1 m, 6.25 µm resolution, ±10 µm repeatability) maps LDV and PIV
          probes automatically.
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-4
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: diagnostics
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: design-system/section/cards
    heading: Fabrication and Computing
    items:
      - title: 3D Printing and Model Fabrication
        text: >-
          A Formlabs Form 4 Complete Package: a masked-stereolithography resin
          printer (20.0 × 12.5 × 21.0 cm build volume, 50 µm pixels, 25–200 µm
          layers) with Form Wash and Form Cure for post-processing. We also
          cast clear PDMS for flexible models and spray-coat superhydrophobic
          surfaces. Larger parts are made at WVU's Lane Innovation Hub (laser
          cutting, CNC routing, welding, metal 3D printing and PCB
          fabrication).
      - title: Computing
        text: >-
          A dedicated PIV processing workstation with an NVIDIA GPU, 32 GB of
          RAM and 5 TB of storage, plus two Intel desktop workstations, for
          data reduction, phase averaging and reduced-order modeling. Larger
          jobs run on WVU Research Computing's Thorny Flat CPU cluster and
          Dolly Sods GPU cluster.
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
        bg_subtle: false
      layout:
        padding: py-6 py-xxl-7
      config:
        name: support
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
