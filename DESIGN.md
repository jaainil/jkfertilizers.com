---
name: J K Fertilizers
description: Dyed-cloth colour fields, tied dots and round dishes of real granules for a Gujarat fertilizer manufacturer.
colors:
  cloth: "#035A2C"
  cloth-deep: "#023D1E"
  leaf: "#A3C636"
  leaf-deep: "#47700F"
  haldi: "#F4B81C"
  ink: "#0E2A1B"
  background: "hsl(110 24% 96%)"
  surface-card: "#FFFFFF"
  muted: "hsl(108 22% 91%)"
  muted-foreground: "hsl(148 18% 29%)"
  border: "hsl(125 14% 80%)"
  input: "hsl(130 12% 46%)"
  destructive: "hsl(0 68% 42%)"
typography:
  hero-h1:
    fontFamily: "'Baloo Bhai 2 Variable', 'Hind Vadodara', sans-serif"
    fontSize: "clamp(2.75rem, 1.4rem + 3.7vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  page-h1:
    fontFamily: "'Baloo Bhai 2 Variable', 'Hind Vadodara', sans-serif"
    fontSize: "clamp(2.5rem, 1.5rem + 4vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  section-h2:
    fontFamily: "'Baloo Bhai 2 Variable', 'Hind Vadodara', sans-serif"
    fontSize: "clamp(2.125rem, 1.4rem + 3vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Hind Vadodara', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "'Hind Vadodara', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  lg: "0.5rem"
  full: "9999px"
components:
  button-default:
    backgroundColor: "{colors.cloth}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: "10px 28px"
    height: "48px"
  button-default-hover:
    backgroundColor: "{colors.cloth-deep}"
  button-haldi:
    backgroundColor: "{colors.haldi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "10px 28px"
    height: "48px"
  button-haldi-hover:
    backgroundColor: "#FFFFFF"
  button-outline-light:
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: "10px 28px"
    height: "48px"
  button-outline-light-hover:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
  button-outline:
    textColor: "{colors.cloth}"
    rounded: "{rounded.full}"
    padding: "10px 28px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.cloth}"
    textColor: "#FFFFFF"
  button-lg:
    padding: "10px 36px"
    height: "56px"
  input:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "4px 12px"
    height: "48px"
  inquiry-panel:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "36px"
  navbar:
    backgroundColor: "{colors.leaf}"
    textColor: "{colors.ink}"
    padding: "12px 32px"
  footer:
    backgroundColor: "{colors.cloth-deep}"
    textColor: "#FFFFFF"
  cta-band:
    backgroundColor: "{colors.haldi}"
    textColor: "{colors.ink}"
---

# Design System: J K Fertilizers

## Overview

**Creative North Star: "The Bandhani Cloth"**

A granule is a dot, and Gujarat already makes pictures from dots. The site is built like tied-and-dyed cloth: flat, saturated fields of deep green, leaf green and turmeric yellow, edged by rows of hollow tied dots, with the plant's real granules shown in round dishes. On the home page the product range is the pattern itself. Sixteen dishes ring a large one, and picking a dish re-ties the dots around them.

Both greens are taken straight from the logo, so the cloth is dyed in the brand's own colours. The owner rejected an earlier pink field as off-brand. Colour covers whole sections, not small accents. Between the dyed fields sit quiet cool-white and pure-white sections where specifications, tables and long text are read. Those sections use thin rules and wide columns instead of boxes. Heavy, rounded Baloo Bhai 2 headings match the round dots and dishes; Hind Vadodara keeps the detail plain. Both families cover Gujarati and Latin.

The system rejects the cream-and-rounded-card organic brochure. Photographs show the actual plant, lab and product.

**Key Characteristics:**
- Full-width fields of deep green, leaf and haldi, alternating with cool white and white
- Hollow tied dots as the one ornament, always drawn as rings
- Round dishes of real granules as the product picture
- Heavy, tight, rounded headings over plain, generous body text
- Ruled rows for facts, specifications, services and questions
- Flat surfaces; only floating layers cast a shadow

## Colors

The logo's two greens and a turmeric yellow at full strength, resting on a white that leans green.

### Primary
- **Cloth Green** (`cloth`): the logo's dark green and the default field for page heroes, the plant story, contact sections and the mobile menu. It is also the default button, the focus outline and text caret on light grounds, the tied dots on leaf, haldi and white, and the 2px top rule on specifications, service rows and questions. The shared `--primary` and `--ring` tokens are the same green, written as `hsl(148 94% 18%)`.
- **Deep Cloth** (`cloth-deep`): the bulk-buyer panel, the footer, the dish picker in the home hero, and the hover state of the default button.

