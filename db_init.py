import sqlite3
import os

DB_FILE = 'krishi_database.db'

def init_db():
    print(f"Initializing database: {DB_FILE}")
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()

    # Drop existing tables to ensure clean schema
    cursor.execute("DROP TABLE IF EXISTS diseases")
    cursor.execute("DROP TABLE IF EXISTS schemes")
    cursor.execute("DROP TABLE IF EXISTS queries")

    # 1. Create diseases profile table (holds crop disease definitions)
    cursor.execute("""
    CREATE TABLE diseases (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        crop TEXT NOT NULL,
        disease_name TEXT UNIQUE NOT NULL,
        threshold_confidence INTEGER DEFAULT 80
    )
    """)

    # 2. Create schemes table
    cursor.execute("""
    CREATE TABLE schemes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        benefit TEXT NOT NULL,
        link TEXT
    )
    """)

    # 3. Create queries log table
    cursor.execute("""
    CREATE TABLE queries (
        id TEXT PRIMARY KEY,
        farmer_name TEXT,
        location TEXT,
        season TEXT,
        query_type TEXT,
        query_text TEXT,
        disease_name TEXT,
        pesticide TEXT,
        fertilizer TEXT,
        irrigation TEXT,
        weather_alert TEXT,
        scheme_name TEXT,
        confidence INTEGER,
        status TEXT,
        officer_response TEXT,
        date TEXT,
        img_url TEXT,
        disease_key TEXT,
        weather_alert_key TEXT,
        feedback TEXT,
        feedback_comment TEXT
    )
    """)

    # --- SEED DATA ---
    # Seed Diseases
    diseases_seed = [
        ('tomato', 'Tomato Leaf Mold', 85),
        ('rice', 'Rice Blast', 90),
        ('potato', 'Potato Late Blight', 88),
        ('tomato', 'Tomato Yellow Leaf Curl', 80),
        ('rice', 'Rice Bacterial Blight', 82)
    ]
    cursor.executemany("INSERT INTO diseases (crop, disease_name, threshold_confidence) VALUES (?, ?, ?)", diseases_seed)

    # Seed Schemes
    schemes_seed = [
        ('PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)', 'Direct income support of ₹6,000 per year in three equal installments to all landholding farmer families.', 'https://pmkisan.gov.in'),
        ('PM Fasal Bima Yojana (PMFBY)', 'Comprehensive crop insurance covering yield losses due to non-preventable risks (pests, droughts). Premium capped at 1.5%-2%.', 'https://pmfby.gov.in'),
        ('PM Krishi Sinchayee Yojana (PMKSY)', 'Subsidies up to 55% for small farmers to install micro-irrigation systems (drip and sprinkler) for efficient water use.', 'https://pmksy.gov.in'),
        ('National Horticulture Mission (NHM) Disease Control Assistance', 'Disease control incentives and horticultural crop subsidies through local Krishi Bhavans.', 'https://midh.gov.in')
    ]
    cursor.executemany("INSERT INTO schemes (name, benefit, link) VALUES (?, ?, ?)", schemes_seed)

    # Seed Query History
    queries_seed = [
        (
            'Q-1001',
            'Ramesh Nair',
            'Palakkad, Kerala, India',
            'Kharif (Monsoon/Wet)',
            'Voice Query',
            'Yellow spots on tomato leaves',
            'Tomato Leaf Mold',
            'Foliar spray of Copper Oxychloride (0.3%) or Mancozeb (0.2%) at 10-day intervals.',
            'Reduce nitrogen fertilizers; apply potassium (MOP) to boost plant immunity.',
            'Drip irrigation only. Avoid overhead watering to minimize leaf wetness.',
            'High humidity alert: Keep fields aerated',
            'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
            94,
            'Resolved',
            '',
            '2026-07-06 09:30',
            '',
            'Tomato Leaf Mold',
            'in_palakkad',
            'yes',
            'Highly helpful advice, thank you.'
        ),
        (
            'Q-1002',
            'Carlos Silva',
            'Sorriso, Mato Grosso, Brazil',
            'Kharif (Monsoon/Wet)',
            'Crop Image Upload',
            'Uploaded crop sample: tomato_leaf.jpg',
            'Tomato Leaf Mold',
            'Foliar spray of Copper Oxychloride (0.3%) or Mancozeb (0.2%) at 10-day intervals.',
            'Reduce nitrogen fertilizers; apply potassium (MOP) to boost plant immunity.',
            'Drip irrigation only. Avoid overhead watering to minimize leaf wetness.',
            'High humidity alert: soybean rust risk active.',
            'PM Fasal Bima Yojana (PMFBY)',
            91,
            'Resolved',
            '',
            '2026-07-06 14:15',
            'assets/tomato_leaf_mold.jpg',
            'Tomato Leaf Mold',
            'br_sorriso',
            '',
            ''
        ),
        (
            'Q-1003',
            'Basavaraj M.',
            'Mandya, Karnataka, India',
            'Rabi (Winter/Dry)',
            'Text Query',
            'My tomato plant has weird black spots and curly leaves, not sure what it is. Please check.',
            'Pending expert override',
            'Pending expert override',
            'Pending expert override',
            'Pending expert override',
            'Clear weather: Good for harvesting. Standard watering required.',
            'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
            62,
            'Escalated',
            '',
            '2026-07-07 10:05',
            'assets/tomato_leaf_mold.jpg',
            'Tomato Leaf Mold',
            'in_mandya',
            '',
            ''
        )
    ]
    cursor.executemany("""
    INSERT INTO queries (
        id, farmer_name, location, season, query_type, query_text, disease_name, 
        pesticide, fertilizer, irrigation, weather_alert, scheme_name, confidence, 
        status, officer_response, date, img_url, disease_key, weather_alert_key, 
        feedback, feedback_comment
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, queries_seed)

    conn.commit()
    conn.close()
    print("Database seeding completed successfully.")

if __name__ == '__main__':
    init_db()
