# Kaarkun — Speak your accounts

Voice-first double-entry accounting for Indian small businesses (Tally Prime groups, P&L, Balance Sheet, compliance alerts, Tally XML export).

## Update an existing repo
Repo → Add file → Upload files → drag ALL these files in → Commit. Same-named files are replaced; workflows are unchanged, so the APK build runs automatically after commit.

## Fresh setup
1. New public repo → upload all files (file picker works — everything is at root).
2. Rename `build-apk.yml` to `.github/workflows/build-apk.yml` (edit → add path in filename box) — this triggers the APK build.
3. Optional web version: rename `deploy.yml` to `.github/workflows/deploy.yml`, then Settings → Pages → Source: GitHub Actions.
4. Actions tab → green run → Artifacts → download APK.

## What's inside
- Voucher entry & ledger creation logic per approved spec (follow-up questions, fuzzy ledger match, Tally group mapping)
- Compliance alerts under entries (Income Tax ITA 2025, TDS S.393, GST, Karnataka PT)
- Bank details asked at first start (use your exact Tally ledger names)
- Day Book editing & deletion; ledger alteration (rename/regroup/opening)
- Tally Prime ready XML export (imports into the open company; KK- voucher numbers)


## New in this release
- Hinglish/Kannada voice commands (sharma ko 500 diye / kiraya diya / maal becha / se..mile / udhaar)
- GST on Sales & Purchase vouchers: 5%/18% chips, auto CGST+SGST or IGST split under Duties & Taxes
- Period filters on P&L (from-to) and Balance Sheet / Trial Balance (as-on)
- Outstanding report (receivables/payables, ageing, WhatsApp reminders) & Audit trail
- Multi-company books (Settings -> Company), PIN app lock, Backup & Restore (JSON)
- Day Book: search + type filters; voice read-back of entries; UNDO after save; Manual journal entry
- WhatsApp invoice share on Sales vouchers; Day Book CSV (Excel) export; Import Tally masters XML
- privacy.html (for the Play listing) and build-release.yml (signed .aab via GitHub secrets)

## Seed to Sprout (added December 2026; changed to a request on 27 December 2026)
- See "Seed to Sprout requests" at the end of this file. The first version asked the Claude API for a plan; that is removed. Plans it saved still open under **Earlier plans**.

## Brand (final, December 2026)
- Colours: maroon `#800000` and bright gold `#F5B700` (on dark: cream `#FBF6EF` strokes, gold `#FFCB3D`).
- Logo: the "Clerk's nib" K (maroon stem and leg, gold pen nib as the arm). It lives in the `Logo` component in App.jsx, the favicon in index.html, and `icon.png` / `splash.png` for the phone app.

## Play Store readiness (7 December 2026)
- Publisher: **Shakku Software Solutions**, Ranebennur. Contact: talktoshakku@gmail.com (privacy.html and Settings -> About).
- Capacitor 8, so the Android build targets Android 16 (API level 36), which Google Play requires for new apps. Workflows use Node 22.
- The app keeps clear of the status bar and gesture bar on phones that draw edge to edge.
- privacy.html is now built with the app, so it is published at `/privacy.html` on GitHub Pages.
- build-release.yml gives every run a new version code (the workflow run number).
- Fix (7 Dec 2026): party names are read correctly for "Sharma ko 2000 diye", "Gupta se 5000 mile" and "from Gupta by bank"; nine regression tests added.

## Name change (12 December 2026)
The app is now called **Kaarkun** (earlier Karkoon). Only the name shown to users changed: screens, wake phrase ("Hey Kaarkun", the old spelling is still recognised), export and backup file names, privacy page and store name.
Unchanged on purpose: app ID `com.karkoon.app`, storage key `karkoon:v1` (so existing books stay on the phone), voucher numbers `KK-0001…`, the GitHub repo name and so the privacy page address.

## Live scan (27 December 2026)
- New **Live scan** button on the Speak screen (the old Scan button is now **Photo scan**). Hold a bill to the camera: the app reads it on the phone and opens Confirm entry. No photo is taken or saved, nothing is sent, and no AI key is needed.
- Two readers on the same camera frames: the signed QR on GST e-invoices (bill number, date, amount, both GSTINs) and printed text (GSTIN with check-digit test, bill number, date, total, CGST/SGST/IGST, party name). A value read from text is used only after two frames agree.
- Builds a Purchase voucher on credit ("Bill received") or a Sales voucher on credit ("Bill issued"). For a GST-registered user the tax is posted "As on bill". The party ledger keeps the GSTIN, so the next bill from that party is matched by GSTIN.
- Printed text is read only in the Android app (Google ML Kit, Latin script). Kannada and Devanagari script and handwriting are not read; use Photo scan for those and for cheques. The web version reads e-invoice QR codes only.
- New packages: `@pantrist/capacitor-plugin-ml-kit-text-recognition` (text reader) and `jsqr` (QR reader where the browser has none).
- **Workflows changed**: both build files have a new step "Live scan text reader". Copy the new `build-apk.yml` over `.github/workflows/build-apk.yml` (and the release file likewise), or the APK is built without the reading model set up.
- Tests: 52 logic tests for Live scan, and a browser run with a simulated camera (e-invoice QR and a printed bill read by a real text reader). Not yet tried on a phone.

