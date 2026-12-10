# Japanese N4 lesson library

Open `index.html` to browse the current lessons. The original lessons live in
`N4/learningHTML/` and are preserved unchanged.

## Adding lessons

Add HTML files (and their images, CSS or other assets) under `N4/learningHTML/`,
including subfolders, then push to the repository's default branch. GitHub Actions
discovers all `.html` and `.htm` files, reads their titles, rebuilds the index and
publishes the site. No index edits are needed. Links support spaces and Vietnamese
filenames. Search works with or without Vietnamese accents.

The deployed site is entirely static, and lesson links also work without JavaScript.
Only the lesson folder and generated index are included in the published artifact.

## GitHub Pages setup

In the destination repository, choose **Settings → Pages → Build and deployment →
Source → GitHub Actions**. Push these files or run **Publish N4 lessons** from the
Actions tab. The deployment will report the live URL.

See [GitHub's custom workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Local preview

Python 3 is the only build dependency:

```sh
python3 scripts/build_pages.py --refresh-index
python3 -m http.server 8000 --directory _site
```

Open <http://localhost:8000>. `--refresh-index` also refreshes the root index for
opening directly from disk. Builds without this flag update only `_site/`.
