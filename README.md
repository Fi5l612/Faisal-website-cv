# Faisal Abuzaid – CV Website

A personal CV and credentials website built with plain **HTML, CSS and JavaScript**. No frameworks, no build step, no installs. Open `index.html` and it works.

It shows my education, my skills, and my digital badges from [Credly](https://www.credly.com/users/faisal-abuzaid), each with its badge image and a link to verify it.

## Features

- **Credentials and courses:** 18 Credly badges, each one expands to show its badge image, a short description and a "Verify on Credly" link.
- **Course filters:** filter courses by All, AI or Cybersecurity.
- **Dark and light mode:** green and teal theme, switches with one button and remembers your choice.
- **Menu that follows you:** the left menu highlights the section you are reading, including Contact at the bottom of the page.
- **Download as PDF:** the button opens the print dialog with the menu hidden and every badge expanded.
- **Responsive:** works on phones, tablets and desktops.

## Project structure

```
cv-site/
├── index.html   # Page content (about, education, credentials, courses, contact)
├── style.css    # Colors, layout, dark mode, mobile and print styles
├── script.js    # Theme toggle, course filter, menu highlight, PDF button
├── photo.jpg    # Profile photo
└── README.md
```

## Run it locally

Open `index.html` in any browser. Or serve the folder if you prefer:

```bash
# from inside the cv-site folder
python3 -m http.server 8000
# then visit http://localhost:8000
```

An internet connection is needed to load the Google Fonts and the badge images, which come from Credly's servers.

## Customize it

**Change your details:** edit the text in `index.html` (name, bio, education, contact links).

**Change the colors:** edit the variables at the top of `style.css`. `--accent` is teal and `--accent2` is green. The dark theme has its own set under `[data-theme="dark"]`.

**Add a credential:** copy an existing `<details>` block inside `<div class="creds">` and change the title, date, description, image URL and verify link:

```html
<details>
  <summary>Badge name <small>Issuer, Mon YYYY</small></summary>
  <div class="body">
    <img src="BADGE_IMAGE_URL" alt="Badge name badge" loading="lazy">
    <p>Short description. <a href="https://www.credly.com/badges/BADGE_ID" target="_blank" rel="noopener">Verify on Credly</a></p>
  </div>
</details>
```

**Add a course:** copy a `<li>` inside `<ul class="courses">`. Set `data-c` to `ai` or `cyber`. To add a new filter, add a button with a matching `data-f` value in the `.filters` block, and use that same value as `data-c` on the courses.

**Find a badge's image URL and ID:** open `https://www.credly.com/users/YOUR-USERNAME/badges.json`. Each badge has an `id` (used in the verify link) and an `image_url`.

## Publish it for free (GitHub Pages)

1. Create a new repository on GitHub and upload all the files.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

Netlify and Vercel also work: drag the folder in and it deploys.

## Privacy note

The contact section shows an email address and phone number publicly. Remove any details you don't want visible before publishing.

## Credits

- Badges and credentials: IBM SkillsBuild and Cisco, shown via [Credly](https://www.credly.com).
- Font: Bricolage Grotesque from Google Fonts.
