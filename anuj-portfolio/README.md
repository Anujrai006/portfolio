# Anuj Rai portfolio

## Folders
- `docs/` the website (HTML, `css/`, `js/`, `images/`, `logos/`)
- `server/` Flask app and SQLite database for messages

## Run on localhost (VS Code)
1. Open this folder in VS Code and open a terminal.
2. `python -m pip install -r server/requirements.txt`
3. Copy `server/.env.example` to `server/.env` and set `ADMIN_PASSWORD`.
4. `python server/app.py`
5. Site: http://127.0.0.1:5000  Inbox: http://127.0.0.1:5000/messages (any username, your password)

Use this address, not Live Server, or the form cannot save messages.

## Put on GitHub Pages
1. Upload everything to your repository. `.gitignore` keeps `.env` and the database private
   when you use Git. If you upload by hand in the browser, leave those two files out.
2. Repository Settings > Pages > Deploy from a branch > `main`, folder `/docs`.

## Messages from the online site
GitHub Pages cannot run `server/app.py`. Paste a Formspree form address into
`docs/js/config.js` to get online messages by email. They will not appear in your local database.

## Maths check in Python
`python research/consecutive.py`
