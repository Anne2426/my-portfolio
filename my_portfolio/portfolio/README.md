# Data Analyst Portfolio Template (frontend + backend)

A responsive, accessible, and modern portfolio template for Data Analysts. Includes project filtering, modal details, theme toggle (dark/light), reveal-on-scroll, and client-side form validation.

This repository now contains both a static frontend and a minimal Flask backend scaffold so you can serve the site locally and add server-side features (contact form, analytics, small APIs).

Structure
- `frontend/` — static site (HTML, CSS, JS). Open `frontend/index.html` for the client.
- `backend/` — Flask app that serves the frontend and provides a simple `/api/contact` endpoint.
- `.gitignore` — ignores for static projects plus Python/venv entries.

Files
- `frontend/index.html` — main template with semantic markup and ARIA attributes.
- `frontend/styles.css` — responsive styles, CSS variables, dark mode, animations.
- `frontend/script.js` — theme toggle, project rendering & filtering, modal with focus trap, reveal-on-scroll, form validation.
- `backend/app.py` — small Flask app that serves `frontend/` files and exposes `/api/contact`.
- `backend/requirements.txt` — required Python packages (Flask).

Run locally (Python + Flask)

1. Create a virtual environment and install dependencies:

```powershell
cd 'D:\my_portfolio\portfolio\backend'
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

2. Run the Flask app (serves the frontend at http://localhost:5000):

```powershell
python app.py
```

3. Open `http://localhost:5000` in your browser.

Deployment
- For static-only deployment (no backend): deploy the `frontend/` folder to GitHub Pages, Netlify, Vercel, or any static host.
- For the Flask backend (Heroku, Render, Fly, Railway, etc.), deploy the project root and point the platform to run `backend/app.py` (or use the included `Procfile`). Use `backend/requirements.txt` to install dependencies.

## Deploy or run without Docker

If you prefer not to use Docker, here are simple, supported options to run locally and deploy to popular hosts.

### Run locally (Windows PowerShell)

1. Create and activate a virtual environment and install dependencies:

```powershell
cd 'D:\my_portfolio\portfolio\backend'
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

2. Run the app (development):

```powershell
python app.py
# then open http://localhost:5000
```

3. Or run with gunicorn (production-like):

```powershell
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 backend.app:app
```

### Deploy backend on Render (recommended for student credits)

1. Create a GitHub repo and push this project (see below).
2. In Render, create a new Web Service and connect your GitHub repository.
3. Set the build command (Render auto-installs Python deps, but you can set):

	pip install -r backend/requirements.txt

4. Set the start command:

	gunicorn backend.app:app

Render will build and provide a public URL for your app.

### Deploy to Heroku (no Docker necessary)

1. Ensure `Procfile` exists (this repo includes one: `web: gunicorn backend.app:app`).
2. From your local repo (after creating a Heroku app):

```powershell
heroku login
heroku create your-app-name
git push heroku main
```

Heroku will detect Python, install `requirements.txt`, and run the `Procfile` command.

### Frontend-only options (static site)

- GitHub Pages: Serve only the static `frontend/` folder. In repo Settings -> Pages, set the publishing source to the branch and `frontend/` folder (or move files to root/docs or use `gh-pages`).
- Netlify: Drag-and-drop the `frontend/` folder (zip it) to Netlify, or connect the repo and set the publish directory to `frontend/`.
- Vercel: Connect the repo, and set the output directory to `frontend/` or let Vercel auto-detect a static site.

### Pushing this repo to GitHub (if you haven't yet)

1. Create a repository on GitHub (for example: `https://github.com/<your-username>/portfolio`).
2. Then run (PowerShell):

```powershell
git remote set-url origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

After the repo is on GitHub you can connect it to Render/Netlify/Vercel and deploy without Docker.

### Quick test of the API

From your machine after the app is running locally:

```powershell
curl http://localhost:5000/api/contact -Method POST -Body (ConvertTo-Json @{name='Test';email='you@example.com';message='hi'}) -ContentType 'application/json'
```

This will verify the `/api/contact` endpoint is responding.

If you want, I can also:

- Push your local commits to a GitHub repo (if you provide the repo URL or create it and give me the name).
- Create a small `.github/workflows/` workflow to auto-deploy to Render or Heroku when you push.

License
- Use and adapt freely. No warranty.
