# Krishi Officer - Smart Farming Advisory System

An AI-Powered Digital Krishi Officer web application featuring a Farmer portal with multi-language inputs (text, voice, image upload), a localized context-aware Decision Engine, an Agriculture Officer escalation dashboard, and an interactive system flow inspect diagram.

---

## Prerequisites
- **Python 3.x** installed (Verified Python 3.14.6 is available).
- **Pip** (Python package installer).

---

## Quick Start on Your Side

### 1. Install Dependencies
Open your command prompt or terminal in the project directory (`D:\farm ass`) and run:
```bash
pip install -r requirements.txt
```

### 2. Initialize the Database
Before running the server, create and seed the SQLite database file (`krishi_database.db`):
```bash
python db_init.py
```
This sets up the tables for diagnosed crop diseases, welfare subsidies, query logs, and expert resolutions.

### 3. Start the Web Server
Launch the Flask API backend and static assets server:
```bash
python server.py
```

### 4. Access the Website
Open your web browser and navigate to:
👉 **[http://localhost:5000/](http://localhost:5000/)**

---

## File Structure
- `index.html`: Web structure & translatable UI markers (`data-i18n`).
- `styles.css`: Variables, responsive layout grid, dark/light theme, scan lines, visualizers.
- `app.js`: Client state, translation engine (8 languages), voice queries, image scan CNN bounding boxes, diagram inspect bindings.
- `server.py`: Flask API backend & SQLite3 query routes.
- `db_init.py`: SQL database creation and re-seed tables script.
- `assets/`: Leaf disease sample images.
- `uploads/`: Directory created automatically to store farmer-uploaded crop leaf photos.
