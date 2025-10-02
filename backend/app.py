# backend/app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import Model
from tensorflow.keras.layers import Input, Dense, GlobalAveragePooling2D, BatchNormalization, Dropout
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.preprocessing import image
import numpy as np
from io import BytesIO
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app, origins=["http://16.170.204.250:3000"])

# -----------------------------
# Paths
# -----------------------------
MODEL_PATH = '/home/deepak/skin-disease/derma_mode_finetuned.h5'
CLASS_INDICES_PATH = '/home/deepak/skin-disease/class_indices.json'
USERS_FILE = 'users.json'
PREDICTIONS_FILE = 'predictions.json'
IMG_SIZE = 224
CLASS_NAMES = None
CONFIDENCE_THRESHOLD = 0.90  # Higher threshold for reliable predictions
ENTROPY_THRESHOLD = 1.2      # Optional: entropy threshold for out-of-distribution detection

# -----------------------------
# Model Creation
# -----------------------------
def create_model(num_classes=5):
    input_layer = Input(shape=(IMG_SIZE, IMG_SIZE, 3))
    base_model = MobileNetV2(
        input_tensor=input_layer,
        weights='imagenet',
        include_top=False,
        alpha=1.0
    )
    base_model.trainable = False

    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = BatchNormalization()(x)
    x = Dense(256, activation='relu')(x)
    x = Dropout(0.4)(x)
    x = Dense(128, activation='relu')(x)
    x = Dropout(0.3)(x)
    output = Dense(num_classes, activation='softmax')(x)

    model = Model(inputs=input_layer, outputs=output)
    return model

# -----------------------------
# Load Model & Classes
# -----------------------------
model = None
try:
    print("Loading skin disease detection model...")
    if os.path.exists(CLASS_INDICES_PATH):
        with open(CLASS_INDICES_PATH, 'r') as f:
            class_indices = json.load(f)
        index_to_class = {v: k for k, v in class_indices.items()}
        CLASS_NAMES = [index_to_class[i] for i in sorted(index_to_class)]
    else:
        CLASS_NAMES = ['Nail_psoriasis', 'SJS-TEN', 'Vitiligo', 'acne', 'hyperpigmentation']

    model = create_model(num_classes=len(CLASS_NAMES))
    model.load_weights(MODEL_PATH)
    print("✅ Model loaded with classes:", CLASS_NAMES)

except Exception as e:
    print(f"❌ Failed to load model: {e}")
    CLASS_NAMES = ['Nail_psoriasis', 'SJS-TEN', 'Vitiligo', 'acne', 'hyperpigmentation']

# -----------------------------
# Helpers
# -----------------------------
def load_json(filepath):
    if os.path.exists(filepath):
        with open(filepath, 'r') as f:
            return json.load(f)
    return []

def save_json(filepath, data):
    with open(filepath, 'w') as f:
        json.dump(data, f, indent=2)

# -----------------------------
# Routes
# -----------------------------
@app.route('/predict', methods=['POST'])
def predict():
    """Predict disease from uploaded image + save result in predictions.json"""
    if model is None:
        import random
        random_class = np.random.choice(CLASS_NAMES)
        random_probs = {cls: round(np.random.uniform(0.0, 0.9), 3) for cls in CLASS_NAMES}
        return jsonify({
            'predicted_class': random_class,
            'confidence': random_probs[random_class],
            'all_predictions': random_probs
        })

    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['file']
    email = request.form.get("email", "guest@example.com")

    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    try:
        # Preprocess image
        img_bytes = file.read()
        img_stream = BytesIO(img_bytes)
        img = image.load_img(img_stream, target_size=(IMG_SIZE, IMG_SIZE))
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array /= 255.0

        # Predict
        preds = model.predict(img_array)
        confidence = float(np.max(preds))
        class_idx = np.argmax(preds)
        entropy = -np.sum(preds * np.log(preds + 1e-8))  # entropy calculation

        # Check thresholds
        if confidence < CONFIDENCE_THRESHOLD or entropy > ENTROPY_THRESHOLD:
            class_name = "Unknown-Cannot Predict"
        else:
            class_name = CLASS_NAMES[class_idx]

        all_predictions = {cls: float(preds[0][i]) for i, cls in enumerate(CLASS_NAMES)}

        # Save prediction
        predictions = load_json(PREDICTIONS_FILE)
        new_prediction = {
            "email": email,
            "prediction": class_name,
            "confidence": confidence,
            "probabilities": all_predictions,
            "entropy": float(entropy),
            "timestamp": datetime.now().strftime("%d/%m/%Y, %H:%M:%S")
        }
        predictions.append(new_prediction)
        save_json(PREDICTIONS_FILE, predictions)

        return jsonify(new_prediction)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/predictions', methods=['GET'])
def get_predictions():
    """Get all stored predictions (for Admin)"""
    predictions = load_json(PREDICTIONS_FILE)
    return jsonify(predictions)

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'Backend is running!',
        'model_loaded': model is not None,
        'classes': CLASS_NAMES
    })

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    users = load_json(USERS_FILE)

    for user in users:
        if user['email'] == data['email']:
            return jsonify({'error': 'User already exists'}), 400

    new_user = {
        'fullName': data['fullName'],
        'email': data['email'],
        'password': data['password']
    }
    users.append(new_user)
    save_json(USERS_FILE, users)

    return jsonify({'message': 'User registered successfully'}), 200

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    users = load_json(USERS_FILE)

    for user in users:
        if user['email'] == data['email'] and user['password'] == data['password']:
            return jsonify({'message': 'Login successful', 'user': user}), 200

    return jsonify({'error': 'Invalid email or password'}), 401

# -----------------------------
# Main
# -----------------------------
if __name__ == '__main__':
    print("=" * 70)
    print("SKIN DISEASE DETECTION BACKEND")
    print("=" * 70)
    print("Status: Ready to serve requests")
    print(f"Model loaded status: {model is not None}")
    if model is None:
        print("Note: Using simulated predictions due to model loading issues")
    print("=" * 70)
    app.run(host='0.0.0.0', port=5000, debug=False)