### Secondary
- **Leaf Green** (`leaf`): the logo's bright green, always under ink text. It fills the home grower panel, testimonials, the mission section, how-to-apply sections and the strip under page heroes. It also colours some of the dots on Cloth Green, the hover underline on product and article titles, and the 3px line under the header.
- **Deep Leaf** (`leaf-deep`): leaf made dark enough to read on white (5.9:1), cool white (5.4:1) and pale leaf (4.9:1). Used for links, category names, icons, years and selected filters on light grounds. It is a text colour, not a field.

### Tertiary
- **Haldi Yellow** (`haldi`): the main action on green, tied dots on green, highlighted text and link hovers on green, the closing call-to-action band, the visit panel on the contact page, the help panel on policy pages, text selection and the page loading bar.

### Neutral
- **Ink** (`ink`): text on light, leaf and haldi grounds. A green-black, never pure black.
- **Cool White** (`background`): the page ground.
- **White** (`surface-card`): alternate sections, form and specification panels, desktop menus.
- **Pale Leaf** (`muted`): menu hovers, inline code and the highlighted column of comparison tables on phones.
- **Moss Grey** (`muted-foreground`): secondary text on light grounds, 6.6:1 or better on all three light surfaces.
- **Rule Green** (`border`): 1px dividers.
- **Field Line** (`input`): the 1px outline of form fields, 4.2:1 on white.
- **Alert Red** (`destructive`): form errors only, as text over a 10% tint with a 40% border.

### Named Rules
**The Whole Cloth Rule.** Dye a full section or none of it. Cloth, leaf and haldi arrive as full-width fields (or as the two halves of one split section), never as gradients or tints. The one contained exception is the haldi help panel that ends a policy page.

**The Ink On Bright Rule.** Leaf and haldi carry ink text (7.8:1 and 8.6:1), never white. Haldi may itself be text only on Cloth Green (4.7:1) and Deep Cloth (6.9:1). Cloth Green on leaf reaches 4.3:1, so it is for dots, underlines and button fills there, not small text.

**The One Action Colour Rule.** Haldi buttons lead on Cloth Green and Deep Cloth. Cloth Green buttons lead on white, cool white, leaf and haldi.

## Typography

**Display Font:** Baloo Bhai 2 Variable (falls back to Hind Vadodara, then sans-serif)
**Body Font:** Hind Vadodara (falls back to sans-serif), loaded at 400, 500, 600 and 700

**Character:** The display face is heavy and round with tight tracking, so a headline looks like it was made by the same hand as the dots. The text face is open and practical, and handles doses and assay figures without fuss.

### Hierarchy
- **Hero** (`hero-h1`, 800): the home headline only.
- **Page title** (`page-h1`, 800): one per inner page. Article titles run smaller, 2.25rem to 3rem at line-height 1.04, because they are long.
- **Section heading** (`section-h2`, 700): opens most sections, balanced, inside a 48rem column with an optional lead 20px below it.
- **Sub-heading** (Baloo 700, 1.875rem, up to 2.25rem on desktop): panel titles, service names, policy and article sections.
- **Item title** (Baloo 700, 1.25rem to 1.5rem): product names, fact rows, questions, steps.
- **Body** (`body`, 400): leads and running text; grows to 1.1875rem from 1024px. Measures run 46ch to 68ch.
- **Small body** (`body-sm`, 400): descriptions inside rows, cards and tables. 1rem is the floor for reading text.
- **Phone number** (Baloo 800, 2.25rem to 3rem, haldi on green): the largest text in a contact section after its heading.
- **Links and labels** (Hind 600 or 700, 1rem to 1.125rem): navigation (1.0625rem), form labels, buttons and "view all" links.

### Named Rules
**The Sentence Case Rule.** Headings, labels and buttons are set in normal case at normal or tight tracking. Nothing is set in spaced capitals, and headings stand without a small label above them.

**The Tabular Figures Rule.** Specification values and counts use tabular numerals so columns line up.

## Layout

Content sits in a centred 84rem container with 20px side padding, 32px from 640px. Colour fields run full width behind it.

Most sections are a two-column split at 1024px with a deliberate lean: 1fr against 1.1fr to 1.6fr, with 64px or 80px between columns. The home page's bulk-buyer and grower section is an edge-to-edge 5:7 split. Below 1024px everything stacks, with 48px to 56px between the parts.

