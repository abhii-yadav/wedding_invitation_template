# Wedding Invitation Template

An animated, single-page digital wedding invitation in **Marathi, Hindi and English**.
Built with React 19, Vite, Tailwind CSS v4 and i18next. No backend, no API keys.

> All names, dates, venue details and phone numbers in this package are **demo data**.

---

## 1. Quick start

```bash
npm install
npm run dev       # local preview
npm run build     # production build -> /dist
npm run preview   # serve the production build
npm run lint      # ESLint
```

### Deploy free on GitHub Pages

1. Push this project to a GitHub repo (branch `main`).
2. In the repo go to **Settings > Pages > Build and deployment > Source** and choose **GitHub Actions**.
3. Every push to `main` now builds and publishes automatically (`.github/workflows/deploy.yml`). Watch progress in the **Actions** tab.
4. Your site is live at `https://<username>.github.io/<repo-name>/`.

`vite.config.js` uses a relative `base`, so no path changes are needed. For a custom domain, add it under Settings > Pages.

## 2. Customising for a new wedding (checklist)

| What to change | Where |
|---|---|
| Wedding date/time (countdown), contact-expiry date, calendar button, map address, footer credit link | `src/config.js` |
| Couple names, date/time text on the first screens | `src/locales/<Language>/hero.json`, `intro.json` |
| Parents, native places, wedding block | `family.json` |
| Muhurat paragraph and labels | `muhurt.json` |
| Venue name, address, landmark | `venue.json` (+ `venueAddress` in `config.js`) |
| Organizers and phone numbers (`+91XXXXXXXXXX`) | `contact.json` |
| Studio / developer name in footer, and its link (`credit.url`) | `footer.json`, `src/config.js` |
| Downloadable invitation card | replace `src/assets/invitation.jpeg` |
| Background music | replace `src/assets/ramayana.mp3` (use a track you are licensed to use) |
| Colours, fonts, shadows | `@theme` block in `src/index.css` |

Every JSON file exists in three folders (`English`, `Marathi`, `Hindi`) with identical keys. Update all three.

## 3. Project structure

```
index.html              page shell (title, favicon, root div)
vite.config.js          Vite + React + Tailwind plugins
eslint.config.js        lint rules
public/favicon.svg      Ganesh emblem favicon
src/
  main.jsx              React entry, loads CSS + i18n
  App.jsx               page composition (see section 5.1)
  config.js             per-wedding settings (see 5.2)
  i18n.js               i18next setup, loads all locale JSON
  index.css             design system: palette, fonts, textures, buttons, motion
  assets/               ganesh.png, intro-devotional.png, invitation.jpeg, ramayana.mp3
  locales/{English,Marathi,Hindi}/*.json
  components/
    IntroAnimation.jsx  BackgroundMusic.jsx  AutoScroll.jsx  BackgroundAnimation.jsx
    HeroSection.jsx  FamilySection.jsx  MuhurtSection.jsx  VenueSection.jsx
    LittleOnesSection.jsx  ContactSection.jsx  Footer.jsx
    ui/        OrnateFrame, SectionHeading, JourneyThread, text.js
    ornaments/ decor.jsx (illustrations), icons.jsx (icon set)
```

## 4. How the pieces talk to each other

Two window events and one flag coordinate the opening sequence:

- `wedding-start` is fired when the visitor presses **ENTER**. Music starts playing and the hero arch begins to open.
- `wedding-intro-complete` is fired once the intro has fully faded and been removed. Auto-scroll starts shortly after.
- `window.__weddingIntroComplete = true` is set at the same moment, so components that mount late still know the intro is over.
- `JourneyThread` fires a synthetic `wheel` event when a chapter icon is clicked, so auto-scroll pauses while the visitor navigates.

## 5. Modules

### 5.1 App shell (`main.jsx`, `App.jsx`)
Mounts React in strict mode, imports the design system and i18n, and stacks the page. Order of layers:
`IntroAnimation` > `BackgroundMusic` (music + language picker) > `AutoScroll` > `BackgroundAnimation` > `JourneyThread`, then the content: Hero, Family, Muhurt, Venue, LittleOnes, Contact, Footer.

### 5.2 Settings (`config.js`)
Single place for values that are not translated text:
`wedding` (countdown target), `contactExpiry`, `calendar` (title, details, location, UTC start/end), `venueAddress` (map and directions), `credit.url` (footer link, hidden when empty). Helpers `weddingDateTime()` and `contactExpiryDateTime()` return `Date` objects. Months are 0-based.

### 5.3 Internationalisation (`i18n.js`, `locales/`)
- Languages: `mr` (default and fallback), `hi`, `en`.
- One namespace per section: `navbar` (chapter labels used by JourneyThread), `hero`, `family`, `muhurt`, `venue`, `littleOnes`, `contact`, `footer`, `intro`.
- `<html lang>` is kept in sync with the active language.
- `ui/text.js` exports `tidy()`, which turns the Marathi `||` pair into the proper danda mark.
- Digits are shown in Devanagari numerals for Marathi/Hindi in the countdown and phone numbers.

