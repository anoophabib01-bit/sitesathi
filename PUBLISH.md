# SiteSathi — Play Store Publishing Guide

How to get the app from this repo into the hands of the house owner.
Two halves: **what you do in Play Console** (only you can), and **what the repo already has** (the signing setup is wired).

---

## 0. One-time: the Google Play Developer account

- Create it at [play.google.com/console](https://play.google.com/console) — **$25 one-time fee** (no recurring charge).
- Review takes ~5–7 days the first time; the account is active while the review runs, you can already create the app listing.
- You'll be asked for a bank account + tax interview (India: GST details if applicable) before your first paid release can process.

---

## 1. The upload keystore (BLOCKED PENDING — see note below)

The repo's release build is wired to sign with **`play-upload-keystore.jks` at the repo root**
(alias `sitesathi-upload`, passwords read from `android/gradle.properties`).
The automatic keystore generation was blocked in this session, so run this once in a terminal at the repo root:

```powershell
# JDK is required (JDK 17 bundled in this repo, or D:\tools\jdk-21)
& "D:\tools\jdk-21.0.13+9\bin\keytool.exe" -genkeypair `
  -keystore play-upload-keystore.jks -storetype PKCS12 `
  -alias sitesathi-upload -keyalg RSA -keysize 4096 -validity 10000 `
  -storepass "Ss-Play-2026!Upload" -keypass "Ss-Play-2026!Upload" `
  -dname "CN=SiteSathi, OU=Mobile, O=SiteSathi, C=IN"
```

**⚠️ Back this file up outside the machine** (password manager / encrypted drive).
If you lose it, you can **never** update the app on Play again — you'd be stuck with the old one forever.
It is already git-ignored (`.gitignore` → `play-upload-keystore.jks`). Do **not** email it or paste it anywhere.

> Rule of thumb: the *upload* key signs every release; Google keeps the matching *app signing key* in their vault.
> You can rotate the upload key later in Play Console → Releases → Key management without breaking installs.

---

## 2. Build the store artifact (AAB, not APK)

```powershell
cd "G:\Site App\sitesathi"
.\build-aab.ps1
```

Pipeline: `npm run build` → `npx cap sync android` → `gradlew assembleRelease`
→ **`android\app\build\outputs\bundle\release\app-release.aab`**

For your own test phone during development, use `.\build-apk.ps1` instead (debug APK, auto-signed).

---

## 3. Play Console: create the app + listing

1. **Create app** — name: `SiteSathi` (app store name), package ID must be **`com.sitesathi.app`** (it's baked into the build; changing the package ID later means a brand-new app). Default language: English. App type: *App*.
2. **Content** — description (see template below), 4+ screenshots (16:9, 1080×1920 or 9:16 phone size, taken from a real device after the first install), app icon (512×512), feature graphic (1024×500).
3. **App ratings** — choose "Everyone" (construction management, no sensitive content).
4. **Target audience** — not directed at kids; no ads; no toy/collectible.
5. **Data safety** — answer the questionnaire with the pre-filled answers in **Section 5**. This is the part Play checks most carefully.

### Short description (80 chars)
```
Manage your construction site: attendance, materials, bills — all on WhatsApp.
```

### Full description (4000 chars max, paste-ready)
```
SiteSathi keeps your home construction running smoothly — even when you're not on site.

YOUR SITE, ON WHATSAPP
No training, no Excel. Your supervisor, storekeeper and workers log everything with a WhatsApp-style chat: attendance, cement deliveries, material requests, shortage alerts. You see it all in real time and approve with one tap.

WHAT YOU GET
• Live Command Center — see the site "breathe": every field event appears the moment it happens
• Attendance & labour bills — daily attendance, weekly labour bills, TDS, and worker payment receipts, generated automatically
• Material & stock control — per-floor stock, delivery challans, shortage detection and vendor tracking
• Cost tracking — BOQ-based budgets, cost vs. plan, client invoices and statutory (PF) reminders
• Daily photo reports — GPS + timestamp photo capture, weekly reports you can forward to your client
• Works offline — on-site, connectivity is rare. Everything syncs when you're back online.

WHO IT'S FOR
Home owners and small builders (30×40 to 60×40 plots, multi-storey homes) managing masons, carpenters, plumbers and material vendors.

8 languages. No per-worker cost — pricing is per company.
```

---

## 4. Publishing a release

1. Play Console → **Release** → *Production* → **Create production release**
2. Upload `app-release.aab`
3. Bump **versionCode** for every future release (bump it in `android/app/build.gradle` `defaultConfig`, or let Play suggest a higher one — it *must* be higher than the last).
4. Add release notes: "SiteSathi launch — live site dashboard, attendance & material tracking, labour bills on WhatsApp."
5. **Staged rollout**: start at 10–20% for 2–3 days, watch the Play *Vitals* + *Crash* screens, then roll out to 100%.
6. First manual review: ~72 h. After that, updates are usually auto-approved.

### After launch
- **Support email** must be real and monitored (set it in App content → *Contact information*).
- **Testers**: invite your family/friends as external testers (up to 20,000 free) via *Release → Testing → Open testing* before public rollout — they'll also be your crash-report audience.
- **Play App Signing is already enabled** by default on new apps — confirm under *Release → Signing* that the Google-managed key is active; that's why you can rotate your upload key later.

---

## 5. Data safety questionnaire (pre-filled answers for this app)

Data the app collects / uses:

| Data | Purpose | Collected? | Shared? |
|---|---|---|---|
| Account info (phone number, OTP) | Account creation and authentication | ✅ | No third parties |
| Phone number | Identifying team members for WhatsApp flows | ✅ | No |
| Location (approx. GPS from photos) | Tagging site photos | ✅ | No |
| Photos (site & challan photos) | Progress tracking & delivery records | ✅ | No (only stored in your own backend) |
| Text messages / commands | Logging attendance, deliveries, material requests | ✅ | No |
| Financial / payment info (labour bill totals) | Generating bills & receipts | ✅ | No |
| App info & performance (crash logs) | Improving the app | ✅ | No |
| Contacts | — | ❌ Not collected | — |
| Device ID | — | ❌ Not collected | — |

- **Sensitive personal data**: "we don't collect".
- **Security**: "data is encrypted in transit (HTTPS/TLS)". You *can* claim at-rest encryption only if Supabase enforces it (it does by default for storage) — "data is encrypted while in transit; stored securely".
- **User rights**: state you allow account deletion + data access on request (build a small export/delete flow before launch if you want the "yes, we delete on request" answers — or answer "no" honestly for v1 and add it in v1.1).
- **Third-party sharing**: none, except "we use a cloud data service (Supabase) to store site records" — that's a service provider, list it under *services* if Play asks.

---

## 6. Push notifications (optional, later)

The Android manifest already looks for `google-services.json` and skips FCM if absent
(release builds currently work without it). To enable native push (owner gets a notification
even when the app is closed):

1. Create a Firebase project, add an Android app `com.sitesathi.app`, download `google-services.json`
2. Drop it into `android/app/google-services.json`
3. Add `com.google.firebase:firebase-messaging` + the Capacitor Firebase plugin — that's a separate feature, not needed for launch.

---

## Quick checklist

- [ ] Google Play Developer account ($25) created
- [ ] `play-upload-keystore.jks` generated + backed up **outside this machine**
- [ ] `.\build-aab.ps1` produced `app-release.aab`
- [ ] Privacy policy URL live (host it on a page on your website; link it in App content)
- [ ] Support email set up
- [ ] App created in Play Console with package ID `com.sitesathi.app`
- [ ] Data safety questionnaire answered (Section 5)
- [ ] 4 screenshots + icon + feature graphic uploaded
- [ ] Release uploaded, staged 10%, then 100%
- [ ] v1.1 planned: account data export/delete flow (unlocks honest "yes" on user-rights questions)
