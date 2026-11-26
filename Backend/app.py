from flask import Flask, request, jsonify
from flask_cors import CORS
from Database.array_storage import products

app = Flask(__name__)
CORS(app)


@app.route("/", methods=["GET"])
def home():
    local_storage = products
    return jsonify(local_storage), 200

@app.route("/addProduct", methods=["POST"])
def add():
  response= request.get_json()
  data = response[0]
  print(data)
  return jsonify("received") 

if __name__ == "__main__":
    app.run(debug = True)