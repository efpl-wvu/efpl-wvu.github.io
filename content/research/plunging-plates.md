---
title: "Plunging Plates"
type: guide
description: "Flow-induced pitching and plunging of flexibly mounted plates near a free surface, studied with volumetric particle tracking and hydrogen-bubble visualization."

# The banner image, title and one-line summary come from data/projects.yml.
# Keep background_image the same as the image there.
topper:
  _bookshop_name: efpl/topper/project
  slug: plunging-plates
  background_image: /uploads/projects/plunging-plates.jpg
  settings:
    styles:
      color_palette: option-2

content_blocks:
  - _bookshop_name: efpl/section/project-story
    slug: plunging-plates
    aria_label: Project details
    key_result: "Bringing a flexibly mounted plate closer to the free surface lowers its limit-cycle oscillation amplitude and shifts its instabilities to higher flow speeds."
    story: |
      A plate mounted on springs in a steady current can lose stability and start to
      oscillate on its own. We study these flow-induced vibrations for a rigid plate
      that is free to pitch, to plunge or both, and how they change as the plate
      approaches the water surface.

      Over reduced velocities of 0.29 to 8.73 (Reynolds numbers of about 500 to
      15,000), the plate first diverges to a static angle, then settles into
      periodic limit-cycle oscillations, which are suppressed again at higher flow
      speeds. Near the free surface, the oscillations are smaller and the
      instabilities move to higher reduced velocities. Time-resolved volumetric
      particle tracking and hydrogen-bubble visualization show the surface breaking
      the symmetry of the wake: vortices stretch, break apart and pair up, and POD
      separates the leading- and trailing-edge vortices from the smaller structures
      that interact with the surface.

      Follow-on work looks at a plate that plunges in one degree of freedom, where
      leading-edge vortices interacting with the surface sustain the oscillation.
      In our quiescent water tank, two programmable linear actuators drive plates
      through prescribed plunging motions to study the wakes and forces of rigid
      and flexible plates.

    methods:
      - Volumetric PTV
      - Hydrogen-bubble visualization
      - POD
    figures:
      - image: /uploads/projects/plunging-plates-3d-vortices.jpg
        alt_text: "Three-dimensional vorticity iso-surfaces in the wake of the plate, colored by vorticity, showing tube-like vortices shed from the plate"
        caption: "Vortex structures in the wake of the flexibly mounted plate, reconstructed from time-resolved volumetric particle tracking."
    # Short silent clips in assets/uploads/videos/, with a still image (poster) for each.
    videos:
      - title: "Deep versus near-surface wake"
        description: "Hydrogen-bubble visualization (left) and 3D vorticity from volumetric particle tracking (right) for the oscillating plate deeply submerged (top) and near the free surface (bottom), shown slowed down."
        mp4: /uploads/videos/plate-surface-comparison.mp4
        poster: /uploads/videos/posters/plate-surface-comparison.jpg
      - title: "Plate near the free surface"
        description: "Hydrogen-bubble visualization of the oscillating plate 2.5 plate thicknesses below the water surface, where the vortices it sheds interact with the surface."
        mp4: /uploads/videos/plate-bubbles-near-surface.mp4
        poster: /uploads/videos/posters/plate-bubbles-near-surface.jpg
      - title: "Deeply submerged plate"
        description: "Hydrogen-bubble visualization of the oscillating plate 26 plate thicknesses below the surface, where the wake develops without surface effects."
        mp4: /uploads/videos/plate-bubbles-deep.mp4
        poster: /uploads/videos/posters/plate-bubbles-deep.jpg
      - title: "3D vortex structures"
        description: "Vorticity iso-surfaces in the wake of the deeply submerged plate, from time-resolved volumetric particle tracking."
        mp4: /uploads/videos/plate-3d-vorticity.mp4
        poster: /uploads/videos/posters/plate-3d-vorticity.jpg
      - title: "Plunging plate near the free surface"
        description: "Laser-sheet visualization of a plate plunging just below the water surface as its leading-edge vortex interacts with the surface."
        mp4: /uploads/videos/plunging-plate-surface.mp4
        poster: /uploads/videos/posters/plunging-plate-surface.jpg
    references:
      - citation: "**Hadi Samsam-Khayani** and Banafsheh Seyed-Aghazadeh. \"Fluid–structure–surface interaction of flexibly mounted pitching and plunging flat plate in proximity to the free surface.\" *Journal of Fluid Mechanics* 984, A62 (2024)."
        url: https://doi.org/10.1017/jfm.2024.172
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
