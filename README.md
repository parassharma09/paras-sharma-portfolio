# Paras Sharma: project portfolio

My consulting, strategy and analytics projects, published as pages you can open in a browser.

**Live portfolio:** https://parassharma09.github.io/paras-sharma-portfolio/

| Project | Area | Status |
| --- | --- | --- |
| [India Market Entry Strategy](https://parassharma09.github.io/paras-sharma-portfolio/projects/india-market-entry/) | Market entry, strategy, financial modelling | Published |

More areas will follow: digital transformation, business analytics, financial modelling, SQL and Power BI.

## How the repository is organised

```text
paras-sharma-portfolio/
├── index.html                  Portfolio homepage
├── README.md                   This guide
├── .nojekyll                   Tells GitHub Pages to publish the files as they are
├── assets/
│   ├── fonts/                  Fonts for the homepage and simple project pages
│   ├── images/                 Homepage pictures
│   └── styles/portfolio.css    Homepage design
└── projects/
    ├── _template/              Copy this folder to start a new project
    ├── india-market-entry/     Finished project
    ├── digital-transformation/ Reserved
    ├── business-analytics/     Reserved
    └── other-projects/         Reserved
```

Each project sits in its own folder with its own `index.html` and `assets`. Changing one project cannot break another.

## Add a new project

### 1. Add the folder

1. Choose a short folder name in small letters with hyphens, such as `sales-dashboard`. It becomes part of the link.
2. On GitHub, open the `projects` folder and select **Add file**, then **Upload files**.
3. Drag the whole project folder from your computer into the page and select **Commit changes**.

The folder should look like this:

```text
projects/sales-dashboard/
├── index.html      The page itself. It must have this exact name
├── README.md       Short description of the project
└── assets/         Pictures, data, styles and scripts used by the page
```

If you have no page yet, start from `projects/_template/index.html`. Delete its `robots` line in your copy, because that line hides the page from search engines.

Inside the page, link to files with short paths such as `assets/chart.png`. Do not start a path with `/` or `C:`. Those paths fail on GitHub Pages. Capital letters matter too: `Chart.png` and `chart.png` are different files.

### 2. Add the card

Open `index.html` in the main folder, select the pencil icon, and find `ADD NEW PROJECT CARDS BELOW THIS LINE`. Paste this block under it and change the text and folder name:

```html
<article class="card">
<img src="projects/sales-dashboard/assets/card.png" alt="What the picture shows">
<p class="kind">Business analytics</p>
<h3>Project name</h3>
<p>One or two sentences on the question and the result.</p>
<a class="button" href="projects/sales-dashboard/index.html">Open the project</a>
</article>
```

The picture is optional, so delete the `<img>` line if you have none. A 16:9 picture about 1200 pixels wide works best. The layout adjusts by itself to any number of cards.

### 3. Tidy up

- Delete the matching line under `Coming next` in `index.html`.
- Add a row to the project table at the top of this file.

## Update an existing project

- **Small text change:** open the file on GitHub, select the pencil icon, edit, and select **Commit changes**.
- **New version of a file:** open the folder it is in, select **Add file**, then **Upload files**, and upload a file with the same name. It replaces the old one.
- **Undo a change:** open the file and select **History** to see every earlier version.

## How publishing works

GitHub Pages turns this repository into the live website. It publishes the `main` branch from the main folder. Every commit to `main` starts a new deployment, which usually takes a minute or two. The **Actions** tab shows whether it finished.

If the site still shows the old version, refresh with Ctrl + F5. The setting is under **Settings**, then **Pages**.

## Before publishing a project

This repository is public, so anyone can read every file in it, including old versions. Do not upload passwords, personal data, or confidential company files.

## Fonts

Playfair and Albert Sans, both under the SIL Open Font License. The licences are in `assets/fonts`.
