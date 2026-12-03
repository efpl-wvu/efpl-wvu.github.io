---
title: Teaching
type: guide
description: Courses taught by the director of the Experimental Flow Physics Lab.

topper:
  _bookshop_name: design-system/topper/default
  heading: Teaching
  subheading: Courses I have taught and will teach at West Virginia University.

content_blocks:
  - _bookshop_name: efpl/section/course-cards
    aria_label: Courses
    courses:
      - code: MAE 320
        title: Thermodynamics
        level: Undergraduate
        terms: Fall 2026
        status: taught
        description: "[One or two sentences describing the course.]"
      - code: MAE 593
        title: Fluid–Structure Interaction
        level: Graduate
        terms: Spring 2027
        status: upcoming
        description: "[One or two sentences describing the course.]"
      - code: "[Course number]"
        title: "[Course title, e.g. Gas Dynamics or Rocket Propulsion]"
        level: "[Undergraduate or Graduate]"
        terms: "[Semesters]"
        status: taught
        description: "[Topics such as the method of characteristics and liquid-propellant rocket engines.]"
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
        bg_subtle: true
      layout:
        padding: py-6 py-xxl-7
      config:
        name: courses
    use_common_wrapper: true

  - _bookshop_name: design-system/section/rich-text
    use_common_wrapper: true
    text: |
      Course materials, assignments and grades are available to enrolled
      students through [eCampus](https://ecampus.wvu.edu).
    settings:
      styles:
        audience: general
        tone: default
        color_palette: option-1
      layout:
        padding: py-5
        max_cols: 16
      config:
        name: course-materials
---
