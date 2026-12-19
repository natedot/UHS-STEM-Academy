# Leaders Hub (Google Apps Script)

Server side of the Leaders Hub. It runs in the Apps Script project attached to the inventory Google
Sheet, not on this website.

The form itself lives on the website (`leaders.html`, `leaders.js`, `leaders.css`). It sends each
request to this script's `doPost` without a Google sign-in, so the Google account a device is signed
into can't block it (embedding Google's page did, which caused blank boxes).

- `Code.gs` – the master copy (edit it here, not in the Apps Script editor): `doPost` entry point, password check, materials requests, feedback/attendance (with photos), Archive & Purge menu,
  and `getArchive`, which the website's Session Archive and Experiment Ideas pages read

## Monthly: archive the session

After each month's sessions, open the sheet and choose **🛠️ Leaders Hub Admin → Archive & Purge Session Data**.
Leave the name blank (it defaults to the month, e.g. "December 2026") or type a month or date.
It also clears the inventory highlighting (the green/orange fill) from row 6 down on every school tab,
so the next month's requests start uncolored. The headers in rows 1-5 keep their formatting.
That's all: the website's **Session Archive** page (`archive.html`) and the **Done at** dates on the Experiment
Ideas cards read the Archive tab directly, so the new session shows up straight away.

- Experiments that don't match an idea card get a card of their own ("From past sessions"). To link one to an
  existing card instead, add the archive's spelling to that idea's `aka` list in `ideas-data.js`.
- Only experiments, materials, dates and attendance counts go to the website. Attendance names and written
  feedback stay in the sheet.
- **Renaming:** you can rename a session (the 📅 row), a school (🏫) or an experiment (🧪) right in the Archive tab, and
  the Session Archive page and the "Done at" dates update. Reload the web page to see it. Keep a month + year or a date
  in session names ("December 2026", "12/5/2026", "Dec 5, 2026") so the website can date them. A school's date comes from
  its 📝 Feedback row if that's in the same month as the session; otherwise the session name's date is used.
- The website keeps a copy for up to an hour; archiving or editing the Archive tab clears it.

## Automatic deploys from GitHub

`Code.gs` in this folder is the master copy. When it changes on `main`, the **Deploy Apps Script** GitHub Action
(`.github/workflows/deploy-apps-script.yml`) puts it live in the sheet and updates the existing deployment, so the
web address doesn't change. Setup, secrets and what to do when it fails: main README →
[Automatic deploys from GitHub](../README.md#automatic-deploys-from-github).

## Updating the live form by hand

Only needed if the GitHub Action isn't working.

1. Paste the changed file(s) into the Apps Script editor (Extensions → Apps Script from the sheet) and save.
2. **Deploy → Manage deployments → ✏️ → Version: New version → Deploy.**
   Don't use "New deployment": that creates a new URL and the website would still point at the old one.
3. Keep **Who has access** set to **Anyone**, or the form shows up blank on some devices.

The password is stored in **Project Settings → Script Properties → `FORM_PASSWORD`**, never in this code.

Session photos from the feedback form are saved to a **Leaders Hub Photos** Google Drive folder next to the sheet
(its ID is kept in the Script Property `PHOTO_FOLDER_ID`). After adding or moving this script, run the function
**`setupPhotoFolder`** once from the editor (choose it in the toolbar's function menu → **Run** → allow access)
so the script is allowed to use Google Drive.
