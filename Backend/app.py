from flask import Flask, request, jsonify
from flask_cors import CORS
from Database.array_storage import products
import Database.array_storage as storage

app = Flask(__name__)
CORS(app)

local_storage = products

@app.route("/", methods=["GET"])
def home(): 
    return jsonify(local_storage), 200

@app.route("/addProduct", methods=["POST"])
def add():
  response= request.get_json()
  newProduct = {
     "status" : 1,
     "product" : response
  }
  local_storage.append(newProduct)
  # print("PRODUCTS: ",products)
  save_to_local_file()
  return jsonify("new product added") 

def save_to_local_file():
   string_data = "products = " + str(local_storage)

   with open(storage.__file__, "w") as file:
    file.write(string_data)

if __name__ == "__main__":
    app.run(debug = True)