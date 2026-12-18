# Kgaogelo Lekhuleni — Portfolio

A responsive, static personal portfolio built with HTML, CSS and JavaScript. The site includes a downloadable CV, project summaries, credentials, and recruiter contact links.

## Preview locally

Open `index.html` in your browser. For a local server, run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a public GitHub repository named `YOUR-USERNAME.github.io` for a site at `https://YOUR-USERNAME.github.io`. You can also use an ordinary repository name for a project site.
2. Upload or push all files in this folder to the repository's `main` branch, including the `assets` folder and `.nojekyll`.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)` and save.
4. Wait for the Pages deployment to finish and open the URL shown in the Pages settings.

For a new local Git repository, the following commands can be used after creating the empty repository on GitHub. Replace the example URL with your repository URL.

```powershell
git add .
git commit -m "Add personal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

## Edit content

Edit `index.html` for text, links and projects, `styles.css` for the design, and `script.js` for the mobile menu and contact form. The photo and CV are in `assets/`.

The contact form opens the visitor's email application with a prefilled message. It does not send mail automatically or store submissions. Direct email and telephone links are also provided.

The published site exposes the included CV, photo, email address and phone number publicly. Review these details before publishing.