Vertical rhythm follows the ground. Light sections use 80px, then 112px on desktop. Dyed sections use 64px, then 96px. Catalogue and blog listing sections are tighter, 48px then 64px. A heading and its content are 48px or 56px apart.

Product grids show two dishes across on phones and four on desktop in the home range; the full catalogue uses one, two and three columns, with the dish beside the text on phones. Column gaps are 20px to 40px and row gaps 32px to 64px.

Breakpoints are 640px, 768px, 1024px and 1280px. The desktop navigation appears at 1024px. Sizes are rem-based, so the root font size steps up for very large screens: 112.5% at 2000px, 125% at 2560px, 150% at 3840px.

**The Bleed Rule.** Large pictures run off an edge. The home motif passes the right side of the screen, page-hero photographs fill the right 44vw on desktop and the full width on phones, and the plant photograph spans the page.

## Elevation & Depth

The page is flat. Depth comes from one dyed field meeting another, and from white panels resting on cloth with no shadow. Shadows belong only to layers that float over the page.

### Shadow Vocabulary
- **Menu drop** (`box-shadow: 0 24px 40px -12px rgba(14,42,27,0.35)`): desktop navigation panels.
- **Floating button** (`box-shadow: 0 4px 16px rgba(2,61,30,0.3)`; hover `0 8px 24px rgba(2,61,30,0.35)`): the back-to-top and WhatsApp buttons. The WhatsApp button is a leaf ground with ink text and a white 2px edge, so it shows on both cloth and light sections.

### Named Rules
**The Flat Cloth Rule.** Sections, cards, panels, photographs and buttons in the page have no shadow. If it does not float over content, it does not cast one.

## Shapes

Three forms do all the work: circles, square-ended fields and gently softened rectangles.

- **Circles and pills** (`full`): dishes, buttons, round icon controls, the logo badge, the catalogue search field.
- **Soft corners** (`lg`, 8px): photographs, form fields, white panels, menu item hovers.
- **Square edges**: colour fields, desktop menu panels and full-bleed photographs.
- **Rules**: 1px between rows, 2px Cloth Green at the head of a ruled list. On cloth, rules are white at 25%; on leaf they are ink at 25% or 30%.

### The tied dot
A tied dot is always a hollow ring: clear centre to 2.5px, colour from 3px to 5.5px. It appears in three patterns.

- **Dot border**: one row, 26px tall, a dot every 22px, usually on the first edge of a dyed section. Haldi on Cloth Green and Deep Cloth; Cloth Green on leaf, haldi and white. Set the colour with `--dot`.
- **Dot field**: a staggered 44px tile, used as a 66px strip on the cloth edge of a page-hero photograph.
- **Dot timeline**: the same ring repeated vertically in Cloth Green between years on the History page.

**The Hollow Dot Rule.** Every ornamental dot has an open centre. Solid dots, blobs and scattered confetti are not bandhani.

## Components

### Buttons
Full pills with semibold Hind text. They change colour on hover and do not move.
- **Size:** default 48px tall (1rem text), large 56px tall (1.125rem text, 36px sides). Icons are 16px with an 8px gap.
- **Default:** Cloth Green with white text; hover Deep Cloth. For light, leaf and haldi grounds.
- **Haldi:** haldi with ink text; hover white. For Cloth Green and Deep Cloth grounds.
- **Outline light:** 2px white border at 70%, white text; hover fills white with ink text. The second action on Cloth Green.
- **Outline:** 2px Cloth Green border and text; hover fills green with white text. The second action on light and haldi grounds.
- **Focus:** 2px outline, 3px offset. Cloth Green on light, leaf and haldi grounds, haldi inside a cloth field, and Cloth Green again inside a white panel on cloth.
- **Disabled:** 50% opacity, no pointer events.
- On phones, paired buttons stack at full width with 12px between them.

### Inputs / Fields
White boxes with 8px corners and a 1px Field Line outline, 48px tall, 1rem text. Text areas share the look and start at 144px in the inquiry form.
- **Labels** sit above in semibold; "(optional)" is marked in Moss Grey at normal weight.
- **On Deep Cloth** (home quote form) fields are 56px tall with no border, since the white box already stands out.
- **Search** in the catalogue is a 64px white pill with a Deep Leaf icon and a round clear button.
- **Error:** an alert row with an icon and Alert Red text. **Sending:** the button is marked `aria-disabled`, keeps focus and shows a spinner with "Sending...".

### Panels
White, 8px corners, no border, no shadow, 24px padding on phones and 36px above. Used for the inquiry form on cloth and the specification list on cool white.

