# Admin guide: adding and updating events

For anyone looking after the Happy Homes website. No coding needed.

> **Screenshots:** the images in this guide are saved in `docs/images/events-guide/`. The list of which ones to capture is at the bottom.

---

## Before you start

You need:
- a **GitHub account**, and
- **write access** to the Happy Homes website project (ask the site owner to add you).

The first time you log in, GitHub asks you to **authorise Outstatic**. Click *Authorize*. If it says access is denied, ask the site owner to approve the app for the organisation.

**Log in:** go to **<https://www.happyhomescommunity.org.uk/outstatic>** and click **Sign in with GitHub**.

![The Outstatic login page](images/events-guide/01-login.png)

> **Good to know:** changes go live on the website a few minutes after you save. They do not appear instantly. Every change is recorded with your name.

---

## Where events show up on the website

| Place | What appears |
|---|---|
| **Home page → Upcoming Events** | The next 3 upcoming events, soonest first |
| **Events page** (`/events`) | Two tabs: **Upcoming** (all future events) and **Past** |
| **Each event's own page** | Poster, date, time, location and the full description. Reached from "Read More" |

An event moves from **Upcoming** to **Past** by itself once its date has gone. Repeating events (weekly or monthly) stay in Upcoming and always show their **next** date.

---

## Add a new event

1. In the left menu, click **Events**, then **New Event**.

   ![The Events collection with the New Event button](images/events-guide/02-events-list.png)

2. Fill in the form. Anything marked **required** must be filled in or the event won't show.

   ![The new event form with the main fields](images/events-guide/03-new-event-form.png)

| Field | What to put | Example |
|---|---|---|
| **Title** (required) | The event name | `Tea with Sisters` |
| **Main content box** | The full description for the event's own page. You can use headings, bold text and lists | `Come along for tea, snacks and conversation…` |
| **description** | A **short** summary shown on the home page card. **One or two sentences, about 150 characters.** Long text gets cut off | `Tea, snacks and conversations` |
| **eventDate** (required) | The day of the event. For a repeating event, the **first** day it happens | `16 May 2027` |
| **eventTime** | Optional. Typed as text | `11:30am to 1:30pm` |
| **location** | Optional. Venue and area | `Yvonne Carr Centre, Roehampton` |
| **posterImage** | The poster or a photo. See below | |
| **externalLink** | Optional. A booking or information link. It shows as a "More information" button | `https://…` |
| **recurrence**, **recurrenceDays**, **recurrenceEndDate**, **skippedDates** | Only for repeating events. See the section below | |

### Add the poster image

1. Click the **posterImage** field, then **upload** (or pick one from the Media Library).
2. Choose the image file. Portrait posters (A4 shape) look best.
3. Wait for it to finish uploading, then select it.

![Choosing a poster image](images/events-guide/04-poster-image.png)

> Keep image files reasonably small (under about 1 MB) so the page loads quickly.

### Publish it

An event is a **Draft** until you publish it, and drafts **never** show on the website.

1. Set the status to **Published**.
2. Click **Save** (or **Publish**).

   ![Setting the status to Published](images/events-guide/05-publish.png)

3. Wait about 2 to 5 minutes, then check **/events** on the website.

---

## Repeating events

Use these fields so you don't have to create the same event every week.

| You want | recurrence | recurrenceDays | eventDate |
|---|---|---|---|
| **Every week** on one day | `weekly` | leave blank | the first date (its weekday is used) |
| **Every week on two or more days** | `weekly` | `Monday, Wednesday` | the first date |
| **Every month** on the same date | `monthly` | leave blank | the first date (e.g. the 11th) |
| **A one-off event** | leave blank | leave blank | the date |

![Repeating event fields filled in](images/events-guide/06-recurring-fields.png)

Rules to remember:
- Type `weekly` or `monthly` exactly (capitals don't matter). Anything else is treated as a one-off event.
- **recurrenceDays only works with `weekly`.** Without `recurrence: weekly` it does nothing.
- A monthly event on the 31st moves to the last day in shorter months.
- Weekly and monthly are the only options. Something like "every second Tuesday" needs a separate event for now.
- A repeating event shows once, at its **next** date, with a label such as "Every Monday & Wednesday".

### Stop a repeating event

Fill in **recurrenceEndDate** with the last date it can happen. After that date the event moves to the **Past** tab.

### Cancel just one date (bank holiday, venue closed)

Put the date in **skippedDates**. For several dates, separate them with commas:

```
2026-12-28, 2027-01-04
```

`28/12/2026` also works. The website then skips those dates and shows the next one. Remove the date later if the session is back on.

---

## Update an event

1. Click **Events**, then click the event's title.
2. Change what you need.
3. Click **Save**. The website updates after a few minutes.

![Editing an existing event](images/events-guide/07-edit-event.png)

**Don't change the slug** (the web address part) after an event is live. The old link to its page would stop working.

## Remove an event from the website

- **To hide it but keep it:** change the status back to **Draft** and save.
- **To delete it:** use the delete option on the event. Past events are useful history, so hiding or leaving them is usually better. Deleted events are gone from the website, though the history remains on GitHub.

---

## If something doesn't look right

| Problem | What to check |
|---|---|
| **The event isn't on the website** | 1. Is the status **Published**? 2. Is **eventDate** filled in? An event with no date is left out. 3. Did you wait a few minutes? 4. For a past date, look in the **Past** tab, because it won't show on the home page |
| **It shows as a one-off instead of repeating** | Check **recurrence** says `weekly` or `monthly`, spelled correctly |
| **Only one of my two weekdays shows on the home page** | That's expected. The home card shows the **next** date only, and the label lists both days |
| **The poster is missing** | Re-upload it and make sure it finished before saving |
| **The date is a day out** | Re-select the date in the date picker and save again, then tell the site owner |
| **I can't save, or it says access denied** | You probably don't have write access yet. Ask the site owner |
| **The website still shows the old version after 10 minutes** | The site's automatic check may have failed. Tell the site owner. Your edit is not lost |

If a save breaks something, don't worry. The existing website stays up and the site owner is emailed.

---

## Quick checklist before you save

- [ ] Title filled in
- [ ] **eventDate** filled in
- [ ] Short **description** (1 or 2 sentences)
- [ ] Poster uploaded (if you have one)
- [ ] Repeating? **recurrence** typed as `weekly` or `monthly`
- [ ] Status set to **Published**

---

## Screenshots to add

Save each into `docs/images/events-guide/` using these names:

| File | What to capture |
|---|---|
| `01-login.png` | The `/outstatic` sign-in page |
| `02-events-list.png` | Events in the left menu, with the **New Event** button visible |
| `03-new-event-form.png` | An empty new-event form showing the fields |
| `04-poster-image.png` | The image picker or upload dialog for **posterImage** |
| `05-publish.png` | The status set to Published and the Save/Publish button |
| `06-recurring-fields.png` | An event with `weekly`, `Monday, Wednesday` and an optional skipped date filled in |
| `07-edit-event.png` | An existing event open for editing |
