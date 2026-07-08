from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3
import os
from ai_engine import process_ai_advisory
import uuid
from datetime import datetime
from dotenv import load_dotenv

# Load server environment configurations
load_dotenv()

# Setup optional cloud Supabase client configuration
supabase_client = None
SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY")

if SUPABASE_URL and SUPABASE_KEY:
    try:
        from supabase import create_client
        supabase_client = create_client(SUPABASE_URL, SUPABASE_KEY)
        print("Cloud Database Connection: Configured with Supabase API gateway.")
    except Exception as e:
        print(f"Cloud Database Error: Supabase import/connection failed, falling back to local SQLite: {e}")

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app) # Enable CORS for development ease

DB_FILE = 'krishi_database.db'
UPLOAD_FOLDER = 'uploads'

# Ensure uploads directory exists
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

def get_db_connection():
    conn = sqlite3.connect(DB_FILE, check_same_thread=False, timeout=10.0)
    conn.row_factory = sqlite3.Row # returns rows as dict-like objects
    return conn

def sync_query_to_supabase(q_dict):
    if not supabase_client:
        return
    try:
        supabase_client.table("queries").upsert(q_dict).execute()
    except Exception as e:
        print(f"Supabase sync warning: {e}")

def delete_all_queries_supabase():
    if not supabase_client:
        return
    try:
        supabase_client.table("queries").delete().neq("id", "placeholder").execute()
    except Exception as e:
        print(f"Supabase clear warning: {e}")

# Main Frontend route
@app.route('/')
def index():
    return app.send_static_file('index.html')

# Serve static assets from uploads folder dynamically if needed
@app.route('/uploads/<path:filename>')
def serve_upload(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)

# Expose public config properties dynamically
@app.route('/api/config', methods=['GET'])
def get_config():
    return jsonify({
        "supabaseUrl": os.environ.get("SUPABASE_URL", ""),
        "supabaseKey": os.environ.get("SUPABASE_KEY", "")
    })


# ----------------------------------------------------
# 1. DISEASES ENDPOINTS (CRUD)
# ----------------------------------------------------
@app.route('/api/diseases', methods=['GET'])
def get_diseases():
    conn = get_db_connection()
    rows = conn.execute("SELECT * FROM diseases").fetchall()
    conn.close()
    
    diseases = []
    for r in rows:
        diseases.append({
            "id": r["id"],
            "crop": r["crop"],
            "diseaseName": r["disease_name"],
            "thresholdConfidence": r["threshold_confidence"]
        })
    return jsonify(diseases)

@app.route('/api/diseases', methods=['POST'])
def add_disease():
    data = request.json
    crop = data.get('crop')
    disease_name = data.get('diseaseName')
    threshold = data.get('thresholdConfidence', 80)
    
    if not crop or not disease_name:
        return jsonify({"error": "Missing crop or diseaseName"}), 400
        
    conn = get_db_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO diseases (crop, disease_name, threshold_confidence) VALUES (?, ?, ?)",
            (crop, disease_name, threshold)
        )
        conn.commit()
        new_id = cursor.lastrowid
        conn.close()
        return jsonify({"status": "success", "id": new_id})
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({"error": "Disease name already exists"}), 400

@app.route('/api/diseases/<int:id>', methods=['DELETE'])
def delete_disease(id):
    conn = get_db_connection()
    conn.execute("DELETE FROM diseases WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})

# ----------------------------------------------------
# 2. SCHEMES ENDPOINTS (CRUD)
# ----------------------------------------------------
@app.route('/api/schemes', methods=['GET'])
def get_schemes():
    conn = get_db_connection()
    rows = conn.execute("SELECT * FROM schemes").fetchall()
    conn.close()
    
    schemes = []
    for r in rows:
        schemes.append({
            "id": r["id"],
            "name": r["name"],
            "benefit": r["benefit"],
            "link": r["link"]
        })
    return jsonify(schemes)

@app.route('/api/schemes', methods=['POST'])
def add_scheme():
    data = request.json
    name = data.get('name')
    benefit = data.get('benefit')
    link = data.get('link')
    
    if not name or not benefit:
        return jsonify({"error": "Missing name or benefit"}), 400
        
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO schemes (name, benefit, link) VALUES (?, ?, ?)",
        (name, benefit, link)
    )
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return jsonify({"status": "success", "id": new_id})

