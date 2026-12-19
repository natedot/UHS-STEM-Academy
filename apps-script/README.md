# Leaders Hub (Google Apps Script)

Server side of the Leaders Hub. It runs in the Apps Script project attached to the inventory Google
Sheet, not on this website.

The form itself lives on the website (`leaders.html`, `leaders.js`, `leaders.css`). It sends each
request to this script's `doPost` without a Google sign-in, so the Google account a device is signed
into can't block it (embedding Google's page did, which caused blank boxes).

- `Code.gs` – `doPost` entry point, password check, materials requests, feedback/attendance (with photos), Archive & Purge menu,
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

`.github/workflows/deploy-apps-script.yml` puts `Code.gs` live whenever it changes on `main`: it downloads the
sheet's current Apps Script project, swaps in the new `Code.gs` (the manifest and any other files stay as they are),
uploads it and updates the existing deployment with a new version, so the web address doesn't change. Watch it on
the repo's **Actions** tab (green tick = live). You can also run it by hand there: **Deploy Apps Script → Run workflow**.

It won't deploy if the live project has no `Code.gs` or the web app isn't set to **Who has access: Anyone**.

### One-time setup

1. **Turn on the Apps Script API** at script.google.com/home/usersettings, signed in as the sheet's owner.
2. **Make a login file** in Google Cloud Shell (shell.cloud.google.com, signed in as the sheet's owner):
   - Run `npx @google/clasp login --no-localhost`, open the link it prints, choose the sheet's owner and click **Allow**.
   - The tab ends on a "can't be reached" `localhost` page. Copy that whole address and paste it back into Cloud Shell.
   - Run `cloudshell download ~/.clasprc.json` and open the downloaded file in Notepad or TextEdit.
3. **Add two secrets** on GitHub: the repo's **Settings → Secrets and variables → Actions → New repository secret**:
   - `CLASPRC_JSON`: the whole contents of that file.
   - `SCRIPT_ID`: in the Apps Script editor, **⚙️ Project Settings → IDs → Script ID**.
4. **Clean up:** delete the downloaded file, and run `rm ~/.clasprc.json` in Cloud Shell.
5. **Test it:** **Actions → Deploy Apps Script → Run workflow**.

The login file lets GitHub change your Apps Script projects. Keep it only in the GitHub secret, never in a file in
this repo, an email or a chat. To cut GitHub off, remove **clasp** at myaccount.google.com/permissions.

### If it fails

- **"User has not enabled the Apps Script API"**: do step 1, wait a few minutes, then run it again.
- **"invalid_grant"** or another login error: Google ended the login (this happens after a password change, after
  removing clasp's access, or after months unused). Redo step 2 and replace the `CLASPRC_JSON` secret.
- **"isn't a whole .clasprc.json file"**: the secret was cut or line-broken while copying. Copy it again from the
  downloaded file, not from the terminal.
- **Deployment not found**: someone used **New deployment**. Put the new ID (between `/s/` and `/exec` in the
  web app URL) in `DEPLOYMENT_ID` at the top of the workflow file, and in `SCRIPT_URL` in `script.js`.

## Updating the live form

If the GitHub Action is set up, skip this: it does these steps for you.

1. Paste the changed file(s) into the Apps Script editor (Extensions → Apps Script from the sheet) and save.
2. **Deploy → Manage deployments → ✏️ → Version: New version → Deploy.**
   Don't use "New deployment": that creates a new URL and the website would still point at the old one.
3. Keep **Who has access** set to **Anyone**, or the form shows up blank on some devices.

The password is stored in **Project Settings → Script Properties → `FORM_PASSWORD`**, never in this code.

Session photos from the feedback form are saved to a **Leaders Hub Photos** Google Drive folder next to the sheet
(its ID is kept in the Script Property `PHOTO_FOLDER_ID`). After adding or moving this script, run the function
**`setupPhotoFolder`** once from the editor (choose it in the toolbar's function menu → **Run** → allow access)
so the script is allowed to use Google Drive.
