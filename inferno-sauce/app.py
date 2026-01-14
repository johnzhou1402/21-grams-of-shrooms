from flask import Flask, render_template, jsonify, request, session
import os

app = Flask(__name__)
app.secret_key = os.urandom(24)

# Hot Sauce Data
SAUCES = [
    {"id": 1, "name": "Carolina Reaper Revenge", "scoville": 2200000, "origin": "USA", "price": 24.99, "heat": 10, "flavor": "Fruity, Smoky", "description": "The world's hottest pepper in liquid form. Sign a waiver.", "color": "#8B0000"},
    {"id": 2, "name": "Ghost Pepper Phantom", "scoville": 1041427, "origin": "India", "price": 18.99, "heat": 9, "flavor": "Earthy, Sweet", "description": "Bhut jolokia with a haunting finish that lingers.", "color": "#FF4500"},
    {"id": 3, "name": "Scotch Bonnet Sunrise", "scoville": 350000, "origin": "Jamaica", "price": 14.99, "heat": 7, "flavor": "Tropical, Citrus", "description": "Caribbean heat with mango and papaya notes.", "color": "#FFA500"},
    {"id": 4, "name": "Habanero Havoc", "scoville": 350000, "origin": "Mexico", "price": 12.99, "heat": 7, "flavor": "Citrus, Floral", "description": "Classic habanero with lime and orange zest.", "color": "#FF6347"},
    {"id": 5, "name": "Serrano Storm", "scoville": 23000, "origin": "Mexico", "price": 9.99, "heat": 5, "flavor": "Bright, Grassy", "description": "Everyday heat with fresh, green flavor.", "color": "#228B22"},
    {"id": 6, "name": "Chipotle Thunder", "scoville": 8000, "origin": "Mexico", "price": 10.99, "heat": 4, "flavor": "Smoky, Rich", "description": "Smoked jalapeños with deep, BBQ character.", "color": "#8B4513"},
    {"id": 7, "name": "Jalapeño Junior", "scoville": 8000, "origin": "USA", "price": 7.99, "heat": 3, "flavor": "Fresh, Tangy", "description": "Perfect gateway sauce for spice newbies.", "color": "#32CD32"},
    {"id": 8, "name": "Poblano Whisper", "scoville": 2000, "origin": "Mexico", "price": 8.99, "heat": 2, "flavor": "Mild, Earthy", "description": "All flavor, gentle warmth. Family-friendly.", "color": "#556B2F"},
    {"id": 9, "name": "Sriracha Supreme", "scoville": 2500, "origin": "Thailand", "price": 6.99, "heat": 2, "flavor": "Garlic, Sweet", "description": "The rooster sauce you know and love, elevated.", "color": "#DC143C"},
    {"id": 10, "name": "Trinidad Scorpion Sting", "scoville": 1463700, "origin": "Trinidad", "price": 22.99, "heat": 9, "flavor": "Sweet, Intense", "description": "Second only to Reaper. Approach with caution.", "color": "#B22222"},
    {"id": 11, "name": "Cayenne Classic", "scoville": 50000, "origin": "USA", "price": 8.99, "heat": 5, "flavor": "Sharp, Clean", "description": "The workhorse of hot sauces. Versatile heat.", "color": "#CD5C5C"},
    {"id": 12, "name": "Da Bomb Beyond Insanity", "scoville": 135600, "origin": "USA", "price": 15.99, "heat": 8, "flavor": "Pure Heat", "description": "Hot Ones famous. More pain than flavor.", "color": "#800000"},
]

@app.route('/')
def index():
    return render_template('index.html', sauces=SAUCES)

@app.route('/api/sauces')
def get_sauces():
    return jsonify(SAUCES)

@app.route('/api/cart', methods=['GET', 'POST', 'DELETE'])
def cart():
    if 'cart' not in session:
        session['cart'] = []

    if request.method == 'GET':
        return jsonify(session['cart'])

    elif request.method == 'POST':
        data = request.json
        sauce_id = data.get('id')
        sauce = next((s for s in SAUCES if s['id'] == sauce_id), None)
        if sauce:
            cart_item = next((item for item in session['cart'] if item['id'] == sauce_id), None)
            if cart_item:
                cart_item['quantity'] += 1
            else:
                session['cart'].append({**sauce, 'quantity': 1})
            session.modified = True
        return jsonify(session['cart'])

    elif request.method == 'DELETE':
        data = request.json
        sauce_id = data.get('id')
        session['cart'] = [item for item in session['cart'] if item['id'] != sauce_id]
        session.modified = True
        return jsonify(session['cart'])

if __name__ == '__main__':
    app.run(debug=True, port=5000)
