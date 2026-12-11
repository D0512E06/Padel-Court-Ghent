# Requirements
Written by Lars en Wout

What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A user can view available padel courts for a selected date. | Players want to find a court at a suitable time. | Open the homepage, select a date and check that available courts and time slots are displayed. | OK |
| R2 | A user can reserve an available padel court and receive a confirmation | Players want to book a court without having to contact the club. We will verify this through user testing. | Select an available court and time slot, enter the required information and confirm the reservation. A booking confirmation is displayed. | Confirmation on the site after you have booked a time slot. |
| R3 | 	A user can navigate and use the website without a mouse. | Everyone should be able to use the website. We will verify this through keyboard testing. | Use Tab and Enter to navigate the website and complete a reservation. | OK |
| R4 | A user can make a reservation without their personal information being publicly displayed. | Players want their personal information to remain private. We will verify this through privacy testing. | Make a reservation with fictional personal details and check that these details are not publicly visible. | The personal details were only found at the /admin-site. |
| R5 | A user can load the website quickly on a mobile device. | Players want to find and book courts without long waiting times. | Test the homepage with PageSpeed Insights. The Largest Contentful Paint must be 2.5 seconds or less. | OK. Tested on Samsung A57. |