### 5.4 Intro screen (`IntroAnimation.jsx`)
Full-screen devotional artwork with the couple's names, date and an ENTER button (separate mobile and desktop layouts). While visible it locks page scrolling. On ENTER it dispatches `wedding-start`, fades and zooms out over `FADE_DURATION` (2.5 s), then removes itself and dispatches `wedding-intro-complete`.

### 5.5 Hero (`HeroSection.jsx`)
Toran with swaying bells, Ganesh image inside an arch, deity blessings, couple names, date and time, and the bottom shloka. The arch "opens" (CSS classes `hero-pending` to `hero-revealed`) when the intro starts dissolving.

### 5.6 Family (`FamilySection.jsx`)
Groom's side and bride's side cards (name, parents, native place/address, blessing) around a central wedding card with mantra, date, time and a quote. Uses `OrnateFrame` and the monogram ornament.

### 5.7 Muhurat and countdown (`MuhurtSection.jsx`)
Muhurat text, date/day/time tiles, and a live countdown (days, hours, minutes, seconds) to `config.wedding`. Includes an **Add to Google Calendar** button built from `config.calendar`. After the wedding time passes, the countdown is replaced by a congratulation message.

### 5.8 Venue (`VenueSection.jsx`)
Ceremony card, venue name/address/landmark, an embedded Google Map and a **Get Directions** link, both generated from `config.venueAddress`. The embed needs an internet connection.

### 5.9 Little Ones (`LittleOnesSection.jsx`)
A playful invitation message from the children of the family, with a garland ornament and a closing applause line.

### 5.10 Contact (`ContactSection.jsx`)
Four organizer cards with tap-to-call (`tel:`) links, and a **Download Invitation Card** button that saves `src/assets/invitation.jpeg`. Phone numbers are replaced by `+xx XXXXXXXXXX` once `config.contactExpiry` has passed.

### 5.11 Footer (`Footer.jsx`)
Studio/developer credit. The link is shown only when `config.credit.url` is not empty.

### 5.12 Music and language picker (`BackgroundMusic.jsx`)
- Looping audio (volume 0.7) that starts on ENTER, with a floating play/pause button that appears after the intro.
- A language dropdown (Marathi, Hindi, English). Closes on outside tap or Escape. The choice is saved to `localStorage` (`i18nextLng`) when storage is available.

### 5.13 Auto-scroll (`AutoScroll.jsx`)
After the intro, the page scrolls slowly (40 px/s), pauses at the bottom, rewinds to the top, switches to the **next language** (Marathi, Hindi, English, then repeat) and starts again. Any touch, wheel, key press or scrollbar drag pauses it, and it resumes 500 ms after the visitor stops. Timings are constants at the top of the file.

### 5.14 Background (`BackgroundAnimation.jsx`)
Fixed silk-textured layer with a pulsing lamp-light glow, vignette and 20 falling petals in festive colours (`petal-fall` keyframes in `index.css`).

### 5.15 Journey thread (`ui/JourneyThread.jsx`)
A gold progress line across the top of the screen, plus (large screens) a right-edge trail of six chapter icons that highlights the current chapter and scrolls to it on click. Labels come from the `navbar` namespace (`menu.*`).

### 5.16 Shared UI and ornaments
- `ui/OrnateFrame.jsx`: gilded double-border card, `tone="light" | "dark"`.
- `ui/SectionHeading.jsx`: icon + title + subtitle with divider.
- `ornaments/decor.jsx`: Lotus, Mandala, Toran, Divider, CornerFlourish, ScallopEdge, Monogram.
- `ornaments/icons.jsx`: line-icon set (rings, calendar, clock, pin, compass, phone, heart, crown, lotus, kalash, diya, sparkle, garland, music, chevron, invitation).

### 5.17 Design system (`index.css`)
- **Fonts** (self-hosted through `@fontsource`, no external font requests): Rozha One (headings), Tiro Devanagari Marathi (Devanagari body), Cormorant Garamond (body), Great Vibes (script).
- **Palette**: ivory, cream, kumkum (maroon), oxblood, gold / gold-light / gold-deep, rose, marigold, ink.
- **Utilities**: `bg-silk`, `bg-jali`, `text-gilt`, `bg-gilt`, `gilt-rule`, `btn-gold`, `btn-kumkum`.
- **Motion**: swing, lotus-float, sparkle, rotate, heartbeat, halo, hero reveal. All animations are disabled under `prefers-reduced-motion`.

## 6. Dependencies

| Package | Used for |
|---|---|
| react, react-dom | UI |
| i18next, react-i18next | translations |
| tailwindcss, @tailwindcss/vite | styling |
| @fontsource/rozha-one, tiro-devanagari-marathi, cormorant-garamond, great-vibes | self-hosted fonts |
| vite, @vitejs/plugin-react | build and dev server |
| eslint and plugins, globals, @eslint/js | linting |

## 7. Good to know

- The Google Maps embed and the Calendar link need internet access; everything else works offline.
- The congratulation text shown after the wedding time has passed has built-in Marathi fallback wording in `MuhurtSection.jsx` (it is not in the locale JSON).
- The demo phone numbers (`+9199999000xx`) are fake.
- The background music file is not royalty-checked. Replace it if you need a licensed track.
