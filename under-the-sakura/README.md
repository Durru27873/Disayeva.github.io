# Durru Isayeva · ADA Escape

A static, accessible portfolio and top-down campus escape game built with HTML, CSS, vanilla JavaScript, and Canvas. The campus map is fictional and original. It runs directly in the browser and includes an original instrumental soundtrack.

## Preview locally

From the folder containing `play.html`, start a local web server.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://localhost:8000](http://localhost:8000). The site also works when opening `index.html` directly, but serving it over HTTP is recommended for consistent browser behavior.

## Play ADA Escape

- Walk with **WASD**, the arrow keys, or the touch direction pad. Click or tap anywhere on the campus map to walk there; click Buildings **A**, **C**, or **E** to travel to their puzzle stations.
- Hold **Shift** or **B** (or the on-screen Run button) to sprint. Press **G** or tap **Path** to see a safe route to the next station or exit for three seconds. Press **C** to switch Durru’s outfit.
- Use **Enter**, **Space**, or the on-screen **A / Action** button near a station or exit.
- Open **Guide** for the step-by-step mission loop, scanner readings, and controls.
- Follow the scanner’s text bearing and signal meter. Press **E**, tap **Scan**, or click a station building when nearby to identify it; then use **Enter**, the interaction button, or click the building again to open its puzzle.
- Open **Mission Log** from the scanner HUD for the station statuses and campus clues. Solved entries include the project recap, contribution, project page, and video links.
- Solve the three room puzzles in any order: test all four AND-gate inputs in the Logic Lab, route a boat in the Teaching Studio, and program the EV3 on its track in the Robotics Lab.
- Each solved room grants an access token and reveals an achievement prize. Collect all three, then interact with the south gate.
- Use **Hint**, **Retry puzzle**, and the EV3 **Reset robot** control inside rooms. **Start over** clears stations, tokens, and the timer after confirmation.
- Press **Escape** to close a puzzle. Reduced-motion preferences are respected.
- Press the play button beside **Lantern Walk** for the 70-second original instrumental loop. The volume slider remembers your setting. Music pauses while the tab is hidden.
- The game saves identified stations, earned tokens, position, outfit, and elapsed time in this browser. Each project's **Visit** link leads to its matching station. A confirmed restart begins a fresh run.
- The enlarged, framed pixel-art campus is outdoors: ADA Gardens fills the east side; Buildings A–D, Building E’s E125 auditorium, the southwest Student Center and Library, and the central Welcome Center are connected by campus paths. Decorative cats and crows do not block movement or affect puzzles.
- The Logic Lab challenge is set at the large E125 auditorium in Building E.

## Edit portfolio and game content

- `data.js` is the shared source for the biography, achievements, skills, projects, videos, local artwork, and repository link used on About, Projects, and in-game project panels.
- `escape.js` contains movement, campus collision, room puzzles, access tokens, and the escape flow. `play.html` and `escape.css` define its accessible interface and responsive layout.
- `soundtrack.js` controls the bundled `assets/lantern-walk.mp3` score.
- The images in `assets/` are portfolio artwork, not photographs of the supplied real projects. The captions identify them as illustrations. Add approved project photos to `assets/` and update each project's `art`, `caption`, or `gallery` data when they are available.
- Home, About, Projects, and individual project pages remain directly accessible from the navigation.

## Publish with GitHub Pages

All site links are relative, and no build step is needed. For this repository, configure GitHub Pages to deploy the `main` branch from `/(root)`; the site files remain inside `under-the-sakura/`.

After deployment, the game is available at `https://disayeva.github.io/under-the-sakura/play.html`. See the repository's root `README.md` for the publishing steps. Test the live site on desktop and phone after publishing.
