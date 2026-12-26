"""Runs the site on your computer and saves contact messages in SQLite."""
import os
import re
import secrets
import smtplib
import sqlite3
from contextlib import closing
from email.message import EmailMessage
from pathlib import Path

from flask import Flask, Response, jsonify, render_template, request, send_from_directory

HERE = Path(__file__).resolve().parent
SITE = HERE.parent / "docs"
DB = HERE / "messages.db"

# Read settings from server/.env if the file exists
env_file = HERE / ".env"
if env_file.exists():
    for line in env_file.read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.startswith("#"):
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip())

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 16 * 1024


def query(sql, params=()):
    with closing(sqlite3.connect(DB)) as con, con:
        con.row_factory = sqlite3.Row
        return con.execute(sql, params).fetchall()


with closing(sqlite3.connect(DB)) as con:
    con.executescript((HERE / "schema.sql").read_text(encoding="utf-8"))


def email_me(name, email, message):
    """Send yourself a copy. Does nothing until SMTP settings are in .env."""
    user, password = os.getenv("SMTP_USER"), os.getenv("SMTP_APP_PASSWORD")
    if not (user and password):
        return
    mail = EmailMessage()
    mail["Subject"] = f"Portfolio message from {name}"
    mail["From"] = mail["To"] = user
    mail["Reply-To"] = email
    mail.set_content(message)
    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=10) as smtp:
            smtp.login(user, password)
            smtp.send_message(mail)
    except (OSError, smtplib.SMTPException) as err:
        app.logger.warning("Saved, but the email was not sent: %s", err)


@app.post("/api/messages")
def save_message():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Send JSON"), 400
    if data.get("website"):  # hidden field that only spam bots fill in
        return jsonify(ok=True)
    name = " ".join(str(data.get("name", "")).split())
    email = str(data.get("email", "")).strip()
    message = str(data.get("message", "")).strip()
    if not (0 < len(name) <= 80 and len(email) <= 120 and 0 < len(message) <= 2000
            and re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email)):
        return jsonify(error="Check the name, email and message"), 400
    query("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)", (name, email, message))
    email_me(name, email, message)
    return jsonify(ok=True), 201


@app.get("/messages")
def inbox():
    password = os.getenv("ADMIN_PASSWORD")
    if not password:
        return "Set ADMIN_PASSWORD in server/.env first.", 503
    auth = request.authorization
    if not auth or not secrets.compare_digest((auth.password or "").encode(), password.encode()):
        return Response("Password needed", 401, {"WWW-Authenticate": 'Basic realm="Inbox"'})
    rows = query("SELECT * FROM messages ORDER BY id DESC")
    return render_template("messages.html", messages=rows)


@app.get("/")
@app.get("/<path:name>")
def site(name="index.html"):
    return send_from_directory(SITE, name)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