## Seed to Sprout requests (27 December 2026)
Seed to Sprout no longer asks an AI service. The user sends the idea, with a name and a mobile number, as a request to the publisher. The publisher gets a notification, answers inside Kaarkun (owner mode), and the user gets a notification and reads the answer in the app.

**What changed in the app**
- Sprout tab: request form (idea, State, town, form of organisation, turnover, people, name, mobile number), **My requests** with Sending / Waiting / Answered, the answer with WhatsApp, Copy and Delete. Nothing is sent until **Send request** is tapped.
- Owner mode: Settings -> About -> tap the version line seven times -> **Owner sign-in** (email and password). The Sprout tab then shows the **Requests inbox**; open a request, type the answer, **Send answer**.
- The AI planner code is removed (`AI_MODELS`, the prompt, the API call). The AI key in Settings is now used by Photo scan only.
- Until `firebase-config.js` is filled in, the Sprout tab says "not switched on" and the build carries no Firebase code.

**New files (all in the repo root)**
- `firebase-config.js` - paste the Web app's `firebaseConfig` block here. **Once you have filled it in, leave it out when you upload a later version of the files**, or the blank copy in the zip will switch requests off again.
- `firestore.rules` - who can read and write what. `functions-index.js`, `functions-package.json` - the two notification functions. `firebase.json`, `firebase-deploy.sh` - put the rules and functions on the project.
- `google-services.json` - **you add this one**, from the Firebase console (Android app `com.karkoon.app`). The build workflows copy it into the Android project.
- New packages: `firebase` (v12, loaded only when the feature is used) and `@capacitor/push-notifications`.
- **Workflows changed**: both build files have a new step "Seed to Sprout requests (Firebase)". Copy the new `build-apk.yml` and `build-release.yml` over the ones in `.github/workflows/`. If `firebase-config.js` is filled in and `google-services.json` is missing, the build stops with a message, because such an app would close itself when it tried to register for notifications.

**One-time setup, in your own Google account**
1. console.firebase.google.com -> create a project.
2. Add an **Android app**, package name `com.karkoon.app` -> download `google-services.json` -> upload it to the repo root.
3. Add a **Web app** -> copy the `const firebaseConfig = { ... };` block -> paste it over the line `const firebaseConfig = null;` in `firebase-config.js`.
4. Authentication -> Sign-in method -> switch on **Anonymous** and **Email/Password**.
5. Firestore Database -> Create database -> location **asia-south1 (Mumbai)** -> production mode.
6. Upgrade the project to the **Blaze** plan (functions need it) and set a budget alert.
7. Authentication -> Users -> **Add user**: your owner email and a password you choose. Copy the **User UID** shown in the list.
8. Firestore -> Start collection `admins` -> Document ID = that UID -> add any one field (for example `note` = `owner`). This is what makes the account an owner.
9. Put the rules and functions on the project. In Google Cloud Shell (shell.cloud.google.com), after the files are in GitHub:
   `git clone https://github.com/7899999058/karkoon.git && cd karkoon && bash firebase-deploy.sh YOUR-PROJECT-ID`
10. Run the APK build, install it, send a test request from one phone, sign in as owner on yours.

**Limits to know**
- Notifications work in the Android app only. The web version shows requests and answers without them.
- One person can hold ten requests; they delete an old one to send an eleventh.
- A user who removes the app loses the link to their requests (the sign-in is tied to that install). They can ask by email for deletion; delete from the inbox.
- The small icon on a notification comes from the app icon and may show as a plain shape on some phones. Look at it on your phone; a dedicated notification icon can be added later.
- Not yet added: Firebase App Check, which stops anyone but the real app from sending requests. Worth adding before a wide launch.

**Tests**: 53 logic tests; 75 server tests on the local Firebase emulators (every allow and refuse in `firestore.rules`, and what the two functions send); a two-browser run of the whole flow (49 checks). Real notifications on a phone, and the deploy to a real project, are not tested yet.
