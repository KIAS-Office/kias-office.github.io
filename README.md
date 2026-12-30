# KIAS website

Bilingual (한국어 / English) website for **KIAS, Korea Immigration & Administrative Services** (행정사합동사무소), planned for `www.adminoffice.kr`.

**Status: template.** The structure, design and both languages are in place. Names, photos, the logo, contact details and most wording are samples, marked `PLACEHOLDER` in the content files.

## See it

- **No install:** open `dist/index.html` (Korean) or `dist/en/index.html` (English) in a browser.
- **Live preview while editing** (needs [Node.js](https://nodejs.org) 20 or newer, nothing else to install):

  ```
  npm run dev
  ```

  Then open <http://localhost:8080>. Saving any file rebuilds the site and reloads the page.

## How it works

One set of templates produces every page in both languages.

```
content/*.js  +  src/  ──  node build.js  ──▶  dist/           Korean   /about.html
                                               dist/en/        English  /en/about.html
```

Each main menu tab is its own HTML page, and each language has its own address. That is deliberate:

- Naver and Google index the Korean and the English pages separately, and each page declares its counterpart (`hreflang`).
- There is no flash of the wrong language, and every page can be read with JavaScript turned off.
- The header, menu and footer exist once, so a change is made in one place.

The language switch in the header leads to the same page, and the same section, in the other language.

## Folder map

| Path | What it holds |
| --- | --- |
| `content/` | **All text**, written once per language: `{ ko: '…', en: '…' }` |
| `src/pages/` | One template per page (shared by both languages) |
| `src/partials/` | Header, footer, photo frame and other shared pieces |
| `src/layouts/base.ejs` | The HTML shell: `<head>`, fonts, meta tags |
| `src/assets/css/` | Styles, joined into one file at build time. Colours and type are in `00-tokens.css` |
| `src/assets/js/main.js` | Menu, dialogs, news filter, form. No libraries |
| `src/assets/img/` | Images. Empty folders are waiting for photos, logos and QR codes |
| `src/static/` | Files copied as-is to the site root (for example `naver…html` verification files, `CNAME`) |
| `build.js` | The site generator. No dependencies |
| `scripts/check.js` | Link and structure checker |
| `dist/` | The generated site. Never edit here: it is rewritten on every build |
| `docs/` | Design notes and the list of material to collect from the firm |

## Editing text

Open the file for the page, change the text inside the quotes, and run `npm run build` (or keep `npm run dev` open).

| File | Page or part |
| --- | --- |
| `content/site.js` | Firm name, address, phone, email, menu, footer, form address, fonts |
| `content/home.js` | Home page headline and section introductions |
| `content/about.js` | 사무소 소개: welcome message, vision, location and directions |
| `content/people.js` | 구성원 소개: 8 leaders, staff, partners |
| `content/services.js` | 업무분야: the 9 services |
| `content/cases.js` | 사례: success cases and videos |
| `content/news.js` | 소식: the four boards and their posts |
| `content/contact.js` | 상담 신청: teams, form labels, consent text |
| `content/legal.js` | 면책공고 and 개인정보처리방침 |

Two typing rules for these files: keep the comma at the end of each line, and if a text contains an apostrophe (`client's`), wrap it in double quotes: `en: "the client's file"`. If a build fails, the message names the file and the line.

Lists drive everything. Add, remove or reorder an entry in `services.js`, `people.js`, `cases.js` or `news.js` and the menus, the home page, the form's service list and the partner diagram follow.

## Adding images

Save the file under the name below and rebuild. No other change is needed: the empty frame is replaced as soon as the file exists. `.jpg`, `.png` and `.webp` all work.

| Image | Save as | Notes |
| --- | --- | --- |
| Leader portraits | `src/assets/img/people/leader-01.jpg` … `leader-08.jpg` | ID-photo ratio 35 × 45 (for example 700 × 900 px). Used on the home page and the people page |
| Staff portraits | `src/assets/img/people/staff-01.jpg` … | Same ratio |
| Partner logos | `src/assets/img/partners/partner-01.png` … | `.svg` or transparent `.png` |
| QR codes | `src/assets/img/qr/online.png`, `offline.png` | Square |
| Video thumbnails | `src/assets/img/cases/video-01.jpg` … | 16 : 9 |
| Logo | `src/assets/img/logo.svg` | Then set `brand.logo: 'img/logo.svg'` in `content/site.js` |
| Browser icon | `src/assets/img/favicon.svg`, `apple-touch-icon.png` (180 × 180) | Currently the sample seal |
| Share image | `src/assets/img/share.png` (1200 × 630) | Shown when a page is shared on KakaoTalk, LINE, etc. |

## Other settings (all in `content/site.js`)

- **Map:** paste the embed address into `contact.mapEmbed` and the share links into `contact.maps`.
- **Consultation form:** set `form.endpoint` to the address that receives the form (for example a Formspree address). While it is empty, the form opens the visitor's mail app with the answers filled in.
- **Videos** (`content/cases.js`): give each video a `youtube` id or a `file`.

## Before launch

1. Replace everything marked `PLACEHOLDER`. `npm run check` lists the files that still contain samples.
2. Have the firm review and finalise the disclaimer, the privacy policy, the consent text on the form and the service descriptions.
3. In `content/site.js` set `indexable: true`. Until then every page asks search engines not to index it.
4. Confirm `url` in `content/site.js` is the live address.
5. Run `npm test` (builds, then checks every link in both languages).

## Deploying

`dist/` is a plain static site. Upload its contents to any web host.

- **Web hosting with FTP** (Cafe24, Gabia, …): run `npm run build`, upload everything inside `dist/`.
- **Netlify, Cloudflare Pages, Vercel:** build command `npm run build`, output folder `dist`.
- **GitHub Pages:** `.github/workflows/deploy.yml` builds and publishes on every push to `main`. Enable it under Settings → Pages → Source: GitHub Actions. For the custom domain, add a file `src/static/CNAME` containing `www.adminoffice.kr`. If the site is served from a sub-path (`user.github.io/repo`), put that full address in `url`.

All links between pages are relative, so the site also works from a sub-folder or straight from disk.

## Fonts

Loaded from the jsDelivr CDN; the list is in `content/site.js` → `fonts`.

- Headings: Noto Serif KR (Korean pages), Source Serif 4 (English pages). The two are sibling designs.
- Text: Pretendard on both.

Pages render immediately in system fonts and switch when the web fonts arrive. To serve the fonts from your own server instead, copy the packages from npm into `src/assets/` and change the addresses in `fonts`.

## Browser support

Current versions of Chrome, Safari, Edge, Firefox and Samsung Internet, on phones, tablets and desktops. The layout is checked from 320 px to 1920 px wide.
