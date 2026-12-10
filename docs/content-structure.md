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

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Padel courts (Indoor & Outdoor) and opening hours | Which courts are available and when are they open? | Club schedule in /admin | Club manager | Home, Courts | checked |
| Time slots per court | Which exact time slots can I book? | Time slots collection in /admin | Club manager | Courts, Court detail page | checked |
| Rental equipment (rackets & balls) and prices | Can I rent rackets or balls, and what does it cost? | Club price list in /admin | Club manager | Home, Courts, Booking form | checked |
| Court reservations (bookings) | Is my court and equipment reserved? | Bookings collection in /admin | Front desk staff / automatic via site | Booking confirmation page | checked |
| Club lounge & contact details | Where is the club located and can I get a drink after playing? | Club info in /admin | Club manager | About, Contact | checked |

## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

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

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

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

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** "Home", "Courts", "About", "Contact"
- **Why users will understand these words:** These are standard, self-explanatory terms that match what padel players look for immediately: "Courts" takes them straight to reserving a court, while "About" and "Contact" answer questions about equipment rentals, the club lounge, and the location in Ghent.

## Each user task, step by step

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** TODO: the name of your primary task

1. On the Home page (`/`), the user clicks **Courts** in the top menu (or clicks **Book a time slot** on the "Indoor Padel Courts" or "Outdoor Padel Courts" card).
2. On the Courts page, the user selects a court and clicks **Book a time slot**.
3. On the court's booking page, the user picks an available time slot, enters their name and e-mail address, optionally selects rental rackets or balls, and clicks the submit button.
4. The confirmation message appears on screen, confirming that the court and equipment reservation has been saved.

**Task 2:** TODO: the name of your second task

1. On the Home page (`/`), the user scrolls down to the "Court rental prices" card to check off-peak (€28/hour), peak (€36/hour), and racket rental (€4/racket) prices.
2. Next, the user clicks **About** in the top navigation menu.
3. On the About page, the user reads about the 60/90-minute booking options, front-desk racket and ball rentals, and the club lounge area for drinks after a match.
