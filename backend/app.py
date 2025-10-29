import os
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__, static_folder=None)
CORS(app)

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
client = MongoClient(MONGO_URI)
db = client["overlay_db"]
overlays = db["overlays"]

HLS_DIR = os.getenv("HLS_DIR", "/temp/hls_stream")

@app.route("/hls/<path:filename>")
def hls_files(filename):
    directory = os.path.join(app.root_path, 'temp', 'hls_stream')
    return send_from_directory(directory, filename)

@app.route("/api/overlays", methods=["POST"])
def create_overlay():
    data = request.get_json()
    if not data:
        return jsonify({"error": "invalid payload"}), 400
    res = overlays.insert_one(data)
    return jsonify({"_id": str(res.inserted_id)}), 201

@app.route("/api/overlays", methods=["GET"])
def list_overlays():
    docs = []
    for d in overlays.find():
        d["_id"] = str(d["_id"])
        docs.append(d)
    return jsonify(docs)

@app.route("/api/overlays/<id>", methods=["GET"])
def get_overlay(id):
    try:
        d = overlays.find_one({"_id": ObjectId(id)})
    except:
        return jsonify({"error": "invalid id"}), 400
    if not d:
        return jsonify({"error": "not found"}), 404
    d["_id"] = str(d["_id"])
    return jsonify(d)

@app.route("/api/overlays/<id>", methods=["PUT"])
def update_overlay(id):
    data = request.get_json()
    if not data:
        return jsonify({"error":"invalid payload"}), 400
    try:
        overlays.update_one({"_id": ObjectId(id)}, {"$set": data})
    except Exception as e:
        return jsonify({"error": str(e)}), 400
    return jsonify({"ok": True})

@app.route("/api/overlays/<id>", methods=["DELETE"])
def delete_overlay(id):
    try:
        overlays.delete_one({"_id": ObjectId(id)})
    except:
        return jsonify({"error": "invalid id"}), 400
    return jsonify({"ok": True})

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
