# Jack the Button

Press the big red button and get sent to a random weird corner of the internet.

## GitHub Pages

1. Create a repo on GitHub (e.g. `jack-the-button`).
2. Push this folder:

```powershell
cd C:\Users\Brayd\Projects\jack-the-button
git init
git add .
git commit -m "Add Jack the Button site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/jack-the-button.git
git push -u origin main
```

3. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. After the workflow runs, your site will be live at:

`https://YOUR_USERNAME.github.io/jack-the-button/`

## Run locally

Open `index.html` in your browser.
