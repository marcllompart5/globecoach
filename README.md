# Globecoach

Static website for Globecoach (guides, GlobeCoach Academy, clubs). No build step and no server: plain HTML, CSS and JS, ready for GitHub Pages.

```
index.html          page markup
css/style.css       styles (light/dark, ES/EN)
js/app.js           reader, quiz, forms, course login
config.js           payment link, price, form endpoint  <- edit here
data/content.json   playbooks + course outline (public)
data/course.enc.json  Academy chapters, AES-256-GCM encrypted
data/access.json    one wrapped key per student (no emails, no passwords)
pdf/                free playbooks (ES/EN)
tools/access.py     private tool to add / remove students
private/            NOT in git: keys.json (course key + student passwords)
```

## Add a student after a payment
```
python3 tools/access.py add buyer@email.com     # prints the password to send them
git add data/access.json && git commit -m "Add student" && git push
```
Live in about a minute. `remove EMAIL` revokes access; `list` shows students and passwords.
**Back up `private/keys.json`**: without it nobody can be added and the course cannot be re-encrypted.

## Settings (`config.js`)
- `payUrl`: Ziina / Stripe payment link for the "Buy" button (empty = waitlist button).
- `formEndpoint`: URL of a form service (Formspree, Web3Forms...) so the contact forms deliver to your email. Empty: the visitor gets a message to copy and send on Instagram.

## Security note
Course chapters are encrypted in the browser with a key unlocked by each student's email + password (PBKDF2-SHA256, 250k iterations). The encrypted file is public: use long generated passwords (the tool does) and don't reuse them. It is access control for a pilot, not DRM: a paying student can copy what they read.

## Publish
Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