### Navigation
- **Desktop:** a sticky white bar with ink text and a 3px leaf line underneath: the logo in its own colours, the company name in Baloo 800, semibold links and a Cloth Green call button. Hover and the current page get a 2px Cloth Green underline, 8px below the text.
- **Menus:** white, square-cornered panels that fade in over 150ms on hover or keyboard focus. The Products menu spans the full width, lists every product beside its dish, and ends in a Cloth Green dot border.
- **Mobile:** a full-screen Cloth Green sheet under the same white bar, opening as a circle from the menu button (500ms). Rows are 56px tall in Baloo 1.5rem, with a call button and a quote button fixed at the bottom.
- **Page loading:** a 6px Deep Cloth strip at the top of the window with a moving haldi bar, shown only when the next page takes longer than 200ms.
- **Footer:** Deep Cloth with a haldi dot border on top; the logo sits in a white disc inside three rings of dots, beside the company name, with the main phone number large in haldi. Links are grouped by product category, services, policies and company; under 640px each group folds behind its title. Links are 44px tall (36px from 1024px up), and turn haldi and underline on hover.

### Filters
Plain text buttons above a 2px green rule. The selected one is Deep Leaf with a 3px underline 8px below. No chips or boxes.

### Dish (signature)
A round photograph of the product's real granules. Small dishes (200px source) serve menus and lists; large ones (720px source) serve cards and heroes. In catalogue and home-range links the dish turns 24 degrees over 700ms on hover, like a dish being rolled by hand.

### Bandhani Field (signature)
A canvas of nine rings of tied dots around the home dish ring. Each product has its own motif, with four to ten petals and its own colour order in haldi, white and leaf. Choosing a product re-ties the pattern from the centre outwards in about 1.1 seconds, while the centre dish rolls in over 800ms. The selected dish wears a haldi ring, and on desktop the picker sits in a rounded Deep Cloth dock at the lower right. Product pages carry a quiet version: three dotted rings, in haldi, leaf and white, around the dish.

### Product and article cards
No container. The picture sits on the page ground with its text beneath: a Baloo title that gains an underline on hover (leaf, 2px, on catalogue and article cards), then a short description. Article photographs use 8px corners.

### Article page
The page-hero pattern with the cover photograph on the right. Below it, a ruled contents list stays beside the text from 1024px and folds behind "In this article" on smaller screens. Text runs in a 42rem column; tables use the full width beside the list. Under 768px each table row becomes a ruled block that names its columns.

### Ruled rows
The standard way to show facts, specifications, services and questions: a rule on top, a rule between rows, title left and explanation right on wider screens. Questions use a Deep Leaf plus that turns 45 degrees when open; the first is open by default. Service rows add a 16:10 photograph and a Deep Leaf arrow that slides 8px on hover.

### Closing band
A haldi field with a Cloth Green dot border, a section heading and lead on the left, and a Cloth Green button with an outline button on the right. It closes most inner pages.

## Do's and Don'ts

### Do:
- **Do** open dyed sections with the 26px dot border, in haldi on cloth, and in Cloth Green on leaf or haldi.
- **Do** mark Cloth Green and Deep Cloth sections `on-cloth` and white panels or menus inside them `on-light`, so the focus outline stays visible. Leaf and haldi sections need neither.
- **Do** show products as round dishes of their real granules, with an actual photograph for each product.
- **Do** put facts and specifications in ruled rows, with the value or reason beside the name.
- **Do** keep reading text at 1rem or larger and controls at least 44px tall.
- **Do** switch off the dish roll, dish turn, dot re-tying and mobile menu reveal and header logo roll when the visitor prefers reduced motion.
- **Do** keep the logo in its own colours, always on white. The whole header is white, so it needs no circle there.
- **Do** keep page changes instant. The only page-change motion is in the header logo: granules tumble around it for one second while it shrinks and grows back.

### Don't:
- **Don't** return to cream grounds and grids of rounded, bordered or shadowed cards.
- **Don't** set white or haldi text on leaf, white text on haldi, or haldi text on light grounds.
- **Don't** put a shadow on anything that stays in the page flow.
- **Don't** fill in the tied dots or use them as scattered decoration behind text.
- **Don't** use leaf as text on light grounds (2:1); use Deep Leaf. Keep Deep Leaf off leaf and haldi fields, where it falls to about 3:1.
- **Don't** bring in a field colour from outside the logo greens and haldi.
- **Don't** set small spaced capitals above headings.
