# Adding a project

Add a project only when it is complete.

## 1. Add the folder

Choose a short folder name in small letters with hyphens, such as `project-name`. It becomes part of the link. The folder needs a page called `index.html`, and an `assets` folder for its pictures, styles and scripts:

```text
projects/project-name/
├── index.html
├── README.md
└── assets/
```

To start from a blank page, copy `projects/_template` and delete the `robots` line in the copy. That line hides the page from search engines.

Link to files with short paths such as `assets/chart.png`. Paths that start with `/` or `C:` will not work, and capital letters must match the file name.

On GitHub, open the `projects` folder, select **Add file**, then **Upload files**, and drag the project folder in. Select **Commit changes**.

## 2. Add the card

Open `index.html` in the main folder and find `ADD NEW PROJECT CARDS BELOW THIS LINE`. Paste this block under it, then change the text and the folder name:

```html
<article class="card">
<img src="projects/project-name/assets/card.png" alt="What the picture shows">
<p class="kind">Project category</p>
<h3>Project name</h3>
<p>One or two sentences on the question and the result.</p>
<a class="button" href="projects/project-name/index.html">Open the project</a>
</article>
```

The picture is optional. Delete the `<img>` line if there is none.

## 3. Update the main README and check the site

Add the project to the main `README.md`. GitHub Pages publishes every commit to the `main` branch, usually within a minute or two. The **Actions** tab shows when it has finished. If the old version still appears, refresh with Ctrl + F5.

To update a published project, upload a file with the same name to the same folder. It replaces the old one.

This repository is public, so do not upload passwords, personal data or confidential files.
