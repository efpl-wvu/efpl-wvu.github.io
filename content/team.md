---
title: Team
type: guide
aliases: [/people/]
description: Members of the Experimental Flow Physics Lab.

topper:
  _bookshop_name: design-system/topper/default
  heading: Team
  subheading: The people behind the experiments.

content_blocks:

  # --- Principal investigator ---
  - _bookshop_name: design-system/section/profile-generic
    label: Lab Director
    heading: Principal Investigator
    name: "Hadi Samsamkhayani, Ph.D."
    image: /uploads/people/hadi-samsamkhayani.jpg
    info:
      - "Assistant Professor, Mechanical, Materials and Aerospace Engineering"
      - West Virginia University
    copy: >-
      Dr. Samsamkhayani directs the Experimental Flow Physics Lab. His research
      in experimental fluid mechanics and fluid–structure interaction spans
      subsonic, supersonic and hypersonic flows, with a focus on unsteady
      flows, vortex dynamics and free-surface interactions, measured with
      particle image velocimetry (PIV), schlieren imaging and three-dimensional
      particle tracking velocimetry (3D-PTV). Before joining WVU, he was a
      College Assistant Professor at New Mexico State University.


      He holds a Ph.D. in Engineering and Applied Science from the University
      of Massachusetts (2025), a Ph.D. in Mechanical Engineering from
      Pusan National University (2022), an M.S. in Mechanical Engineering from
      Isfahan University of Technology (2017) and a B.Sc. in Mechanical
      Engineering from Urmia University (2014).
    ctas:
      - text: Google Scholar
        url: https://scholar.google.com/citations?user=Zie_0LoAAAAJ
      - text: ResearchGate
        url: https://www.researchgate.net/profile/Hadi-Samsam-Khayani
      - text: LinkedIn
        url: https://www.linkedin.com/in/hadi-samsamkhayani-829940120/
      - text: WVU faculty profile
        url: https://directory.statler.wvu.edu/faculty-staff-directory/hadi-samsamkhayani
      # To add a CV: upload the PDF to assets/uploads/ and add
      # - text: Curriculum Vitae (PDF)
      #   url: /uploads/cv.pdf
    settings:
      styles:
        audience: general
        tone: default
        card_c: option-1
      layout:
        padding: py-6 py-xxl-7
        is_cutout: false
      config:
        name: principal-investigator
    use_common_wrapper: true

  # Copy a person block (from "- name:" to "url:") to add someone.
  # Ask each person before posting their name and photo.

  - _bookshop_name: efpl/section/people-cards
    heading: Ph.D. Students
    people:
      - name: "Asif Shorforaj Chowdhury"
        role: "Ph.D. Student, Mechanical Engineering"
        research: >-
          Studies how vortex rings interact with a free surface, using particle
          image velocimetry (PIV) and laser-induced fluorescence (LIF), and the
          hydrodynamics of oscillating hydrofoils at different distances from
          the free surface. B.Sc. in Mechanical Engineering, Bangladesh
          University of Engineering and Technology (BUET).
        image: /uploads/people/asif.jpg
        email:
        url: https://www.linkedin.com/in/asif-shorforaj-chowdhury/
        link_text: LinkedIn
      - name: "Grayson S. Hayes"
        role: "Ph.D. Student, Aerospace Engineering"
        research: >-
          Investigates how swirl in supersonic jets changes coherent structures
          and screech tone formation, using modal decomposition methods. Joined
          the lab in Fall 2026. B.S. in Aerospace Engineering, Embry-Riddle
          Aeronautical University; previously an aerodynamics intern at the
          German Aerospace Center (DLR), the University of Tennessee Space
          Institute and a defense startup.
        image: /uploads/people/grayson.jpg
        email:
        url: https://www.linkedin.com/in/graysonhayes/
        link_text: LinkedIn
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-4
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: phd-students
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: efpl/section/people-cards
    heading: M.S. Students
    people:
      - name: "Garrett Hobson"
        role: "M.S. Student, Aerospace Engineering"
        research: >-
          Studies supersonic jets interacting with rigid surfaces (flat, angled,
          convex and concave plates), examining boundary-layer separation and
          its effect on screech with several experimental methods. Undergraduate
          degree in Applied Physics, West Virginia Wesleyan College (2022).
          From Martinsburg, West Virginia.
        image:
        email:
        url: https://www.linkedin.com/in/garrett-hobson-374b08255/
        link_text: LinkedIn
      - name: "Thomas Aitken"
        role: "M.S. Student, Aerospace Engineering"
        research: >-
          Develops a tandem pitch-and-heave foil system to study how
          leading-edge vortices can be captured more effectively to generate a
          thrust wake. Area of emphasis: aerodynamics and fluid mechanics.
          Undergraduate degree in Aerospace Engineering, West Virginia
          University.
        image: /uploads/people/thomas-aitken.jpg
        email:
        url: https://www.linkedin.com/in/thomas-aitken-b54847276/
        link_text: LinkedIn
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
        bg_subtle: false
      layout:
        padding: py-6 py-xxl-7
      config:
        name: ms-students
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: efpl/section/people-cards
    heading: Undergraduate Researchers
    people:
      - name: "Frazer Glen"
        role: "Undergraduate Researcher, Aerospace Engineering"
        research: >-
          Investigates how swirl affects the dominant screech tones of
          supersonic jets, and contributes to a study of supersonic jets
          impinging on a surface.
        image: /uploads/people/frazer-glen.jpg
        email:
        url: https://www.linkedin.com/in/frazer-glen-a3b873248/
        link_text: LinkedIn
      - name: "Colin Bailey"
        role: "Undergraduate Researcher, Mechanical and Aerospace Engineering"
        research: >-
          Develops a dual-hydrofoil pitching and plunging setup and a flexible
          hydrofoil for measuring vortex ring interactions at different
          orientations. Area of emphasis: dynamics and controls.
        image: /uploads/people/colin-bailey.jpg
        email:
        url: https://www.linkedin.com/in/colin-bailey-394888394/
        link_text: LinkedIn
      - name: "Alexander S. Collins"
        role: "Undergraduate Researcher, Mechanical Engineering"
        research: >-
          Collects and organizes data on a pitching and plunging hydrofoil to
          characterize its hydrodynamic behavior. Minor in computer science.
        image: /uploads/people/alexander-collins.jpg
        email:
        url:
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-4
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: undergraduates
        include_heading_postscript: true
    use_common_wrapper: true

  # --- Former undergraduate researchers ---
  # Hidden until names arrive. To show it, remove the "# " at the start of
  # each line below (keep the two spaces before "- _bookshop_name").
  # - _bookshop_name: efpl/section/people-cards
  #   heading: Former Undergraduate Researchers
  #   people:
  #     - name: "[Name]"
  #       role: "[Years in lab]"
  #       research: "[Project]. Now at [company or graduate program]"
  #       image:
  #       email:
  #       url:
  #   settings:
  #     styles:
  #       audience: general
  #       tone: default
  #       color_palette: option-1
  #       bg_subtle: false
  #     layout:
  #       padding: py-6 py-xxl-7
  #     config:
  #       name: former-undergraduates
  #       include_heading_postscript: true
  #   use_common_wrapper: true
---
