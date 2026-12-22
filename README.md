# Al-Data Artist · Portfolio of Alshaimaa Abdelghany

A static portfolio site in plain HTML, CSS and vanilla JavaScript. There is no framework, no build step and no npm.
Live at **https://alshaimaa-abdelghany.github.io**.

You can open `index.html` straight from your computer to preview it.

---

## Folder structure

```
index.html                   Home page: Hero, About, Quests, Side Quests, Proof, Contact
quest-ai-agents.html         Quest I   · The Atlas Agent (chapters)
quest-research.html          Quest II  · The Explainable AI Thesis (chapters)
quest-dashboards.html        Quest III · The Dashboard Realm (galleries)
quest-automation.html        Quest IV  · The Automation Forge (project cards)
quest-market-research.html   Quest V   · The Webcomics Expedition (chapters)
css/style.css                The one shared stylesheet (colours are at the top)
js/main.js                   Menu, smooth scroll, fade-in, count-up stats, lightbox
images/favicon.svg           Gold compass-star favicon
images/about/profile.jpg     Your photo (hero, About section and link previews)
images/quests/...            Project images, one folder per quest
files/                       Put your CV here as Alshaimaa-Abdelghany-CV.pdf
```

Every path is relative (for example `images/about/profile.jpg`), so the site works on GitHub Pages and from your disk.
File names are **case-sensitive** on GitHub Pages. `Profile.JPG` and `profile.jpg` are different files.

---

## Before you publish: two placeholders

1. **LinkedIn.** Search all `.html` files for `LINKEDIN_URL_HERE` and replace it with your profile URL. It appears 7 times: twice in `index.html` and once in each quest page's footer.
   In VS Code, use *Edit → Replace in Files*.
2. **CV.** Copy your PDF to `files/Alshaimaa-Abdelghany-CV.pdf`, using that exact name.

---

## How to update text

Open the page in any text editor (VS Code, Notepad++, even Notepad) and change the words between the tags.

| What to change | Where |
|---|---|
| Name, headline, intro line | `index.html`, section `id="home"` |
| Count-up stats | `index.html`, the `data-target` attributes. Example: `data-target="380" data-suffix="+"`. Change both the attribute and the visible text. |
| About text, traits, hobbies | `index.html`, section `id="about"` |
| Quest cards on the home page | `index.html`, section `id="quests"`, one `<article class="quest-card">` each |
| Side quests | `index.html`, section `id="side-quests"` |
| Certifications, education, testimonials, skills | `index.html`, section `id="proof"` |
| Email, LinkedIn and CV buttons | `index.html`, section `id="contact"`, plus the footer on every page |
| Chapters of a quest | The quest page, `<ol class="timeline">`, one `<li class="chapter">` per chapter |

Keep paragraphs to 2–3 lines and prefer bullet points.

---

## How to add images

1. Save the image (JPG or PNG, ideally under 300 KB and about 1600–1900 px wide) in the right folder, for example
   `images/quests/dashboards/english-18.jpg`.
2. Copy an existing gallery item in `quest-dashboards.html` and change its path and text:

```html
<li><a class="zoom" href="images/quests/dashboards/english-18.jpg" data-caption="Short caption shown in the lightbox" aria-label="Enlarge image: What the image shows">
  <img src="images/quests/dashboards/english-18.jpg" alt="What the image shows" width="1872" height="1324" loading="lazy" decoding="async">
</a></li>
```

* Any `<a class="zoom">` opens in the lightbox. It has next and previous arrows, keyboard arrows, swipe on phones, and Esc to close.
* Images inside the same `data-gallery="..."` block are browsed together.
* Always write a meaningful `alt` text. Keep `loading="lazy"` on every image except the hero photo.
* Set `width` and `height` to the image's real pixel size so the page doesn't jump while loading.

To add a picture to a chapter, put a `<div class="chapter-media">` with a `<figure>` inside the chapter's `<article>`, and add `has-media` to the article's class. Copy any chapter in `quest-market-research.html` as a template.

---

## How to add a new quest

1. Copy a quest page (e.g. `quest-automation.html`) to a new name such as `quest-new.html`.
2. Change its `<title>`, the meta description, the `og:` tags, the hero text and the content.
3. Add a card to the quest grid in `index.html`.
4. Update the **Next quest →** link at the bottom of the quest page that comes before it.

---

## Colours and fonts

All colours are CSS variables at the top of `css/style.css` (`:root { ... }`), for example `--gold`, `--teal` and `--night-800`.
The current pairs pass WCAG AA contrast. If you change a colour, re-check contrast with a tool such as webaim.org/resources/contrastchecker.

The fonts are *Cinzel* for main headings and *Inter* for body text, both from Google Fonts. They are linked in the `<head>` of every page.

---

## Publishing on GitHub Pages

1. Create a public repository named exactly **`alshaimaa-abdelghany.github.io`** under the GitHub account `alshaimaa-abdelghany`.
2. Upload everything in this folder to the root of the repository. `index.html` must be at the top level.
3. In the repository, go to *Settings → Pages*. Set Source to *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. After a minute or two the site is live at https://alshaimaa-abdelghany.github.io.

Link previews on LinkedIn and WhatsApp use the `og:` tags in each page's `<head>`. These tags point to the full
`https://alshaimaa-abdelghany.github.io/...` address because preview crawlers don't accept relative paths.
If the site address ever changes, update those tags too.

---

## A note on the market-research images

Several slides in `images/quests/market-research/` contain a different slide from what their names suggest.
The Quest V page places each slide by **what it shows**, not by its file name:

| File | What it actually shows | Used in |
|---|---|---|
| `webcomics-egypt-prospects.jpg` | "Analysis of Asia leaders" title slide | Chapter IV |
| `webcomics-asia-leaders.jpg` | Top genres in Webtoon | Chapter IV |
| `webcomics-webtoon-genres.jpg` | Top genres in Tapas | Chapter IV |
| `webcomics-tapas-genres.jpg` | Top webcomics in Webtoon | Chapter IV |
| `webcomics-customers.jpg` | Egypt: Comics Prospects | Chapter VI |
| `webcomics-customer-segments.jpg` | Customer segmentation (exported from Webcomic2022.pdf, page 5) | Chapter III |
| `webcomics-daily-pass-feature.jpg` | Daily Pass impact on views (exported from Webcomic2022.pdf, page 12) | Chapter V |

If you rename the files, update the matching paths in `quest-market-research.html`.

Final refinement: six Quest pages, editorial toolkit, framed portrait. Visual in this file was generated with Microsoft Copilot (brand kit).
