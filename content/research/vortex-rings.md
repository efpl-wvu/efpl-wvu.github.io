---
title: "Vortex Rings"
type: guide
description: "Vortex rings generated parallel to a free surface and at an incline, measured with time-resolved PIV, LIF and FTLE in a quiescent water tank."

# The banner image, title and one-line summary come from data/projects.yml.
# Keep background_image the same as the image there.
topper:
  _bookshop_name: efpl/topper/project
  slug: vortex-rings
  background_image: /uploads/projects/vortex-rings.jpg
  settings:
    styles:
      color_palette: option-2

content_blocks:
  - _bookshop_name: efpl/section/project-story
    slug: vortex-rings
    aria_label: Project details
    key_result: "For Re ≥ 2000, the depth sets what a vortex ring does near a free surface: it stays symmetric when it starts at least 3.5 orifice diameters down, rebounds between 1 and 3 diameters, and jets along the surface when it forms right at the surface."
    story: |
      Vortex rings carry momentum efficiently and appear everywhere from jellyfish
      and squid propulsion to volcanic eruptions and the human heart. Near a free
      surface, both their formation and their path change. We generate rings with a
      servo-driven piston and cylinder in our quiescent water tank, with the orifice
      parallel to the surface or tilted up to 30°, and measure them with
      time-resolved PIV, laser-induced fluorescence (LIF) and finite-time Lyapunov
      exponent (FTLE) fields.

      Over Reynolds numbers from 500 to 5000 and depths from 0 to 6.5 orifice
      diameters, three behaviors appear. Deep below the surface, both cores travel
      almost horizontally, the vorticity stays symmetric about the ring axis and the
      circulation decays slowly. Between one and three diameters below the surface,
      the upper core is squeezed and stretched against the surface while the lower
      core rises toward it and then rebounds; low pressure between the lower core and
      the surface draws the core upward, and higher pressure ahead of it after the
      interaction pushes it back. Higher Reynolds numbers bring this interaction
      earlier, and the circulation drops once it happens. When the ring forms right
      at the surface, the upper core loses coherence during formation and only the
      lower core survives. Below Re ≈ 1000, a stopping vortex from the piston's
      deceleration dominates at every depth.

      Tilting the orifice brings the free-surface interaction closer to the orifice,
      while a deeper start delays it. At 20°, the ring meets the surface obliquely
      and its upper core loses coherence.

    methods:
      - Time-resolved PIV
      - LIF
      - FTLE
      - PIV-based pressure
      - Vortex-core tracking
      - Circulation analysis
    facilities: "[Quiescent water tank](/facilities/)"
    team:
      - "Asif Shorforaj Chowdhury, Ph.D. student"
      - "Hadi Samsam-Khayani, PI"
    figures:
      - image: /uploads/projects/vortex-rings-regime-map.jpg
        alt_text: "Regime map of Reynolds number (500 to 5000) against depth H* (0 to 6.5): stopping-vortex effect at low Reynolds numbers, symmetric rings at H* of 3.5 and above, rebound between 1 and 3, and jetting at H* = 0"
        caption: "Regime map: what the ring does at each Reynolds number and depth (H* = depth of the orifice's upper edge in orifice diameters)."
      - image: /uploads/projects/vortex-rings-lif-ftle.jpg
        alt_text: "LIF images and FTLE fields of a vortex ring deep below the surface (H* = 6.5), with two symmetric cores, and near the surface (H* = 1), where the upper core is deformed by the surface"
        caption: "LIF and FTLE: deep below the surface the ridges outline two symmetric cores; near the surface the upper core is deformed while the lower core rises and rebounds."
      - image: /uploads/projects/vortex-rings-core-trajectories.jpg
        alt_text: "Vertical position of the upper and lower vortex cores against downstream distance for Re = 2000, 3000 and 5000 at H* = 6.5, 1 and 0; at H* = 1 the lower core rises toward the free surface and then falls back"
        caption: "Core trajectories from time-resolved PIV at three depths and three Reynolds numbers."
      - image: /uploads/projects/vortex-rings-circulation.jpg
        alt_text: "Circulation of the ring against downstream distance for Re = 2000, 3000 and 5000 at H* = 6.5, 1 and 0; it stays nearly constant deep below the surface, drops after the surface interaction at H* = 1, and peaks then decays quickly at H* = 0"
        caption: "Circulation: it decays slowly deep below the surface, drops after the interaction near it, and rises sharply then decays at once at the surface."
      - image: /uploads/projects/vortex-rings-ftle-inclined.jpg
        alt_text: "Three FTLE fields of a vortex ring launched from an orifice tilted 20 degrees, showing the ring before, during and after it meets the surface obliquely"
        caption: "FTLE fields for an orifice tilted 20° (H* = 2.5, Re = 2500): the ring meets the surface obliquely and the upper core loses coherence."
      - image: /uploads/projects/vortex-rings-setup.jpg
        alt_text: "Sketch of the setup: a servo motor and crank disc drive a piston in a cylinder connected by PVC tubes to an orifice in the water tank, with a PIV laser sheet and high-speed camera; side sketches show the orifice parallel to and inclined below the free surface"
        caption: "Setup: a servo-driven piston and cylinder launch rings through a 20 mm orifice, parallel to the surface or tilted 10°–30°."
      - image: /uploads/publications/jov-2026-vortex-ring.jpg
        alt_text: "Graphical abstract: vortex rings launched parallel to a water surface and measured with 2D PIV show three behaviors depending on how close they form to the surface: nearly symmetric propagation, rebound and jetting"
        caption: "How the distance to the surface sets the ring's behavior. From Chowdhury and Samsam-Khayani, *Journal of Visualization* (2026)."
    # Short silent clips in assets/uploads/videos/, with a still image (poster) for each.
    videos:
      - title: "LIF: vortex ring near the surface, Re = 5000"
        description: "Laser-induced fluorescence of a vortex ring just below the water surface, rolling up and breaking into smaller structures as it interacts with the surface."
        mp4: /uploads/videos/vortex-ring-surface-re5000.mp4
        poster: /uploads/videos/posters/vortex-ring-surface-re5000.jpg
      - title: "LIF: vortex ring near the surface, Re = 2500"
        description: "Laser-induced fluorescence of a slower vortex ring travelling right to left just below the water surface. Shown sped up."
        mp4: /uploads/videos/vortex-ring-surface-re2500.mp4
        poster: /uploads/videos/posters/vortex-ring-surface-re2500.jpg
      - title: "PIV: deep below the surface (H* = 6.5)"
        description: "Time-resolved PIV vorticity and velocity vectors at Re = 5000: the two cores (red and blue) travel together, symmetric about the ring axis."
        mp4: /uploads/videos/vortex-ring-piv-deep.mp4
        poster: /uploads/videos/posters/vortex-ring-piv-deep.jpg
      - title: "PIV: near the surface (H* = 1)"
        description: "Time-resolved PIV at Re = 5000: the upper core breaks up against the free surface while the lower core stays coherent."
        mp4: /uploads/videos/vortex-ring-piv-near-surface.mp4
        poster: /uploads/videos/posters/vortex-ring-piv-near-surface.jpg
      - title: "PIV: at the surface (H* = 0)"
        description: "Time-resolved PIV at Re = 5000 with the orifice at the surface: only the lower core stays coherent. Shown at twice normal speed."
        mp4: /uploads/videos/vortex-ring-piv-at-surface.mp4
        poster: /uploads/videos/posters/vortex-ring-piv-at-surface.jpg
    references:
      - citation: "**Asif Shorforaj Chowdhury** and **Hadi Samsam-Khayani**. \"Experimental investigation of vortex-ring interaction with a free surface.\" *Journal of Visualization* (2026)."
        url: https://doi.org/10.1007/s12650-026-01162-0
      - citation: "**Asif Shorforaj Chowdhury** and **Hadi Samsam-Khayani**. \"Vortex ring evolution and free-surface response under varying interaction condition.\" APS Division of Fluid Dynamics Meeting, Orlando, FL, November 2026."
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
