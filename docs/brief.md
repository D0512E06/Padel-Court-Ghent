# Project brief
Written by: Jules and Maaike

The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## What the site is for

Padel-Court-Ghent helps people in Ghent to find and book padel courts, so that they can easily organise a game of padel.

Padel-Court-Ghent is a fictional organisation created by a student team. It focuses on making padel more accessible in Ghent by bringing padel players and available courts together.

- **The promise:** Padel Court Ghent helps local padel players to reserve a court and rent equipment, so that the club knows how many courts and rackets to prepare each day.
- **Who runs it:** A made-up local padel club and sports bar.
- **What it offers:** Padel court rentals, equipment rental (padel rackets and balls), and an on-site bar where players can grab a drink and socialize after their match.
- **Real or made up:** made up

## Its users

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| Padel player | Find and book an available padel court in Ghent | A confirmed booking for a padel court |
| Padel court manager | Manage court availability and view bookings | An overview of available courts and reservations |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| https://playtomic.com/padel-courts | 09/12/2026 | Users can search for padel courts and book a time slot |
| https://meetandplay.nl | 09/12/2026 | Users can discover sports venues and book activities |

| What we do not know yet | How and when we will find out |
| --- | --- |
| Which information is most important to padel players when choosing a court | We will ask potential users for feedback before finalising the website design. |


## The two tasks, ranked

1. **Task 1 (the primary task):** Reserve a padel court and rent optional rackets or balls for a specific time slot.
   - **Type:** Transactional
   - **Outcome:** The court and equipment reservation is saved in the system, and the player receives a booking confirmation.
   - **When it fails:** Players might show up to full courts, or the club runs out of rental rackets and balls because they were not reserved in advance.
2. **Task 2:** Check available court time slots and rental equipment options
   - **Type:** informational
   - **Outcome:** The player knows which courts are free, what gear can be rented, and the opening hours of the club bar.
   - **When it fails:** Players have to call or visit the club just to ask if a court is free.

**Why task 1 must work first:** Reserving a court and gear must work first because preventing double bookings and managing limited rental rackets is the core purpose of the site. Without saved reservations, the club cannot prepare the courts or guarantee equipment for arriving players.

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- The club has a limited number of courts and rental rackets, and is run by a small staff with no budget for paid booking software.

## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Ordering drinks or reserving a bar table online | Players simply walk into the club bar after their match; pre-ordering drinks adds unnecessary complexity right now. | The bar regularly runs out of seating during peak evening hours.|
| Online opponent matchmaking for solo players| Most players book a court with friends, and building a matchmaking system is out of scope for the first version. | Players frequently ask the staff to help them find a fourth player. |
