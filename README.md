# Durru Isayeva · ADA Escape

Static portfolio and campus escape game. No build step is required.

## Play locally

From the repository root, run:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/under-the-sakura/play.html](http://localhost:8000/under-the-sakura/play.html).

## Share online with GitHub Pages

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save.
4. Once GitHub Pages finishes deploying, share:

   **https://disayeva.github.io/under-the-sakura/play.html**

The root URL redirects to the portfolio home page. The game and its assets are served directly from `under-the-sakura/`.

For game controls and project details, see [under-the-sakura/README.md](under-the-sakura/README.md).
