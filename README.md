# UHS STEM Academy — Website & Leaders Hub

This repository is the **UHS STEM Academy website** (live at **https://www.uhsstem.org**) and the **Leaders Hub**,
the password-protected form student leaders use to request materials and submit session feedback.
Everything the Leaders Hub collects ends up in the **inventory Google Sheet**.

This README is the handbook for future leaders. You don't need to be a programmer to do most of what's in here:
changing names, photos, times and schools is mostly copy, paste and edit. Read **[The big picture](#1-the-big-picture)**
first, then jump to **[Common tasks](#6-common-tasks-step-by-step)** for step-by-step recipes.
For the job you'll do every month, see **[The monthly routine](#the-monthly-routine)**, and for keeping everything
running from year to year, **[Keeping the website working](#keeping-the-website-working)**.

---

## Contents

- ⭐ [The monthly routine](#the-monthly-routine): what to do with the sheet each month
- ⭐ [Keeping the website working](#keeping-the-website-working): what updates itself, what you do each month and each year, and what never to do
1. [The big picture](#1-the-big-picture)
2. [Accounts and access you need](#2-accounts-and-access-you-need)
3. [What every file does](#3-what-every-file-does)
4. [How the website gets published](#4-how-the-website-gets-published)
5. [How to make a change](#5-how-to-make-a-change)
6. [Common tasks (step by step)](#6-common-tasks-step-by-step)
7. [The Leaders Hub, in depth](#7-the-leaders-hub-in-depth)
8. [The inventory Google Sheet and Archive & Purge](#8-the-inventory-google-sheet-and-archive--purge)
9. [The Apps Script (the sheet's code)](#9-the-apps-script-the-sheets-code)
10. [Design, speed and code conventions](#10-design-speed-and-code-conventions)
11. [Privacy and safety rules](#11-privacy-and-safety-rules)
12. [Troubleshooting](#12-troubleshooting)
13. [Handoff checklist](#13-handoff-checklist)

---

## The monthly routine

Every month follows the same three-meeting cycle. The inventory sheet should be **empty and ready** before each
planning meeting, collect **materials** at the planning meeting, collect **feedback** at the session, then
**Archive & Purge** so it's empty again for next month.

```
 Before planning  ──►  Week 1: Planning meeting  ──►  Week 2: Experiment meeting  ──►  Week 3: Session  ──►  Archive & Purge
 sheet is clear        MATERIALS due that day         nothing to do in the sheet       FEEDBACK due          sheet clear again
```

### Before the planning meeting: make sure the sheet is clear

- [ ] Open the inventory sheet. Every **school tab** should be empty from **row 6 down**, and the **Feedback** tab
      should only have its header row.
- [ ] If last month's data is still there, it wasn't archived. Run **🛠️ Leaders Hub Admin → Archive & Purge Session Data**
      now (see [section 8](#8-the-inventory-google-sheet-and-archive--purge)), using last month's session date as the name.
- [ ] Check the **Archive** tab has last month's session in it.
- [ ] Make sure the Leaders Hub works: open **www.uhsstem.org/leaders.html**, unlock it, and check the school dropdown
      lists every school you're running this month. (Changes to schools: [section 6.3](#63-add-or-remove-a-school-everywhere).)
- [ ] Make sure every leader knows the current password.

### Week 1, planning meeting: materials are due that day

- [ ] Remind everyone at the start: **materials requests are due by the end of this meeting.**
- [ ] Each school's leaders submit through the Leaders Hub → **📦 Materials Request**: one submission per school,
      with every experiment and every material they'll need (quantities, and links in Notes if it needs ordering).
- [ ] Leaders should check the summary that appears after submitting. If something's wrong, they comment on the sheet
      (the Inventory Spreadsheet button on the Leaders Hub) so an inventory leader can fix it. Don't submit twice.
- [ ] **Before the meeting ends, check for submissions:** go through each school tab in the sheet and confirm it has
      rows from row 6 down. Any school tab still empty hasn't submitted. Find those leaders before everyone leaves.
- [ ] After the meeting, inventory uses the school tabs to pack boxes and order anything missing.

### Week 2, experiment meeting: nothing to do

- Leaders practice and test their experiments. **There's nothing to submit or check in the sheet this week.**
- (If a school realizes they forgot a material, they can still submit an extra Materials Request; it's added under
  their earlier rows.)

### Week 3, the session: feedback is due

- [ ] After each school's session, its leaders submit the Leaders Hub → **📝 Feedback / Attendance** form:
      everyone who helped (full names), what went well, what didn't, how to improve, and any photos.
- [ ] **Check for feedback:** open the **Feedback** tab. There should be a row for every school that had a session.
      Tip: click the **School** column → **Data → Sort sheet** (or **Create a filter**) to spot which schools are missing.
- [ ] Follow up with any school that hasn't submitted, until every school is in.

### Once everything is in: Archive & Purge

- [ ] When **every school has its materials and feedback in**, run **🛠️ Leaders Hub Admin → Archive & Purge Session Data**.
      Leave the name **blank** to use the current month (e.g. `December 2026`), or type the month the sessions
      happened in. Use a month or a date, not something like "Fall Session 1", so the website can sort it.
      Full details: [section 8](#8-the-inventory-google-sheet-and-archive--purge).
- [ ] Check the **Archive** tab: the new session should be there with every school, its experiments, feedback and photo links.
- [ ] Open **www.uhsstem.org/archive.html**: the new month should be at the top. Experiment cards on the
      Experiment Ideas page get their "Done at" dates from the same data. See [6.8](#68-add-or-edit-experiment-ideas)
      if an experiment shows up as its own new card when it should count as an existing idea.
- [ ] Check the school tabs (row 6 down) and the Feedback tab are empty again. **The sheet is now ready for next month's planning meeting.**
- [ ] Typo or wrong month in the session name? Just retype it in the Archive tab: see
      [Renaming or fixing an archived session](#renaming-or-fixing-an-archived-session).

> **Don't archive early.** Archive & Purge clears the school tabs and Feedback tab. Anything submitted *after* you run
> it goes into next month's batch, so only run it once everyone's feedback is in. Photos are never deleted; they stay in
> the Leaders Hub Photos folder in Drive.

---

## Keeping the website working

The short version of everything below. If you only read one section, read this one.

### What updates itself (don't touch)

- **Session Archive page and the "Done at" dates on Experiment Ideas:** read live from the sheet's **Archive** tab.
  Running Archive & Purge each month is all it takes.
- **Leaders Hub submissions, Submission Log, Visit Log:** written by the sheet's script automatically.
- **The website itself:** any change committed to `main` on GitHub is live within a few minutes ([section 4](#4-how-the-website-gets-published)).
- **The sheet's script (`Code.gs`):** any change to `apps-script/Code.gs` on `main` is deployed to the sheet by a
  GitHub Action within about a minute ([Automatic deploys from GitHub](#automatic-deploys-from-github)).
- **Renamed sessions, schools and experiments:** retype them in the Archive tab and the website follows
  ([section 8](#renaming-or-fixing-an-archived-session)).

### Every month

- [ ] Follow **[The monthly routine](#the-monthly-routine)**, ending with **Archive & Purge**. Then check that
      the new month appears at the top of **www.uhsstem.org/archive.html**.
- [ ] Optional: write up any experiment that appeared as a new "Added automatically from the session archive" card
      on the Experiment Ideas page. Give it a description, grade and time in `ideas-data.js` ([6.8](#68-add-or-edit-experiment-ideas)).

### Every school year (in the fall)

- [ ] **Keep using the same inventory sheet.** Rename it if you like (e.g. drop the year); that's safe.
      **Never make a copy for the new year**: a copy gets a new script with a new web address, and the website would
      keep talking to the old sheet. Archive & Purge already clears it out every month.
- [ ] Change the leader password ([6.4](#64-change-the-leader-password)) and tell the new leaders.
- [ ] Update schools: add or remove school tabs and update the website's school list ([6.3](#63-add-or-remove-a-school-everywhere)).
- [ ] Update the Contact page and School Point People ([6.1](#61-add-change-or-remove-a-person-on-the-contact-page), [6.2](#62-update-school-point-people)).
- [ ] Update the footer year on every page ([6.9](#69-other-small-edits)).
- [ ] Give the new leaders access: GitHub repository, the sheet (edit), the calendar, Instagram ([section 2](#2-accounts-and-access-you-need)).
- [ ] Run the **Quick health check** ([section 9](#quick-health-check)) and open the Leaders Hub, Experiment Ideas and
      Session Archive pages to make sure they load.

### Before the domain expires

- [ ] **www.uhsstem.org** must be renewed **before Sept 2, 2028** on Porkbun (Mr. Kelcey Burris's account). If it
      lapses, the whole site goes down ([section 2](#2-accounts-and-access-you-need)).

### When a lead leaves

- [ ] Work through the **[Handoff checklist](#13-handoff-checklist)**. Most important: the GitHub repository,
      the sheet and the script's deployment must belong to an account the club keeps, not a student's personal one.

### Never do these

| Don't | Why |
|---|---|
| Copy the inventory sheet for a new year | The copy's script has a new web address; the Leaders Hub, Session Archive and Done-at dates would stop updating. |
| Click **Deploy → New deployment** in Apps Script | Same problem: new web address. Always use **Manage deployments → ✏️ → New version** ([section 9](#deploying-a-change-very-important)). |
| Rename the **Archive**, **Feedback**, **Submission Log**, **Visit Log** or **ORDER** tabs | The script finds them by name. |
| Rename a school tab without updating `leaders.js` | Requests would go to a new, oddly named tab ([6.3](#63-add-or-remove-a-school-everywhere)). |
| Type a session name like "Fall Session 1" in Archive & Purge | Use a month (`December 2026`) or a date, so the Session Archive can sort it. Leaving it blank does this for you. |
| Archive before every school's feedback is in | Anything submitted afterwards lands in next month's batch. |
| Change `Code.gs` in the Apps Script editor instead of on GitHub | The next automatic deploy replaces it with the GitHub copy, and your change is lost. Edit `apps-script/Code.gs` on GitHub ([section 9](#deploying-a-change-very-important)). |
| Paste the `.clasprc.json` login anywhere but the GitHub secret | It lets whoever has it change the sheet's script as the owner ([Automatic deploys from GitHub](#automatic-deploys-from-github)). |

---

## 1. The big picture

There are four separate pieces, and they live in four different places:

```
 ┌───────────────────────────────┐        ┌─────────────────────────────┐
 │  WEBSITE  (this repository)   │        │  GOOGLE CALENDAR            │
 │  Hosted free by GitHub Pages  │◄───────│  Shown on the home page     │
 │  www.uhsstem.org              │ embed  │  (edit events in Google     │
 │                               │        │   Calendar, not here)       │
 │  Leaders Hub page has the     │        └─────────────────────────────┘
 │  password + forms             │
 └──────────────┬────────────────┘
                │  sends each form submission (no Google sign-in needed)
                ▼
 ┌───────────────────────────────┐        ┌─────────────────────────────┐
 │  APPS SCRIPT (Code.gs)        │ writes │  INVENTORY GOOGLE SHEET     │
 │  Lives inside the Google      ├───────►│  One tab per school,        │
 │  Sheet (Extensions → Apps     │        │  a Feedback tab, and an     │
 │  Script). Checks the password │        │  Archive tab                │
 └───────────────────────────────┘        └─────────────────────────────┘
```

- **The website** is plain HTML, CSS and JavaScript files. No frameworks, no build step, no database.
  GitHub Pages publishes whatever is on the `main` branch of this repository.
- **The Leaders Hub** (`leaders.html`) shows a password box. After unlocking, leaders pick one of two tabs:
  - **📦 Materials Request**: choose a school, list experiments and the materials each one needs.
  - **📝 Feedback / Attendance**: after a session, list who helped and what went well / badly / could improve,
    and optionally upload photos.
- **The Apps Script** is a small program attached to the Google Sheet. The website sends it each submission;
  it checks the password and writes the rows into the right tab. Its code is kept in this repository
  (`apps-script/Code.gs`), and a GitHub Action copies it into the sheet whenever it changes.
- **The Google Sheet** is where inventory leaders work: each school has its own tab, feedback goes to a `Feedback`
  tab, and after each session someone runs **Archive & Purge** to move everything into a tidy, collapsible `Archive` tab.
- **Session photos** go into a **Leaders Hub Photos** folder in Google Drive (next to the sheet), one sub-folder per
  school and date. The Feedback row links to that sub-folder.

---

## 2. Accounts and access you need

| What | Where it lives | Who needs access | Notes |
|---|---|---|---|
| Website code | GitHub repository `natedot/UHS-STEM-Academy` | Anyone who edits the website | Ask the repository owner to add you as a collaborator (repo → Settings → Collaborators). |
| Website hosting | GitHub Pages (repo → Settings → Pages) | Repository owner | Free. Publishes the `main` branch. |
| Domain `www.uhsstem.org` | **Porkbun** (porkbun.com) | **Mr. Kelcey Burris** owns the account. See him for login info and renewal. | Registered Sept 2, 2026 for 2 years. **Must be renewed before Sept 2, 2028**, or the website goes offline. See [Handoff checklist](#13-handoff-checklist). |
| Inventory Google Sheet | Google Drive (link is on the Leaders Hub page) | Inventory leaders (edit), all leaders (comment) | The Apps Script is inside this sheet. |
| Apps Script + its deployment | Sheet → **Extensions → Apps Script** | The sheet owner | Runs as the account that deployed it. |
| Automatic script deploys | Repo → **Settings → Secrets and variables → Actions**: secrets `CLASPRC_JSON` and `SCRIPT_ID` | Repository owner/admins | `CLASPRC_JSON` is a login to the **sheet owner's** Google account. Redo it when the sheet changes owner ([section 9](#automatic-deploys-from-github)). |
| Leader password | Apps Script → **Project Settings → Script Properties → `FORM_PASSWORD`** | Sheet owner | Never written in any code file. |
| Session photos | Google Drive folder **Leaders Hub Photos**, in the same Drive folder as the sheet | Share with leaders/advisors only | Photos of children: keep it private (not "anyone with the link"). |
| Google Calendar | Google Calendar (the club calendar) | Whoever schedules sessions | Events show up on the website automatically. |
| Instagram | @uhsstem | Social media leads | Linked in every page's footer. |

---

## 3. What every file does

```
uhsstem/
├── index.html          Home page: headline, photo slideshow, mission, calendars, dismissal times
├── leaders.html        Leaders Hub page: password screen + Materials and Feedback forms
├── leaders.js          The Leaders Hub's code: school list, form behaviour, sending to the Apps Script
├── leaders.css         The Leaders Hub's styles (only loaded on leaders.html)
├── ideas.html          Experiment Ideas page (linked from the top of the Leaders Hub)
├── ideas-data.js       ⭐ The list of experiment ideas, ice breakers, slide templates and "avoid" list (edit this)
├── ideas.js            The Experiment Ideas page's filters and search
├── ideas.css           The Experiment Ideas page's styles
├── archive.html        Session Archive page: what every school ran each month (linked from the Leaders Hub)
├── archive.js          The Session Archive page's search and school filter
├── archive.css         The Session Archive page's styles
├── archive-data.js     Loads the sheet's Archive tab for both pages, matches experiments to ideas, school display names
├── contact.html        Contact page: dropdowns for STEM Advisors, Student Leaders, School Point People
├── branches.html       "Branches" page (linked from the bottom of the Contact page)
├── about-us.html       About Us page: currently empty and NOT linked in the menu (hidden on purpose)
├── style.css           Styles shared by every page (colours, header, buttons, slideshow, contact cards…)
├── script.js           Code shared by every page (phone menu, slideshow, calendars, Visit Log, SCRIPT_URL)
├── manifest.json       Lets people "Add to Home Screen" with the STEM icon
├── CNAME               Tells GitHub Pages the site's address is www.uhsstem.org. Don't delete.
├── _config.yml         Tells GitHub Pages not to publish the apps-script/ folder
├── images/
│   ├── logo.webp           Logo in the top-left of every page
│   ├── favicon-32.png      Tiny icon in the browser tab
│   ├── apple-touch-icon.png, icon-192.png, icon-512.png   Home-screen / app icons
│   ├── social-card.png     Preview image for the GitHub repository (Settings → Social preview)
│   ├── hero.webp, hero-600.webp   First slideshow photo (two sizes)
│   ├── slideshow/          Other slideshow photos (each in two sizes: name.webp and name-600.webp)
│   ├── team/               Contact-page photos (120 px)
│   └── branches/           Branches-page photos (400 px)
├── apps-script/
│   ├── Code.gs         ⭐ The Apps Script code that runs inside the Google Sheet (edit it here, not in the sheet)
│   └── README.md       Short notes for the Apps Script
└── .github/workflows/
    └── deploy-apps-script.yml   The GitHub Action that puts Code.gs live in the sheet when it changes
```

> **Important:** `apps-script/Code.gs` is the **master copy**. When it changes on `main`, a GitHub Action
> deploys it to the sheet automatically ([section 9](#automatic-deploys-from-github)). Don't edit the code in the
> Apps Script editor: the next deploy overwrites it.

---

## 4. How the website gets published

1. Every page is just a file in this repository.
2. **GitHub Pages** watches the `main` branch. When anything on `main` changes, it republishes the site automatically.
3. Changes usually appear on www.uhsstem.org within **1–5 minutes**. You can watch progress under the repository's
   **Actions** tab ("pages build and deployment").
4. Browsers keep copies of files for a while. To see your change immediately, **hard refresh**:
   **Ctrl + Shift + R** (Windows/Chromebook) or **Cmd + Shift + R** (Mac).

### The `?v=` numbers (cache busting)

Every page loads the shared files like this:

```html
<link rel="stylesheet" href="style.css?v=2.2">
<script src="script.js?v=2.3" defer></script>
```

The `?v=` number doesn't do anything by itself, but **changing it forces every visitor's browser to download the new
file** instead of using an old saved copy. So:

- **When you edit `style.css` or `script.js`**: bump the number on **every `.html` page**
  (`index.html`, `leaders.html`, `contact.html`, `branches.html`, `about-us.html`), e.g. `v=2.2` → `v=2.3`.
- **When you edit `leaders.css` or `leaders.js`**: bump the number in `leaders.html` only.
- Editing an `.html` file needs no bump.

If you forget, some people will see the old version for a while, or a mix of old and new.

---

## 5. How to make a change

### Option A: In your browser on GitHub (easiest, good for text and names)

1. Open the file on github.com (for example `contact.html`).
2. Click the ✏️ **pencil** (Edit this file).
3. Make your change.
4. Click **Commit changes…**, write a short description (e.g. "Add Jordan to student leaders"), choose
   **Commit directly to the `main` branch**, and confirm.
5. Wait a few minutes and hard refresh the website.

To **upload images**: open the folder (e.g. `images/team`), click **Add file → Upload files**, drag them in, commit.

### Option B: On your computer (better for bigger changes)

1. Install [Git](https://git-scm.com/downloads) and an editor such as [VS Code](https://code.visualstudio.com/).
2. Clone the repository: `git clone https://github.com/natedot/UHS-STEM-Academy.git`
3. **Preview locally** before publishing. In the project folder run:
   ```
   python3 -m http.server 8000
   ```
   then open http://localhost:8000 in your browser. (Opening the `.html` files by double-clicking mostly works too.)
   The Leaders Hub form really submits to the live sheet even from your computer, so use obvious test data and delete it after.
4. When it looks right: `git add -A`, `git commit -m "describe your change"`, `git push`.

### Golden rules

- **Check your change on a phone-sized screen.** Most leaders use phones and school Chromebooks. In Chrome, press
  F12 then the phone icon to preview phone sizes.
- **One change at a time**, and check the live site after each.
- **If you break something**, nothing is lost: every past version is saved. On GitHub open the file → **History**
  to see and copy back an older version, or ask someone to revert the commit.
- **Two people editing at once can collide.** If git says there's a "merge conflict", look for lines like
  `<<<<<<<`, `=======`, `>>>>>>>` in the file. Keep the right version and **delete those marker lines**. Leftover
  markers will show up on the website.

---

## 6. Common tasks (step by step)

### 6.1 Add, change or remove a person on the Contact page

The Contact page (`contact.html`) has three dropdown sections. Each person is a "card" like this:

```html
<div class="contact-card">
    <img src="images/team/FirstLast.webp" alt="First Last" loading="lazy">
    <div>
        <h3>First Last</h3>
        <p>Email: <a href="mailto:lastfir000@student.evergreenps.org">lastfir000<wbr>@student.evergreenps.org</a></p>
        <p>Phone: <a href="tel:+13605551234">(360) 555-1234</a></p>
    </div>
</div>
```

- **To add someone:** copy an existing card inside the right section (`STEM Advisors` or `Student Leaders`), paste it, and change:
  - the photo file name and `alt` text,
  - the name in `<h3>`,
  - the email **twice**: once after `mailto:` and once as the visible text. In the visible text, keep `<wbr>`
    just before the `@`; it lets long emails wrap neatly on phones,
  - the phone **twice**: `tel:+1` followed by the 10 digits with no spaces, then the readable version.
- Advisors show **Location** instead of Phone. Just change that line's text.
- **To remove someone:** delete their whole card, from `<div class="contact-card">` to its matching `</div>`.
  You can also delete their photo from `images/team/`.

**Photos for contact cards:** square-ish, **120 × 120 px**, `.webp` format. To convert and shrink a phone photo,
use https://squoosh.app (free): open the photo, choose **WebP**, resize so the shorter side is 120, quality ~80,
download, and upload to `images/team/`. Name it `FirstLast.webp`. A full-size phone photo here would make the page
much slower to load.

### 6.2 Update School Point People

At the bottom of `contact.html`, each school is a dropdown:

```html
<details class="school-group">
    <summary>Harmony</summary>
    <ul class="point-list">
        <li class="lead"><span>School Point Person</span>Berklie Iverson</li>
        <li><span>K-2 Classroom</span>Selam Gobeze</li>
        <li><span>3-5 Classroom</span>Ani Korutla</li>
    </ul>
</details>
```

- Change names by editing the text after `</span>`.
- `class="lead"` makes the School Point Person bold. Small schools with one person just use
  `<li><span>Point Person</span>Name</li>`.
- Copy a whole `<details>…</details>` block to add a school; delete one to remove a school.

### 6.3 Add or remove a school (everywhere)

A school appears in several places. Update all of them:

1. **Google Sheet:** right-click an existing school tab (or the template tab) → **Duplicate**, then rename it.
   The tab name must match step 2 **exactly**, including capitals and spaces. Rows 1–5 are headers; requests go from row 6 down.
   To remove a school, first run **Archive & Purge** so nothing is lost, then delete its tab.
2. **Leaders Hub dropdown:** in `leaders.js`, edit the `SCHOOLS` list near the top:
   ```js
   const SCHOOLS = [
       ['Sifton', 'Sifton'],
       ['Mill Plain k-2 ', 'Mill Plain K-2'],
       ...
   ];
   ```
   Each line is `['exact tab name', 'what leaders see']`. Then bump `leaders.js?v=` in `leaders.html`.
3. **Contact page:** add or remove the school's point-people dropdown (6.2).
4. **Home page:** add or remove the school in the *Dismissal Information and Session Times* boxes (6.6).
5. **Session Archive name** (only if the tab name is short or odd, like `CV`): add it to `SCHOOL_NAMES` in
   `archive-data.js`, e.g. `'CV': 'Columbia Valley'`, then bump `archive-data.js?v=` in `ideas.html` and `archive.html`.

> ⚠️ `'Mill Plain k-2 '` has a space at the end because the sheet tab is named that way. If you ever rename the tab,
> update the list to match, or requests will create a brand-new tab instead.

### 6.4 Change the leader password

1. Open the Google Sheet → **Extensions → Apps Script**.
2. Click the ⚙️ **Project Settings** (left side) → scroll to **Script Properties**.
3. Edit the value of `FORM_PASSWORD` → **Save**.

That's it: no redeploy needed, and it takes effect immediately. Tell leaders the new password in person or in a
private group chat. **Never** put the password in any file in this repository: the repository is public.

### 6.5 Slideshow photos on the home page

Each photo exists in **two sizes**: phones and Chromebooks download the small one, bigger screens the large one.

1. Prepare the photo with https://squoosh.app → **WebP**, quality ~78:
   - `session-8.webp`: **1000 px wide**
   - `session-8-600.webp`: **600 px wide**
2. **Before uploading, blur or crop out anything with children's names** (table signs, name tags, whiteboards).
   See [Privacy rules](#11-privacy-and-safety-rules).
3. Upload both to `images/slideshow/`.
4. In `index.html`, find the slideshow and copy one of the **non-first** `<img>` lines, changing the numbers:
   ```html
   <img data-src="images/slideshow/session-8.webp" data-srcset="images/slideshow/session-8-600.webp 600w, images/slideshow/session-8.webp 1000w" sizes="(max-width: 950px) 90vw, 560px" alt="Describe the photo" width="1000" height="667">
   ```
   - Use `data-src` / `data-srcset` (not `src`) for every photo **except the first**. That's what lets the page
     download each photo only when it's about to be shown.
   - Set `width`/`height` to the large file's real size.
   - Write a real `alt` description; screen readers read it aloud.
5. The order of the `<img>` lines is the order of the slideshow. The dots and arrows update automatically.

To remove a photo, delete its `<img>` line (and the two files).

### 6.6 Dismissal times / session times

These are the boxes at the bottom of `index.html` under **Dismissal Information and Session Times**
(`<section id="session-times">`). Each box is one time slot:

```html
<div class="time-card">
    <h3>12:30 - 1:30 PM</h3>
    <ul>
        <li>Harmony K-2</li>
        <li>Pioneer</li>
    </ul>
</div>
```

Change the time in `<h3>`, add or remove `<li>` lines for schools, or copy a whole `time-card` for a new time slot.
The schools arrange themselves into two columns automatically.

### 6.7 Calendar events

You **don't** edit the website for events. Add, move or delete them in the club's **Google Calendar**, and both
calendars on the home page (month view + event list) update automatically.

To show a **different** calendar: in Google Calendar → the calendar's **Settings → Integrate calendar**, copy the
embed URL, and in `index.html` replace the URL inside **both** `data-src="…"` attributes in the
`#calendar-section`. Keep `data-src`; the page loads the calendars only when someone scrolls to them.

In dark mode the calendars are made dark by a colour-inverting trick in `style.css` (`--calendar-filter` on `.dark-calendar`), which is why event colours look a bit different there. In light mode they show normally.
On phones only the second calendar (the event list) is shown, because a month grid is too cramped to read on a small screen.

### 6.8 Add or edit experiment ideas

The **Experiment Ideas** page (`ideas.html`, linked from the top of the Leaders Hub) lets leaders filter ideas by
subject, grade and time, search them, and open their videos, instructions and product links. Every idea lives in **`ideas-data.js`**:

```js
{ name: 'Balloon Rockets', subject: 'physics', grade: 'K-2', time: '20', category: 'tried',
  desc: 'Balloons zip along a string like rockets.', materials: 'Balloons, string, straws, tape',
  where: 'Lockers', notes: '',
  links: [{ type: 'instructions', url: 'https://sciencebob.com/make-a-balloon-rocket/' },
          { type: 'product', url: 'https://www.amazon.com/dp/B08M39RSQ5', label: 'Balloons' }] },
```

- **To add an idea:** copy any `{ … },` block inside `IDEAS`, paste it, and change the values. The allowed values
  for `subject`, `grade`, `time` and `category` are listed at the top of the file. Use `''` for anything unknown;
  the page shows it as "Not set yet".
- **After leading an idea, fill in its `time` and `grade`.** Most ideas from Canvas didn't have them, and the
  time/grade filters only become useful once they're filled in.
- Link `type`s: `video`, `instructions`, `pdf`, `product`, `doc`, `picture`, `canvas` (shown as a plainer
  "Canvas page" button, used when there's no outside link). Add `label: '…'` to change a button's text.
- Ice breakers and slide templates go in `ICE_BREAKERS` / `SLIDE_TEMPLATES` at the bottom (`{ name, desc, link }`);
  the "Experiments to Avoid" list is `AVOID`.
- Then bump `ideas-data.js?v=` in `ideas.html` and `archive.html` so everyone sees the update.

**"Done at" dates and the Session Archive fill in by themselves.** Both pages read the Archive tab of the inventory
sheet live, so each month just run **🛠️ Leaders Hub Admin → Archive & Purge Session Data** in the sheet (see
`apps-script/README.md`). Experiments in the archive that match an idea add a run to its card; anything new gets
its own "From past sessions" card until someone writes it up in `ideas-data.js`. If an archived experiment should
count as an existing idea, add its spelling to that idea's `aka: [...]`. For runs that aren't in the Archive tab
(e.g. older years), add `done: [{ date: '2025-11-18', school: 'Pioneer' }]` to the idea. Tab names like `CV` are
turned into full school names by `SCHOOL_NAMES` in `archive-data.js`.

### 6.9 Other small edits

| Change | Where |
|---|---|
| Footer year (`© 2026`) | Bottom of each of the 7 `.html` files |
| Instagram link | Footer of each page (`social-link`) |
| Inventory Spreadsheet button link | `leaders.html`, the `<a … class="btn">Inventory Spreadsheet</a>` |
| Menu links | The `<nav>` near the top of each page. Update **all 5 pages** the same way. The current page's link has `aria-current="page"`, which underlines it red. |
| Show the About Us page | Write its content in `about-us.html`, then add `<li><a href="about-us.html">About Us</a></li>` to the menu on every page |
| Branches page text | `branches.html` (the "Contact: insert / Email: insert" lines still need filling in) |
| Colours | Top of `style.css` (`--primary-red` etc.) |

---

## 7. The Leaders Hub, in depth

### What a leader sees

1. Go to **www.uhsstem.org/leaders.html** → type the password → **Unlock**.
2. Choose a tab:
   - **📦 Materials Request**: pick the school; for each experiment type its name and add materials
     (name, quantity, optional notes/links). **+ Add Material** adds a row; **+ Add Another Experiment** adds a card.
     Pressing **Enter** in a material row also adds a new row (it never submits by accident).
   - **📝 Feedback / Attendance**: pick the school and date (defaults to today), type the full name of everyone who
     helped (**Enter** adds the next name), then the three questions. Optionally tap **📷 Add Photos** (up to 10;
     on phones this offers the camera or photo library). Each photo shows as a preview with an **X** to remove it.
3. **Submit**. A pop-up asks **"Who is submitting this?"**: they type their first and last name (one word isn't
   accepted) and press Submit. Cancel or Esc goes back without sending anything.
4. A green message and a summary of exactly what was sent (including who submitted it) appear; the form clears for the next one.

### What happens behind the scenes

1. `leaders.js` sends the data to the Apps Script's web address (`SCRIPT_URL` in `script.js`)
   as a small message like `{ "action": "processForm", "payload": { …the form… } }`.
2. In the Apps Script, `doPost` reads the `action` and runs the matching function:
   - `verifyPassword`: checks the password (used by the Unlock button),
   - `processForm`: writes materials into the school's tab, from row 6 down,
   - `submitFeedback`: saves any photos to Google Drive, then writes one row into the `Feedback` tab.
3. **Every submission includes the password**, and the script checks it again each time. So nobody can skip the
   lock screen and send data directly.
4. The script replies with `"Success"` or an error message, which the page shows.
5. **Every submission is recorded in the Submission Log** with the submitter's name, IP address and device details
   (see [section 8](#8-the-inventory-google-sheet-and-archive--purge)). Wrong passwords are logged too, and every
   page visit on the website goes in the **Visit Log** (from `script.js`, after the page has loaded). The IP address
   comes from a free lookup service (ipify) that the browser asks; if it's blocked, the logs say "unavailable".
6. **Text that starts with `=`, `+`, `-` or `@` is stored as plain text**, never as a formula, so nobody can
   slip a spreadsheet formula (which could leak data) into the sheet through a form.
7. **Photos are shrunk in the browser before uploading** (to at most 1600 px, JPEG). Phone photos are 3–5 MB each;
   after shrinking they're a few hundred KB, so uploads are quick on school Wi-Fi. Re-saving also removes hidden
   data such as the GPS location where the photo was taken.

### Why the form is built into the website (not embedded from Google)

The Leaders Hub used to show Google's own Apps Script page inside the website. On many devices it appeared as a
**blank box** or said **"Sorry, unable to open the file at this time"**, depending on which Google account the
browser was signed into (school Chromebooks were especially affected). Now the website sends the data **without
any Google sign-in** (`credentials: 'omit'` in `leaders.js`), so it works on every device and loads faster.

**Don't go back to embedding** the Apps Script page with an `<iframe>`. That brings the blank-box problem back.

---

## 8. The inventory Google Sheet and Archive & Purge

### Tabs

| Tab | What it holds |
|---|---|
| **One tab per school** (e.g. `Sifton`, `Mill Plain k-2 `) | Rows 1–5: headers (and a session date typed in cell **D1**). Row 6 down: requests, one material per row: *Timestamp · Experiment · Material · Quantity · Notes*. |
| A **Template** tab (any tab with "Template" in its name) | Blank layout to duplicate for new schools. Ignored by Archive & Purge. |
| **ORDER** | Ignored by Archive & Purge (used by inventory leaders for ordering). |
| **Feedback** | Created automatically the first time feedback is submitted: *Timestamp · School · Session Date · Attendance · # Attended · What Went Well · What Didn't Go Well · How Can We Improve · Photos · Submitted By*. The **Photos** cell is a link such as **📷 4 photo(s)** that opens that session's photo folder. |
| **Archive** | Created automatically by Archive & Purge. Past sessions, neatly grouped. |
| **Submission Log** | Created automatically. One row for every materials request, feedback submission and **wrong password**: *Timestamp · Action · School · Submitted By · Details · IP Address · Device · Screen · Language · Time Zone · Device ID · Browser Info*. **Never cleared** by Archive & Purge; it's the permanent record. |
| **Visit Log** | Created automatically. One row the first time someone opens each page of the website in a browser session (Home, Leaders Hub, Contact, Branches, Experiment Ideas, Session Archive, …): *Timestamp · Page · IP Address · Came From · Device · Screen · Language · Time Zone · Device ID · Browser Info*. Also never cleared. Limited to 20 rows a minute and 1,000 a day so a bot can't flood it. Google Sheets holds about 10 million cells, so if it ever gets huge, delete old rows once a year. |

If someone requests materials for a school that has no tab yet, the script creates a basic tab for it.
It's better to duplicate the template tab yourself first so it has the proper header rows.

Leaders who made a mistake should **comment** on the sheet (the Leaders Hub page links to it); an inventory leader fixes it.

### Session photos (Google Drive)

Photos uploaded with feedback are saved as:

```
(the Drive folder the sheet is in)
└── Leaders Hub Photos/
    ├── 2026-11-06 — Pioneer/
    │   ├── 2026-11-06 — Pioneer 143015-1.jpg
    │   └── ...
    └── 2026-11-06 — Sifton/
```

- The folder is created automatically the first time. Its ID is remembered in the Script Property `PHOTO_FOLDER_ID`.
  If someone deletes the folder, a new one is made on the next upload.
- **Sharing:** share **Leaders Hub Photos** (once) with the leaders and advisors who should see the photos. If the
  sheet sits in a shared folder, the photos folder inherits that folder's sharing automatically.
- Photos are **not** deleted by Archive & Purge; they stay in Drive and the archive keeps the link.

### Archive & Purge (after every session)

When the sheet opens, a menu called **🛠️ Leaders Hub Admin** appears. After a session's materials are packed and
the feedback is in:

1. **🛠️ Leaders Hub Admin → Archive & Purge Session Data**.
2. Confirm **Yes**.
3. Type the session month or date (e.g. `December 2026` or `12/16/2026`). Leave blank to use the current month.
   Avoid names like "Fall Session 1": the website's Session Archive sorts and labels sessions by month.
4. The script:
   - copies every school's materials (rows 6+) and all `Feedback` rows into the **Archive** tab,
   - groups them as **📅 Session → 🏫 School → 🧪 Experiment (materials) / 📝 Feedback (attendance, answers and the photo link)**,
     with **+/-** buttons to expand and collapse,
   - **clears** rows 6+ and cell D1 on every school tab, and clears the Feedback tab (headers stay),
   - shows "Success!".
5. The website's **Session Archive** (`archive.html`) and the **Done at** dates on Experiment Ideas show the new session
   straight away. They only show experiments, materials, dates and attendance counts; names and written feedback stay in the sheet.

> The menu only appears for people with **edit** access to the sheet. If it's missing, reload the sheet.
> The first time someone runs it, Google asks them to authorize the script. Click through **Advanced → Go to …**
> to allow it.

### Renaming or fixing an archived session

Everything on the Session Archive page and the **Done at** dates on Experiment Ideas is read from the Archive tab,
so to fix a name or a date you just **retype it in the Archive tab**. No code changes.

1. Open the **Archive** tab and find the row to fix:
   - a **📅 session** row (dark grey, column A), e.g. `📅 November 2026`,
   - a **🏫 school** row (light grey, column B),
   - a **🧪 experiment** row (column C), or
   - a **📝 Feedback** row (yellow, column C), e.g. `📝 Feedback 11/18/2026`, to fix one school's date.
2. Click the cell, type the new text and press Enter. The 📅 🏫 🧪 📝 markers are optional; the website ignores them.
3. Reload the Session Archive or Experiment Ideas page. The change shows straight away.

Rules for session names:
- **Keep a month and year, or a date, in the name** so the website can sort and date it. All of these work:
  `December 2026`, `Dec. 2026`, `12/5/2026`, `12-5-2026`, `2026-12-05`, `Dec 5, 2026`, `December 5th 2026`,
  `Holiday session (Dec 2026)`. A name with no month, like `Fall 2026`, still shows, but with no date.
- **Where each school's "Done at" date comes from:** its 📝 Feedback row's date, if that's in the **same month** as
  the session name. Otherwise (no feedback, or the session was renamed to another month) the session name's date.
- **Renaming an experiment** to match an idea card's name (or one of its `aka` spellings) moves its run onto that
  card; otherwise it gets its own "From past sessions" card ([6.8](#68-add-or-edit-experiment-ideas)).
- Don't change the **Feedback** row's wording before the date, or the leading word `Feedback`: the script looks for it.

How it updates: the sheet's `onEdit` clears the script's saved copy whenever the Archive tab is edited, and
reloading a web page always asks the sheet again. Moving between pages without reloading reuses the copy from the
last 10 minutes, so reload if a change doesn't show.

---

## 9. The Apps Script (the sheet's code)

### Where it is

Open the inventory Google Sheet → **Extensions → Apps Script**. The project has:

- `Code.gs`: all the server code. The master copy is in this repository at `apps-script/Code.gs`.
- `Index.html`: left over from the old embedded form. Nothing uses it, and it's harmless.
- `appsscript.json`: the project settings (time zone, permissions, web app access). Only visible after
  **⚙️ Project Settings → Show "appsscript.json" manifest file**.

### What's in `Code.gs`

| Function | What it does |
|---|---|
| `doPost(e)` | Entry point for the website's Leaders Hub. Reads `{action, payload}` and calls `verifyPassword`, `processForm`, `submitFeedback`, `logVisit` or `getArchive`. |
| `verifyPassword(payload)` | Returns true/false. Compares with the `FORM_PASSWORD` Script Property; logs wrong guesses. |
| `processForm(data)` | Materials request → rows in the school's tab (never above row 6). |
| `submitFeedback(data)` | Feedback/attendance → saves photos (if any), then one row in the `Feedback` tab. |
| `savePhotos_(…)` | Saves the uploaded photos into `Leaders Hub Photos/<date> — <school>/` and returns the link for the sheet. |
| `setupPhotoFolder()` | Run **once by hand** after setting up (or moving) the script: grants Google Drive permission and creates the photo folder. |
| `logEvent_(…)` | Adds a row to the **Submission Log** tab. |
| `logVisit(payload)` | Adds a row to the **Visit Log** tab when someone opens a page (rate-limited). |
| `clean_(text)` / `fullName_(text)` | Make form text safe for the sheet (length limit, no formulas) / check a first + last name. |
| `getArchive()` | Reads the **Archive** tab for the website's Session Archive and Experiment Ideas pages (experiments, materials, dates and attendance counts only). Cached for an hour. |
| `onEdit(e)` | Clears that cache when someone edits the Archive tab by hand, so the website shows the change right away. |
| `onOpen()` | Adds the **🛠️ Leaders Hub Admin** menu when the sheet opens. |
| `archiveAndPurge()` | The archive routine described above. |
| Helpers ending in `_` | Internal helpers: password check, writing rows, a lock so two submissions at the same moment don't overwrite each other. |

### Deploying a change (very important)

The website talks to a **deployment** of the script, which is a frozen copy. Saving code isn't enough; a new
**version** of that deployment has to be made. This happens automatically:

1. Edit **`apps-script/Code.gs` on GitHub** (or on your computer and push), and commit to `main`.
2. The **Deploy Apps Script** GitHub Action starts by itself. Watch it on the repo's **Actions** tab.
   A **green tick** (about a minute) means the new code is live. A **red ✗** means nothing changed in the sheet:
   open the run to see why, and see [If the automatic deploy fails](#if-the-automatic-deploy-fails).
3. Test the change on the website.

To redeploy without changing anything (e.g. after fixing a secret): **Actions → Deploy Apps Script → Run workflow**.

### Automatic deploys from GitHub

`.github/workflows/deploy-apps-script.yml` uses **clasp**, Google's command-line tool for Apps Script. Each run:

1. logs in to Google with the `CLASPRC_JSON` secret (a login of the sheet owner's account),
2. downloads the live project with `SCRIPT_ID`, so `appsscript.json` and `Index.html` stay exactly as they are,
3. swaps in the new `Code.gs`, uploads the project, and updates the **existing** deployment with a new version,
   so the web address in `SCRIPT_URL` (`script.js`) never changes. The deployment ID is written at the top of the
   workflow file (`DEPLOYMENT_ID`): it's the part of `SCRIPT_URL` between `/s/` and `/exec`.

It refuses to deploy, and changes nothing, if the live project has no file called `Code.gs`, or if
`appsscript.json` doesn't say the web app is open to **Anyone**, so a mistake can't lock leaders out.

**One-time setup** (already done in Dec 2026; redo it when the sheet changes owner, or when the login stops working).
Do all of this signed in as **the Google account that owns the sheet**. Nothing needs installing.

1. **Turn on the Apps Script API:** go to script.google.com/home/usersettings and switch **Google Apps Script API** on.
2. **Make a login file in Google Cloud Shell** (a terminal that runs in your browser):
   - Open **shell.cloud.google.com**. The first time, accept the terms and wait a minute for it to start.
   - Paste this (right-click → Paste) and press Enter, then type `y` if it asks to install:
     ```
     npx @google/clasp login --no-localhost
     ```
   - Open the long `https://accounts.google.com/...` link it prints, pick the sheet owner's account and click **Allow**.
   - The tab ends on a "This site can't be reached" page at `localhost`. **That's expected.** Copy that tab's whole
     web address, paste it back into Cloud Shell and press Enter. It says you're logged in.
   - Download the login file (don't copy it from the terminal: the terminal breaks long lines and the copy won't work):
     ```
     cloudshell download ~/.clasprc.json
     ```
3. **Add two GitHub secrets:** repo → **Settings → Secrets and variables → Actions → New repository secret**:
   - `CLASPRC_JSON`: open the downloaded `.clasprc.json` in Notepad or TextEdit, select all, paste.
   - `SCRIPT_ID`: in the Apps Script editor, **⚙️ Project Settings → IDs → Script ID → Copy**.
4. **Clean up:** delete the downloaded file, and run `rm ~/.clasprc.json` in Cloud Shell.
5. **Test:** **Actions → Deploy Apps Script → Run workflow**, then wait for the green tick.

> 🔒 `.clasprc.json` is a login to the sheet owner's Google account that can change their Apps Script projects.
> Keep it **only** in the GitHub secret: never in a file in this repo, a chat, an email or a document. GitHub hides
> secret values, even from admins. To cut GitHub off (or if the file ever leaks), go to
> myaccount.google.com/permissions and remove **clasp**. That cancels **every** clasp login for that account,
> so then redo step 2 and replace the `CLASPRC_JSON` secret.

### If the automatic deploy fails

Open the failed run on the **Actions** tab and read the red error line.

| Error says | Fix |
|---|---|
| "Add the CLASPRC_JSON and SCRIPT_ID secrets first" | One of the secrets is missing or misspelled (setup step 3). |
| "isn't a whole .clasprc.json file" | The secret was cut off or line-broken. Paste it again from the downloaded file, not from the terminal. |
| "User has not enabled the Apps Script API" | Setup step 1, then wait a few minutes and run it again. |
| `invalid_grant`, "invalid credentials" or another login error | Google ended the login: a password change, someone removed clasp's access, the sheet changed owner, or months without use. Redo step 2 and replace `CLASPRC_JSON`. |
| "Requested entity was not found" or a 404 | `SCRIPT_ID` is wrong, or the login belongs to an account that can't edit the script. |
| "The live project has no file named Code.gs" | Someone renamed the file in the Apps Script editor. Rename it back to `Code`. |
| "doesn't say the web app is open to Anyone" | Do one manual deploy (below) with **Who has access: Anyone**, then run the workflow again. |
| Deployment not found | Someone clicked **New deployment**. Put the new ID in `DEPLOYMENT_ID` in the workflow file and in `SCRIPT_URL` in `script.js`. |

### Deploying by hand (only if the GitHub Action isn't set up or is broken)

Paste the whole of `apps-script/Code.gs` over the `Code.gs` in the Apps Script editor, then:

1. **Save** (Ctrl/Cmd + S).
2. **Deploy → Manage deployments**.
3. Select the active deployment → ✏️ **Edit**.
4. **Version: New version** → **Deploy**.

Settings must stay:
- **Execute as: Me** (the owner): the script writes to the sheet using the owner's permission.
- **Who has access: Anyone**: otherwise leaders on other accounts get errors.

> ❌ **Don't** click **New deployment**: that creates a **new web address**, and the website would keep talking to
> the old one. If you ever must (for example after transferring ownership), copy the new `/exec` URL and paste it
> into `SCRIPT_URL` in `script.js`, then bump `script.js?v=` on every `.html` page.

### Quick health check

On any page of the website, open the browser console (**F12** or **Cmd + Option + J** → Console) and paste:

```js
fetch('PASTE_THE_SCRIPT_URL_HERE', { method: 'POST', credentials: 'omit',
  body: JSON.stringify({ action: 'verifyPassword', payload: 'wrong-password-test' }) })
  .then(r => r.json()).then(console.log, console.error);
```

`{result: false}` means the script is deployed and reachable. An error means the deployment is broken or not
updated. (Chrome may ask you to type `allow pasting` first.) This writes nothing to the sheet.

---

## 10. Design, speed and code conventions

**Look and feel:** dark and light themes, UHS red `#D31145`. Colours are CSS variables at the top of `style.css`
(`--primary-red`, `--dark-bg`, `--darker-bg`, `--card-bg`, `--border`, `--text-strong`, `--silver`, …). Use them instead of typing colours,
or the new thing will look wrong in one of the themes. The dark values are in `:root`, the light ones in `:root[data-theme="light"]`.

**Light / Dark / Auto switch:** the three small buttons under the Instagram link in every footer (built by `script.js`).
The choice is saved in the browser (`uhs-theme` in localStorage); Auto (the default) follows the device setting.
Every page also has a one-line `<script>` in its `<head>` that applies the saved theme before the page is drawn, so it never
flashes the wrong colours. **A new page must copy that `<script>` line and the `theme-color` meta tag from an existing page.**

**Speed (important for school Chromebooks):** the site was tuned to load fast. Please keep it that way:
- **Resize every image before uploading** (sizes above). A single phone photo can be 3–5 MB, heavier than the whole site.
- Slideshow photos after the first use `data-src` so they download only when needed.
- The Google Calendars load only when someone scrolls to them (the slowest part of the site).
- Page-specific code stays in its own files (`leaders.css`/`leaders.js`) so other pages don't download it.
- No frameworks or libraries: plain HTML/CSS/JS. Please don't add jQuery, Bootstrap, etc.

**Phones first:** most visitors use phones. When you change something, check it at phone width (F12 → phone icon) and keep these rules:
- Buttons and links people tap should be at least **44 px** tall/wide.
- Form boxes need **16 px** text on phones, or iPhones zoom in when someone taps them (already set in `leaders.css`).
- Nothing should make the page scroll sideways.
- On phones the header is one compact row with the ☰ menu button; the full-screen menu opens from it.
- The slideshow can be swiped left/right.

**Code conventions:**
- Shared styles → `style.css`; shared behaviour → `script.js`; Leaders Hub only → `leaders.css` / `leaders.js`.
- Leaders Hub buttons use the class `hbtn` (not `btn`) because `btn` is the red link-button style used across the site.
- Prefer CSS classes over `style="…"` attributes so a change in one place updates everywhere.
- Every page has the same `<head>`, header/menu and footer. If you change one, change them all.
- Comment anything non-obvious; the next person will thank you.

- Use CSS for spacing (classes like `intro`, `page-section`, `spaced-heading` in `style.css`), not stacks of `<br>` tags.

**Still to fill in:** the Branches page has "Contact: insert / Email: insert" placeholders and a blank Inventory photo
(`images/branches/Inventory.webp`).

---

## 11. Privacy and safety rules

This is a public website about working with elementary school children. Please follow these every time:

1. **No children's names or identifying details** in photos or text. Blur or crop table signs, name tags and
   whiteboards before uploading (two of the current slideshow photos have blurred name signs for this reason).
   Make sure photos follow the school/district photo-permission rules.
   Photos uploaded through the Leaders Hub stay **private in Google Drive**. Never set the **Leaders Hub Photos**
   folder to "Anyone with the link", and pick public website photos from it only after checking them.
2. **Never put passwords, API keys or private links in this repository.** It's public; anyone can read every
   file and its full history. The leader password lives only in the Apps Script's Script Properties.
3. **Think carefully about personal phone numbers.** The Contact page lists student leaders' cell numbers.
   Each person should agree to that, and consider listing school emails only.
4. **Sheet access:** give *edit* access only to inventory leaders; others can comment.
5. **The Submission Log and Visit Log are for accountability, not tracking.** What's recorded: name (submissions
   only), **IP address**, device/browser (e.g. "Chrome on ChromeOS"), screen size, language, time zone, a random
   **device ID** saved in that browser (to tell whether entries came from the same device), and the browser's full
   description. Every page of the website is logged (each page once per browser session).
   - **About the IP address:** Google Apps Script can't see it, so the browser looks it up from **ipify**
     (api.ipify.org), which means every visitor's IP is sent to that service. Because the browser reports
     it, a determined person can fake or block it, and on school Wi-Fi everyone shares the school's IP. Treat it as
     a clue, not proof. The **device ID** is usually more useful.
   - Only advisors and lead inventory leaders should look at the logs, and only if something goes wrong. Protect
     both tabs (right-click the tab → **Protect sheet**) so others can't edit them.

---

## 12. Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| My change isn't on the website | Wait 5 minutes, check the repo's **Actions** tab for a failed build, then hard refresh (Ctrl/Cmd + Shift + R). Did you commit to **`main`**? |
| Some people see the old styling/behaviour | You edited `style.css`/`script.js` (or `leaders.*`) without bumping `?v=` (section 4). |
| Strange `<<<<<<<` / `>>>>>>>` text on a page | Leftover merge-conflict markers. Delete those lines and keep the right version. |
| Leaders Hub: "Could not reach the spreadsheet" | No internet, or the Apps Script deployment is broken. Run the health check (section 9). |
| Leaders Hub: "Incorrect password" for everyone | Check `FORM_PASSWORD` in Script Properties (no extra spaces). |
| Feedback with photos: "Error saving photos: … authorization …" | The script was given photo support but nobody ran `setupPhotoFolder` once to grant Google Drive permission (section 9). |
| "Please enter your first and last name." | The name pop-up needs at least two words, e.g. "Jordan Smith". |
| Someone submitted something wrong or suspicious | Check the **Submission Log** tab: time, name, school, IP, device and device ID. The same device ID on several rows means the same browser/device; look it up in the **Visit Log** too. Many "Wrong password" rows in a row means someone is guessing. Change the password (6.4). |
| Leaders Hub: an error mentioning `doPost`, or the health check fails | The deployment wasn't updated, or "Who has access" isn't **Anyone**. Redeploy with **New version** (section 9). |
| Requests go to a new, strangely named tab | The school's value in `SCHOOLS` (`leaders.js`) doesn't exactly match the tab name (watch capitals and trailing spaces). |
| Archive & Purge menu missing | Reload the sheet; you need edit access. |
| Archive & Purge missed some rows | Rows above row 6 on a school tab are never archived (they're headers). Make sure the tab has the 5 header rows. |
| Session Archive says "Couldn't reach the inventory sheet", or Experiment Ideas says it couldn't load the archive | Same as the Leaders Hub: the script deployment is broken or wasn't updated with **New version**. Run the health check (section 9). |
| A new month doesn't appear on the Session Archive | Archive & Purge wasn't run, or the session was named something without a month/date (it still shows, under that name). Reload the page. |
| I renamed something in the Archive tab but the website didn't change | Reload the page (moving between pages reuses a 10-minute copy). Check the name still has a month or date ([section 8](#renaming-or-fixing-an-archived-session)). |
| A school's "Done at" date is wrong | Fix the date in that school's **📝 Feedback** row, or the session name ([section 8](#renaming-or-fixing-an-archived-session)). |
| I changed `Code.gs` but the sheet didn't | Check the **Actions** tab for a red ✗ on **Deploy Apps Script** ([If the automatic deploy fails](#if-the-automatic-deploy-fails)). |
| An archived experiment shows as its own new card instead of counting as an existing idea | Add the archive's spelling to that idea's `aka: [...]` in `ideas-data.js` (6.8). |
| A school shows as a short tab name (e.g. `CV`) on the Session Archive | Add it to `SCHOOL_NAMES` in `archive-data.js`. |
| Calendar is blank | Scroll down to it (it loads on scroll). If still blank, the calendar's sharing must be **public** in Google Calendar settings. |
| Website completely down / "domain not found" | The domain may have expired: it's due for renewal **before Sept 2, 2028** on **Porkbun**. Ask **Mr. Kelcey Burris** (account owner) to check and renew. Also check repo → **Settings → Pages** shows `www.uhsstem.org`, and keep the `CNAME` file. |

---

## 13. Handoff checklist

For the outgoing lead, before graduating:

- [ ] **GitHub:** add the next leaders (and ideally a STEM advisor) as repository collaborators, or transfer the
      repository to an account/organization the club will keep (repo → Settings → *Transfer ownership*).
      A transferred repo keeps GitHub Pages working; re-check **Settings → Pages** afterwards.
- [ ] **Domain:** registered on **Porkbun**; the account belongs to **Mr. Kelcey Burris** (see him for login and renewal).
      Make sure the next leaders know the renewal deadline: **before Sept 2, 2028** (see [section 2](#2-accounts-and-access-you-need)).
- [ ] **Google Sheet + Apps Script:** the script currently runs **as the original creator's personal Google account**.
      If that account loses access or is deleted, the Leaders Hub stops working. Transfer ownership of the sheet to a
      long-term account (e.g. an advisor), then from that account: open **Extensions → Apps Script**, re-add the
      `FORM_PASSWORD` Script Property if missing, **Deploy → New deployment** (Web app, Execute as *Me*, Who has
      access *Anyone*), and put the new `/exec` URL into `SCRIPT_URL` in `script.js` (section 9). Run the health check.
- [ ] **Automatic deploys:** the `CLASPRC_JSON` secret is a login of the **sheet owner's** Google account. When the
      sheet changes owner, redo the [one-time setup](#automatic-deploys-from-github) from the new owner's account:
      replace `CLASPRC_JSON` and `SCRIPT_ID` (and `DEPLOYMENT_ID` in the workflow file if a new deployment was made),
      then remove **clasp** at myaccount.google.com/permissions on the old account. Run the workflow to check.
- [ ] **Photos folder:** transfer ownership of the **Leaders Hub Photos** Drive folder along with the sheet. After moving
      the script to a new account, run `setupPhotoFolder` once from that account (section 9) and check the folder's sharing.
- [ ] **Google Calendar:** make sure the next leaders can add events.
- [ ] **Instagram:** pass on the login.
- [ ] **Password:** change `FORM_PASSWORD` for the new year (section 6.4).
- [ ] **Contact page:** update advisors, student leaders and school point people (6.1, 6.2).
- [ ] **Footer year** on every page.
- [ ] Remind the next leaders: **keep the same inventory sheet every year** (never copy it), and run Archive & Purge monthly.

For incoming leaders, in your first week:

- [ ] Get access to the repository, the sheet (edit), the calendar and Instagram.
- [ ] Put the domain renewal (**before Sept 2, 2028**, Porkbun, via Mr. Kelcey Burris) on the club calendar with a reminder a few months early.
- [ ] Make one tiny test edit (e.g. fix a typo) to learn the publish flow.
- [ ] Check the latest **Deploy Apps Script** run on the **Actions** tab has a green tick, or run it by hand.
- [ ] Submit a test request in the Leaders Hub, find it in the sheet, then delete it.
- [ ] Read [Privacy and safety rules](#11-privacy-and-safety-rules).

Good luck, and keep inspiring the next generation of innovators! 🔬
