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

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| TODO: | TODO: | TODO: |
| TODO: | TODO: | TODO: |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| TODO: | TODO: | TODO: |
| TODO: | TODO: | TODO: |

| What we do not know yet | How and when we will find out |
| --- | --- |
| TODO: | TODO: |

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** Reserve a padel court and rent optional rackets or balls for a specific time slot.
   - **Type:** Transactional
   - **Outcome:** The court and equipment reservation is saved in the system, and the player receives a booking confirmation.
   - **When it fails:** Players might show up to full courts, or the club runs out of rental rackets and balls because they were not reserved in advance.
2. **Task 2:** Check available court time slots and rental equipment options
   - **Type:** informational
   - **Outcome:** The player knows which courts are free, what gear can be rented, and the opening hours of the club bar.
   - **When it fails:** Players have to call or visit the club just to ask if a court is free.

**Why task 1 must work first:** TODO: two or three sentences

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
| TODO: | TODO: | TODO: |
