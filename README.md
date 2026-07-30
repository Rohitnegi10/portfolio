# Rohit Negi — Portfolio Site

A static portfolio site for Rohit Negi, Salesforce Developer and Consultant.

## Structure

- `index.html` — home page
- `about.html` — about page
- `experience.html` — career timeline
- `certifications.html` — certifications and skills
- `contact.html` — contact page
- `style.css` — all styling
- `animations.js` — scroll reveals, count-up numbers, and timeline motion
- `favicon.svg` — browser tab icon
- `ronnie.jpeg` — profile photo used in the home page hero

No build step. Pure HTML/CSS/JS.

## Running locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying on GitHub Pages

1. Push all files to the root of a repository (no `src` folder needed).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to "Deploy from a branch."
4. Pick the branch (usually `main`) and folder `/ (root)`, then save.
5. GitHub will publish the site at `https://<username>.github.io/<repo-name>/` within a minute or two.

If you want it at a custom domain instead, add a `CNAME` file to the repo root containing just your domain (e.g. `rohitnegi.dev`), and point your domain's DNS at GitHub Pages per [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Notes

- All links between pages are relative, so it works the same whether it's served from a root domain or a `/repo-name/` subpath.
- Update `experience.html` with real freelance project details as they come in — the current freelance entry has placeholder bullet points.
