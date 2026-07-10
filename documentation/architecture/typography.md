# Typography System

## Overview

The typography system establishes a consistent visual hierarchy across the DevCraft platform. It ensures readability, accessibility, and a professional appearance across marketing pages, service pages, client dashboards, project management interfaces, and mobile-responsive layouts.

---

# Font Family

## Primary Font

```css
font-family: "Inter", sans-serif;
```

### Usage

* Headings
* Body Text
* Forms
* Buttons
* Navigation
* Dashboard UI
* Data Tables

---

# Font Weights

| Weight     | Value | Usage              |
| ---------- | ----- | ------------------ |
| Regular    | 400   | Body Text          |
| Medium     | 500   | Labels, Navigation |
| Semibold   | 600   | Buttons, Cards     |
| Bold       | 700   | Headings           |
| Extra Bold | 800   | Hero Titles        |

---

# Type Scale

## Display Typography

### Display XL

```css
font-size: 72px;
line-height: 80px;
font-weight: 800;
```

**Usage**

* Homepage Hero
* Landing Page Headlines

---

### Display LG

```css
font-size: 60px;
line-height: 68px;
font-weight: 800;
```

**Usage**

* Service Landing Sections
* Marketing Campaign Pages

---

# Heading Styles

## H1

```css
font-size: 48px;
line-height: 56px;
font-weight: 700;
```

**Usage**

* Page Titles
* Service Page Headers

---

## H2

```css
font-size: 36px;
line-height: 44px;
font-weight: 700;
```

**Usage**

* Section Titles

---

## H3

```css
font-size: 30px;
line-height: 38px;
font-weight: 600;
```

**Usage**

* Feature Sections
* Dashboard Sections

---

## H4

```css
font-size: 24px;
line-height: 32px;
font-weight: 600;
```

**Usage**

* Cards
* Dashboard Widgets
* Pricing Cards

---

## H5

```css
font-size: 20px;
line-height: 28px;
font-weight: 600;
```

**Usage**

* Modal Titles
* Project Cards

---

## H6

```css
font-size: 18px;
line-height: 26px;
font-weight: 600;
```

**Usage**

* Small Section Headers
* Form Sections

---

# Body Typography

## Body Large

```css
font-size: 18px;
line-height: 28px;
font-weight: 400;
```

**Usage**

* Marketing Content
* Blog Articles
* Case Studies

---

## Body Base

```css
font-size: 16px;
line-height: 24px;
font-weight: 400;
```

**Usage**

* Default Body Text
* Dashboard Content
* Service Descriptions

---

## Body Small

```css
font-size: 14px;
line-height: 22px;
font-weight: 400;
```

**Usage**

* Meta Information
* Supporting Text
* Secondary Content

---

## Body Extra Small

```css
font-size: 12px;
line-height: 18px;
font-weight: 400;
```

**Usage**

* Captions
* Timestamps
* Status Labels

---

# Button Typography

## Large Button

```css
font-size: 16px;
font-weight: 600;
line-height: 24px;
```

### Usage

* Primary CTA Buttons

---

## Medium Button

```css
font-size: 14px;
font-weight: 600;
line-height: 20px;
```

### Usage

* Standard Buttons

---

## Small Button

```css
font-size: 12px;
font-weight: 600;
line-height: 18px;
```

### Usage

* Compact Actions
* Table Actions

---

# Form Typography

## Labels

```css
font-size: 14px;
font-weight: 500;
line-height: 20px;
```

### Usage

* Input Labels
* Select Labels

---

## Inputs

```css
font-size: 16px;
font-weight: 400;
line-height: 24px;
```

### Usage

* Text Inputs
* Text Areas
* Search Fields

---

# Navigation Typography

## Navbar Links

```css
font-size: 15px;
font-weight: 500;
line-height: 22px;
```

### Usage

* Header Navigation

---

## Sidebar Links

```css
font-size: 14px;
font-weight: 500;
line-height: 20px;
```

### Usage

* Dashboard Sidebar
* Admin Navigation

---

# Dashboard Typography

## Metric Value

```css
font-size: 32px;
font-weight: 700;
line-height: 40px;
```

### Usage

* Revenue
* Leads
* Project Statistics

---

## Metric Label

```css
font-size: 14px;
font-weight: 500;
line-height: 20px;
```

### Usage

* Analytics Labels

---

# Table Typography

## Table Header

```css
font-size: 14px;
font-weight: 600;
line-height: 20px;
```

### Usage

* Data Tables
* Project Lists

---

## Table Cell

```css
font-size: 14px;
font-weight: 400;
line-height: 20px;
```

### Usage

* Table Content

---

# Mobile Typography

## Mobile H1

```css
font-size: 36px;
line-height: 44px;
font-weight: 700;
```

---

## Mobile H2

```css
font-size: 30px;
line-height: 38px;
font-weight: 700;
```

---

## Mobile H3

```css
font-size: 24px;
line-height: 32px;
font-weight: 600;
```

---

## Mobile Body

```css
font-size: 15px;
line-height: 24px;
font-weight: 400;
```

---

# Accessibility Guidelines

* Minimum body font size: 16px
* Minimum contrast ratio: 4.5:1
* Recommended contrast ratio: 7:1
* Maintain logical heading hierarchy (H1 → H6)
* Avoid all-uppercase paragraphs
* Ensure keyboard navigation compatibility
* Use sufficient spacing between text elements
* Maintain readable line lengths (60–80 characters)

---

# Tailwind Configuration

```javascript
theme: {
  extend: {
    fontFamily: {
      sans: ["Inter", "sans-serif"],
    },

    fontSize: {
      xs: ["12px", "18px"],
      sm: ["14px", "22px"],
      base: ["16px", "24px"],
      lg: ["18px", "28px"],
      xl: ["20px", "28px"],
      "2xl": ["24px", "32px"],
      "3xl": ["30px", "38px"],
      "4xl": ["36px", "44px"],
      "5xl": ["48px", "56px"],
      "6xl": ["60px", "68px"],
      "7xl": ["72px", "80px"],
    },
  },
}
```

---

# Typography Principles

1. Clear visual hierarchy.
2. Consistent spacing and rhythm.
3. Mobile-first responsive scaling.
4. Accessibility compliance.
5. Professional SaaS and agency aesthetic.
6. Readability over decoration.
7. Consistent typography across marketing and dashboard experiences.

---

# Design Philosophy

DevCraft typography is designed to communicate professionalism, trust, and technical expertise. The system prioritizes readability, consistency, and scalability across web applications, mobile interfaces, AI dashboards, and enterprise software solutions.
