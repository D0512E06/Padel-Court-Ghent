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
| Dark navy – `#0b2545` | Main headings, text and borders |
| White – `#ffffff` | Main background |
| Court blue – `#2e7de9` | Accent colour and decorative elements |
| Light blue – `#eaf0fd` | Secondary backgrounds and highlighted elements |
| Link blue – `#1d5fd1` | Links and keyboard focus indicators |


| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| `#0b2545` | `#ffffff` | 15.39:1 | WebAIM Contrast Checker |
| `#4a5d78` | `#ffffff` | 6.71:1 | WebAIM Contrast Checker |
| `#1d5fd1` | `#ffffff` | 5.82:1 | WebAIM Contrast Checker |
| `#0b2545` | `#eaf0fd` | 13.47:1 | WebAIM Contrast Checker |


- **Our fonts and sizes:** We use Hanken Grotesk for headings and body text. Body text has a standard size of approximately 17px. Headings use a bold font weight (850–900) and larger responsive font sizes.
- **Why these colours and fonts fit our users:** We chose a blue colour palette because it creates a sporty, modern and professional appearance. Dark navy provides good readability, while blue accents highlight important elements. Hanken Grotesk makes the website look modern and keeps the text easy to read.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | Content is arranged vertically to make navigation easy on smaller screens. | Content uses the available width with more spacious sections. |
| Courts | Court information and cards are displayed vertically. | Court information and cards use a wider layout. |
| About | Text and images are arranged in a single column. | Text and images use more horizontal space. |
| Contact | Contact information is displayed vertically. | Contact information is arranged in a wider layout. |


## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | We clearly display information about courts, prices and available booking options. | Courts and reservation pages |
| Error prevention | Required fields help users complete the reservation correctly. | Reservation form |
| Signifiers | Buttons and links have a clear visual appearance so users know how to interact with them. | Navigation and reservation pages |
| Fitts's Law | Important buttons are easy to find and large enough to click or tap. | Navigation and booking buttons |


## Forms and feedback

**Form:** Court reservation form – Indoor and Outdoor Courts pages.

| State | What the user sees |
| --- | --- |
| Empty | The user sees the reservation form. Required fields must be completed, while optional fields can be left empty. |
| Pending | The user sees that the reservation is being processed. |
| Invalid | An error message appears when required information is missing or incorrect. |
| Full | The user receives a message if the selected time slot is no longer available. |
| Failed | An error message informs the user that the reservation could not be completed. |
| Repeated | The system prevents the same reservation from being submitted twice. |
| Saved | The user receives confirmation that the reservation was successfully submitted. |


## What makes it our own

- **What differs from the starter:** We transformed the original starter website into a padel court rental website called Padel Court Ghent. We changed the content, colours and text to focus on indoor and outdoor padel courts, prices and reservations. We also adapted the layout to fit the needs of padel players.
- **What we kept from the starter, and why it fits our users:** We kept the responsive design and clear navigation structure. These elements make the website easy to use on both phones and laptops. We also kept a simple and accessible layout so visitors can quickly find information and make reservations.
