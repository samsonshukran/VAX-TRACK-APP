from flask import Flask, jsonify, request
import sqlite3

app = Flask(__name__)

# Fetch vaccines from stock
@app.route("/api/vaccines_stock", methods=["GET"])
def get_vaccines_stock():
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("SELECT vaccine_name, quantity FROM vaccine_stock")
    rows = cursor.fetchall()
    conn.close()

    vaccines = [{"name": row[0], "quantity": row[1]} for row in rows]
    return jsonify(vaccines)

if __name__ == "__main__":
    app.run(debug=True)
























@app.route("/api/vaccines_missing", methods=["GET"])
def get_vaccines_missing():
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("SELECT vaccine_name FROM vaccine_stock WHERE quantity = 0")
    rows = cursor.fetchall()
    conn.close()

    missing = [row[0] for row in rows]
    return jsonify(missing)












# Create table for children
def init_child_table():
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS children (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            dob TEXT NOT NULL,
            mother TEXT NOT NULL,
            father TEXT NOT NULL,
            gender TEXT NOT NULL
            mobile INTEGER NOT NULL
            residence TEXT NOT NULL,
            
        )
    """)
    conn.commit()
    conn.close()

init_child_table()

# Route to add child
@app.route("/api/add_child", methods=["POST"])
def add_child():
    data = request.get_json()
    name = data.get("child_name")
    dob = data.get("dob")
    mother = data.get("mother")
    father = data.get("father")
    gender = data.get("gender")
    mobile = data.get("mobile")
    residence = data.get("residence")

    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("INSERT INTO children (name, mother, father, dob,mobile, residence, gender) VALUES (?, ?, ?)", 
                   (name, mother, father, dob, mobile, residence, gender))
    conn.commit()
    conn.close()

    return jsonify({"message": "Child added successfully"})
















from datetime import datetime

@app.route("/api/upcoming_vaccines", methods=["GET"])
def get_upcoming_vaccines():
    today = datetime.today().strftime("%Y-%m-%d")
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("""
        SELECT c.name, v.vaccine_name, v.due_date
        FROM child_vaccinations v
        JOIN children c ON c.id = v.child_id
        WHERE v.due_date > ? AND v.status = 'pending'
        ORDER BY v.due_date ASC
    """, (today,))
    rows = cursor.fetchall()
    conn.close()

    vaccines = [
        {"child": row[0], "vaccine": row[1], "due_date": row[2]}
        for row in rows
    ]
    return jsonify(vaccines)


















from datetime import datetime

@app.route("/api/due_today", methods=["GET"])
def get_due_today():
    today = datetime.today().strftime("%Y-%m-%d")
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("""
        SELECT c.name, v.vaccine_name, v.due_date
        FROM child_vaccinations v
        JOIN children c ON c.id = v.child_id
        WHERE v.due_date = ? AND v.status = 'pending'
    """, (today,))
    rows = cursor.fetchall()
    conn.close()

    due_today = [
        {"child": row[0], "vaccine": row[1], "due_date": row[2]}
        for row in rows
    ]
    return jsonify(due_today)









@app.route("/api/overdue_vaccines", methods=["GET"])
def get_overdue_vaccines():
    today = datetime.today().strftime("%Y-%m-%d")
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("""
        SELECT c.name, v.vaccine_name, v.due_date
        FROM child_vaccinations v
        JOIN children c ON c.id = v.child_id
        WHERE v.due_date < ? AND v.status = 'pending'
        ORDER BY v.due_date ASC
    """, (today,))
    rows = cursor.fetchall()
    conn.close()

    overdue = [
        {"child": row[0], "vaccine": row[1], "due_date": row[2]}
        for row in rows
    ]
    return jsonify(overdue)
































