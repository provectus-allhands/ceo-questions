# Questions to CEO

An anonymous question form for All-Hands (17 December 2026). No sign-in for people asking; organisers read everything on `admin.html` after signing in with Google.

- `index.html` – the public form. Each visitor gets an invisible anonymous Firebase session, so they can see and remove their own questions on that browser.
- `admin.html` – organisers' list with topic filters and CSV download.
- `config.js` – Firebase web config (fill this in).
- `firestore.rules` – who can read and write.

## Setup (about 5 minutes)

1. Go to https://console.firebase.google.com → **Add project** (Google Analytics not needed).
2. **Build → Firestore Database → Create database** → Production mode → pick a region (e.g. `eur3`).
3. **Firestore → Rules**: paste the contents of `firestore.rules`, replace `ORGANISER_EMAIL@provectus.com` with the organisers' addresses, **Publish**.
4. **Build → Authentication → Get started**, then under **Sign-in method** enable **Anonymous** and **Google**.
5. **Authentication → Settings → Authorized domains → Add domain**: `dkutova-prog.github.io`.
6. **Project settings (gear) → Your apps → Web (`</>`)** → register an app → copy `apiKey`, `authDomain`, `projectId`, `appId` into `config.js`, commit.

The web config is not a secret; access is controlled by the rules.

## Limits worth knowing

Anyone with the link can submit. The rules cap length and fields; for stronger spam protection turn on Firebase App Check with reCAPTCHA.
