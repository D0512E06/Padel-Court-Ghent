For teams; a learner working alone can delete this file.

# Content and structure
Written by Maaike

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory


| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Padel courts (Indoor & Outdoor) and opening hours | Which courts are available and when are they open? | Club schedule in /admin | Club manager | Home, Courts | checked |
| Time slots per court | Which exact time slots can I book? | Time slots collection in /admin | Club manager | Courts, Court detail page | checked |
| Rental equipment (rackets & balls) and prices | Can I rent rackets or balls, and what does it cost? | Club price list in /admin | Club manager | Home, Courts, Booking form | checked |
| Court reservations (bookings) | Is my court and equipment reserved? | Bookings collection in /admin | Front desk staff / automatic via site | Booking confirmation page | checked |
| Club lounge & contact details | Where is the club located and can I get a drink after playing? | Club info in /admin | Club manager | About, Contact | checked |

## Content model

| Collection | Its fields |
| --- | --- |
| Courts (`courts') | title, slug, type (Indoor/Outdoor), openingHours, description, equipment |
| TimeSlots (`timeSlots`) | date, startTime, endTime, capacity, court |
| Bookings (`bookings`) | name, email, timeSlot, rentedRackets, notes |
| Equipment (`equipment`) | name (e.g. Padel Racket, Padel shoes), price, stock, courts |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Courts and TimeSlots | One-to-many (one court has many available time slots) |
| TimeSlots and Bookings | One-to-many (one time slot can have bookings up to its capacity) |
| Courts and Equipment | Many-to-many (each court offers multiple rental equipment items, and each equipment item is available across multiple courts) |

- **Our many-to-many:** Courts and Equipment: on each court's detail page, players see which rental equipment (rackets, balls) is available for that court, and each equipment item links back to the courts where it can be rented.
- **Our drawing:** TO DO

## Sitemap

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduces Padel Court Ghent, highlights Indoor and Outdoor courts, and shows rental prices | Courts, Court detail pages, About, Contact |
| Courts | `/courts` | Lists all available Indoor and Outdoor padel courts with opening hours | Court detail pages |
| Indoor Padel Courts | `/courts/indoor-padel-courts` | Shows details, available time slots, rental gear, and the booking form for indoor courts | Confirmation page |
| Outdoor Padel Courts | `/courts/outdoor-padel-courts` | Shows details, available time slots, rental gear, and the booking form for outdoor courts | Confirmation page |
| Equipment | `/equipment` | Lists rental padel rackets and shoes with prices and availability | Courts |
| About | `/about` | Explains the club's panoramic courts, rental service, and post-match lounge/bar | Contact |
| Contact | `/contact` | Shows the club's email (`info@padelcourtghent.be`), address in Ghent, and cancellation policy | Home |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/booking-confirmed` (or shown inline after submitting the booking form) |
| The privacy page | `/privacy` |
| The not-found page | Any non-existent URL (e.g. `/unknown-page`), showing a custom 404 message with a link back to Home |

## Navigation labels

- **The words in our main menu:** "Home", "Courts", "About", "Contact"
- **Why users will understand these words:** These are standard, self-explanatory terms that match what padel players look for immediately: "Courts" takes them straight to reserving a court, while "About" and "Contact" answer questions about equipment rentals, the club lounge, and the location in Ghent.

## Each user task, step by step

**Task 1:** Reserve a padel court and optional rental equipment

1. On the Home page (`/`), the user clicks **Courts** in the top menu (or clicks **Book a time slot** on the "Indoor Padel Courts" or "Outdoor Padel Courts" card).
2. On the Courts page, the user selects a court and clicks **Book a time slot**.
3. On the court's booking page, the user picks an available time slot, enters their name and e-mail address, optionally selects rental rackets or balls, and clicks the submit button.
4. The confirmation message appears on screen, confirming that the court and equipment reservation has been saved.

**Task 2:** Check court rental prices, equipment options, and club bar information

1. On the Home page (`/`), the user scrolls down to the "Court rental prices" card to check off-peak (€28/hour), peak (€36/hour), and racket rental (€4/racket) prices.
2. Next, the user clicks **About** in the top navigation menu.
3. On the About page, the user reads about the 60/90-minute booking options, front-desk racket and ball rentals, and the club lounge area for drinks after a match.
