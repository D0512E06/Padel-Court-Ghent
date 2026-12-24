For teams; a learner working alone can delete this file.

# Design rationale
Written by: Jules

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

- **Our sketches:** We did not include the initial sketches in this document.
- **What we changed between them:** The phone layout is more compact and displays content vertically. The laptop layout uses the available horizontal space to create a wider and more spacious design.

## Palette and type

| Colour (its name and value) | What it is used for |
|---|---|
| Near black – `#09090b` | Main background and text on white buttons |
| White – `#ffffff` | Main headings, body text and button backgrounds |
| Lime green – `#a3e635` | Accent colour, links, decorative elements and keyboard focus indicators |
| Dark charcoal – `#141414` | Secondary backgrounds |
| Grey – `#a3a3a3` | Secondary text |
| Dark grey – `#27272a` | Borders and highlighted elements |
| Charcoal – `#18181b` | Secondary and muted backgrounds |


| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#ffffff` | `#09090b` | 19.90:1 | WCAG contrast formula |
| `#a3a3a3` | `#09090b` | 7.89:1 | WCAG contrast formula |
| `#a3e635` | `#09090b` | 13.19:1 | WCAG contrast formula |
| `#ffffff` | `#141414` | 18.42:1 | WCAG contrast formula |


- **Our fonts and sizes:** We use Hanken Grotesk for headings and body text. Body text has a standard size of approximately 17px. Main headings and section headings use a bold font weight (850–900) and larger responsive font sizes.
- **Why these colours and fonts fit our users:** We chose a dark colour palette with lime green accents because it creates a sporty, modern and energetic appearance. White text provides good readability against the dark backgrounds, while lime green accents highlight important elements and reflect the dynamic nature of padel. Hanken Grotesk makes the website look modern and keeps the text easy to read.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | Content, images, court cards and prices are arranged vertically to make navigation easy on smaller screens. | The introductory text and image are displayed side by side. Court cards are displayed in two columns and pricing cards in three columns. |
| Courts | Court information, filters and booking options are displayed in a compact vertical layout. | Court information and booking options use a wider layout, while the court list remains vertically arranged. |
| About | Text is arranged in a single column with limited horizontal spacing. | Text remains in a single reading column with more spacious margins. |
| Contact | Contact information, the map and team member cards are displayed vertically. | Contact information uses a wider layout and team member cards are displayed in three columns. |
| Opening hours | Opening hours are displayed vertically. | Weekday and weekend opening hours are displayed side by side. |
| Reviews | Reviews and the review form are arranged vertically to fit smaller screens. | Reviews and the review form use a wider layout with comfortable reading widths. |
| Privacy | Privacy information is displayed in a single column. | Privacy information remains in a single reading column with more spacious margins. |


## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | We clearly display information about courts, prices, available time slots and the number of courts still available. | Home, Courts and reservation pages |
| Error prevention | Required fields and input instructions help users complete the reservation correctly. | Reservation form |
| Signifiers | Buttons and links have a clear visual appearance so users know how to interact with them. Lime green accents highlight important elements. | Navigation and reservation pages |
| Fitts's Law | Important buttons are easy to find and large enough to click or tap. | Navigation and booking buttons |


## Forms and feedback

**Form:** Court reservation form – Indoor and Outdoor Courts pages.

| State | What the user sees |
| --- | --- |
| Empty | The user sees the reservation form with available time slots and prices. The time slot, name and email address are required, while group size and notes are optional. |
| Pending | The user sees that the reservation is being processed. |
| Invalid | An error message appears when required information is missing or incorrect. |
| Full | The user receives a message if the selected time slot is no longer available. |
| Failed | An error message informs the user that the reservation could not be completed. |
| Repeated | The system is intended to prevent the same reservation from being submitted twice. |
| Saved | The user receives confirmation that the reservation was successfully submitted. |

The website also includes a review form on the Reviews page. Users must select a rating from one to five stars and can optionally provide a written review and their first name. Reviews are checked before they appear on the website.


## What makes it our own

- **What differs from the starter:** We transformed the original starter website into a padel court rental website called Padel Court Ghent. We changed the content, colours and text to focus on indoor and outdoor padel courts, prices and reservations. We introduced a dark colour palette with lime green accents and adapted the layout to fit the needs of padel players. We also included dedicated pages for opening hours and player reviews.
- **What we kept from the starter, and why it fits our users:** We kept the responsive design and clear navigation structure. These elements make the website easy to use on both phones and laptops. We also kept a simple and accessible layout so visitors can quickly find information and make reservations.