@app.route('/api/schemes/<int:id>', methods=['DELETE'])
def delete_scheme(id):
    conn = get_db_connection()
    conn.execute("DELETE FROM schemes WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})

# ----------------------------------------------------
# 3. FILE UPLOADS
# ----------------------------------------------------
@app.route('/api/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No file name"}), 400
        
    # Generate unique file name
    file_ext = os.path.splitext(file.filename)[1]
    unique_filename = f"upload_{uuid.uuid4().hex}{file_ext}"
    save_path = os.path.join(UPLOAD_FOLDER, unique_filename)
    file.save(save_path)
    
    # Return path accessible by server
    img_url = f"uploads/{unique_filename}"
    return jsonify({"status": "success", "img_url": img_url})

# ----------------------------------------------------
# 4. QUERIES & ADVISORY LOGGER ENDPOINTS
# ----------------------------------------------------
@app.route('/api/queries', methods=['GET'])
def get_queries():
    rows = []
    loaded_from_supabase = False
    if supabase_client:
        try:
            res = supabase_client.table("queries").select("*").order("date", desc=True).execute()
            rows = res.data
            loaded_from_supabase = True
        except Exception as e:
            print(f"Supabase query fetch failed, falling back to SQLite: {e}")
            
    if not loaded_from_supabase:
        conn = get_db_connection()
        db_rows = conn.execute("SELECT * FROM queries ORDER BY date DESC, id DESC").fetchall()
        rows = [dict(r) for r in db_rows]
        conn.close()
        
    queries = []
    for r in rows:
        queries.append({
            "id": r["id"],
            "farmerName": r["farmer_name"],
            "location": r["location"],
            "season": r["season"],
            "queryType": r["query_type"],
            "queryText": r["query_text"],
            "diseaseName": r["disease_name"],
            "pesticide": r["pesticide"],
            "fertilizer": r["fertilizer"],
            "irrigation": r["irrigation"],
            "weatherAlert": r["weather_alert"],
            "schemeName": r["scheme_name"],
            "confidence": r["confidence"],
            "status": r["status"],
            "officerResponse": r["officer_response"],
            "date": r["date"],
            "imgUrl": r["img_url"],
            "diseaseKey": r["disease_key"],
            "weatherAlertKey": r["weather_alert_key"],
            "feedback": r["feedback"],
            "feedbackComment": r["feedback_comment"]
        })
    return jsonify(queries)

@app.route('/api/queries', methods=['POST'])
def add_query():
    data = request.json
    q_id = data.get('id')
    query_text = data.get('queryText')
    location = data.get('location', 'Palakkad, Kerala, India')
    season = data.get('season', 'Kharif')
    query_type = data.get('queryType', 'Text Query')
    lang = data.get('lang', 'en')
    crop = data.get('crop', 'tomato')
    img_url = data.get('imgUrl', '')
    override_disease = data.get('diseaseKey')
    
    if not q_id or not query_text:
        return jsonify({"error": "Missing query ID or text"}), 400

    # Process AI advisory details dynamically in Python
    advisory = process_ai_advisory(query_text, crop, location, season, img_url, lang, override_disease)

    date_str = datetime.now().strftime('%Y-%m-%d %H:%M')

    conn = get_db_connection()
    try:
        conn.execute("""
        INSERT INTO queries (
            id, farmer_name, location, season, query_type, query_text, disease_name, 
            pesticide, fertilizer, irrigation, weather_alert, scheme_name, confidence, 
            status, officer_response, date, img_url, disease_key, weather_alert_key, 
            feedback, feedback_comment
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?, ?, ?, ?, '', '')
        """, (
            q_id, f"Farmer ({location.split(',')[0]})", location, season, query_type, query_text, 
            advisory["disease_name"], advisory["pesticide"], advisory["fertilizer"], advisory["irrigation"], 
            advisory["weather_alert"], advisory["scheme_name"], advisory["confidence"], advisory["status"], 
            date_str, img_url, advisory["disease_key"], advisory["weather_alert_key"]
        ))
        updated_row = conn.execute("SELECT * FROM queries WHERE id = ?", (q_id,)).fetchone()
        conn.commit()
    finally:
        conn.close()

    if updated_row:
        sync_query_to_supabase(dict(updated_row))

    return jsonify({
        "status": "success", 
        "id": q_id,
        "advisory": {
            "diseaseName": advisory["disease_name"],
            "pesticide": advisory["pesticide"],
            "fertilizer": advisory["fertilizer"],
            "irrigation": advisory["irrigation"],
            "weatherAlert": advisory["weather_alert"],
            "schemeName": advisory["scheme_name"],
            "schemeBenefit": advisory["scheme_benefit"],
            "schemeLink": advisory["scheme_link"],
            "confidence": advisory["confidence"],
            "status": advisory["status"],
            "diseaseKey": advisory["disease_key"],
            "weatherAlertKey": advisory["weather_alert_key"]
        }
    })

@app.route('/api/queries/clear', methods=['POST'])
def clear_queries():
    conn = get_db_connection()
    conn.execute("DELETE FROM queries")
    conn.commit()
    conn.close()
    
    delete_all_queries_supabase()
    return jsonify({"status": "success"})

@app.route('/api/queries/<string:id>/feedback', methods=['POST'])
def submit_feedback(id):
    data = request.json
    feedback = data.get('feedback')
    comment = data.get('comment', '')
    
    if not feedback:
        return jsonify({"error": "Missing feedback"}), 400
        
    conn = get_db_connection()
    conn.execute(
        "UPDATE queries SET feedback = ?, feedback_comment = ? WHERE id = ?",
        (feedback, comment, id)
    )
    updated_row = conn.execute("SELECT * FROM queries WHERE id = ?", (id,)).fetchone()
    conn.commit()
    conn.close()
    
    if updated_row:
        sync_query_to_supabase(dict(updated_row))
        
    return jsonify({"status": "success"})

@app.route('/api/queries/escalated', methods=['GET'])
def get_escalated_queries():
    rows = []
    loaded_from_supabase = False
    if supabase_client:
        try:
            res = supabase_client.table("queries").select("*").eq("status", "Escalated").order("date", desc=True).execute()
            rows = res.data
            loaded_from_supabase = True
        except Exception as e:
            print(f"Supabase escalated query fetch failed: {e}")

    if not loaded_from_supabase:
        conn = get_db_connection()
        db_rows = conn.execute("SELECT * FROM queries WHERE status = 'Escalated' ORDER BY date DESC").fetchall()
        rows = [dict(r) for r in db_rows]
        conn.close()
        
    queries = []
    for r in rows:
        queries.append({
            "id": r["id"],
            "farmerName": r["farmer_name"],
            "location": r["location"],
            "season": r["season"],
            "queryType": r["query_type"],
            "queryText": r["query_text"],
            "diseaseName": r["disease_name"],
            "pesticide": r["pesticide"],
            "fertilizer": r["fertilizer"],
            "irrigation": r["irrigation"],
            "weatherAlert": r["weather_alert"],
            "schemeName": r["scheme_name"],
            "confidence": r["confidence"],
            "status": r["status"],
            "officerResponse": r["officer_response"],
            "date": r["date"],
            "imgUrl": r["img_url"],
            "diseaseKey": r["disease_key"],
            "weatherAlertKey": r["weather_alert_key"],
            "feedback": r["feedback"],
            "feedbackComment": r["feedback_comment"]
        })
    return jsonify(queries)

@app.route('/api/queries/<string:id>/resolve', methods=['POST'])
def resolve_query(id):
    data = request.json
    disease_name = data.get('diseaseName')
    pesticide = data.get('pesticide')
    fertilizer = data.get('fertilizer')
    irrigation = data.get('irrigation')
    officer_response = data.get('officerResponse')
    
    if not disease_name or not pesticide or not fertilizer or not irrigation:
        return jsonify({"error": "Missing resolution parameters"}), 400
        
    conn = get_db_connection()
    try:
        conn.execute("""
        UPDATE queries 
        SET disease_name = ?, pesticide = ?, fertilizer = ?, irrigation = ?, officer_response = ?, status = 'Resolved' 
        WHERE id = ?
        """, (disease_name, pesticide, fertilizer, irrigation, officer_response, id))
        updated_row = conn.execute("SELECT * FROM queries WHERE id = ?", (id,)).fetchone()
        conn.commit()
    finally:
        conn.close()
    
    if updated_row:
        sync_query_to_supabase(dict(updated_row))
        
    return jsonify({"status": "success"})

if __name__ == '__main__':
    print("Starting Krishi Officer Flask API Server on port 5000...")
    app.run(debug=True, host='0.0.0.0', port=5000)
