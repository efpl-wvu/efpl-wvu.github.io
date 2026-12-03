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
    name: "[Your name], Ph.D."
    image: /uploads/headshot-placeholder.jpg
    info:
      - "[Your title], Mechanical, Materials and Aerospace Engineering"
      - West Virginia University
    copy: >-
      [Two or three sentences: research interests, degrees and previous
      positions, and what drives your work in experimental fluid mechanics.]
    ctas:
      - text: Google Scholar
        url: "[link]"
      - text: ORCID
        url: "[link]"
      - text: Curriculum Vitae (PDF)
        url: "[link]"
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
      - name: "[Student name]"
        role: "Ph.D. Student"
        research: "Vortex ring–free surface interaction"
        image:
        email:
        url:
      - name: "[Student name]"
        role: "Ph.D. Student"
        research: "Swirling supersonic jets"
        image:
        email:
        url:
      - name: "[Student name]"
        role: "Ph.D. Student"
        research: "Supersonic jet–plate interaction"
        image:
        email:
        url:
      - name: "[Student name]"
        role: "Ph.D. Student"
        research: "[Project]"
        image:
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
        name: phd-students
        include_heading_postscript: true
    use_common_wrapper: true

  - _bookshop_name: efpl/section/people-cards
    heading: M.S. Students
    people:
      - name: "[Student name]"
        role: "M.S. Student"
        research: "[Project]"
        image:
        email:
        url:
      - name: "[Student name]"
        role: "M.S. Student"
        research: "[Project]"
        image:
        email:
        url:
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
      - name: "[Student name]"
        role: "Undergraduate Researcher, [Major]"
        research: "[Project]"
        image:
        email:
        url:
      - name: "[Student name]"
        role: "Undergraduate Researcher, [Major]"
        research: "[Project]"
        image:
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

  - _bookshop_name: efpl/section/people-cards
    heading: Former Undergraduate Researchers
    people:
      - name: "[Name]"
        role: "[Years in lab]"
        research: "[Project]. Now at [company or graduate program]"
        image:
        email:
        url:
      - name: "[Name]"
        role: "[Years in lab]"
        research: "[Project]. Now at [company or graduate program]"
        image:
        email:
        url:
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
        bg_subtle: false
      layout:
        padding: py-6 py-xxl-7
      config:
        name: former-undergraduates
        include_heading_postscript: true
    use_common_wrapper: true
---
