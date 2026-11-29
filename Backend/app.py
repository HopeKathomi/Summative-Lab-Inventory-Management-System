from flask import Flask, request, jsonify
from flask_cors import CORS
from Database.array_storage import products
import Database.array_storage as storage
import requests
import pprint

app = Flask(__name__)
CORS(app)
CORS(
    app,
    resources={r"/*": {"origins": ["http://localhost:5173"]}},
    methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type"]
)

local_storage = products
fieldsToBeAdded = [
    "expiration_date",
    "image_front_small_url",
    "packaging",
    "product_type"
]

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

@app.route("/updateProduct/<string:code>", methods=["PATCH"])
def updateProduct(code):
   print("CODE: ", code)
   response = getproductData(code)
   productData = response.get("product")
   # print("BACKEND: ", productData)

   for products in local_storage:
      if products["product"]["code"] == code:
         for field in fieldsToBeAdded:
            if not products["product"].get(field) and productData.get(field):
               products["product"][field] = productData[field]
         save_to_local_file()
         # print(local_storage["product"])
         return jsonify({"selectedProduct":products["product"]}),200

@app.route("/deleteProduct/<string:code>", methods=["DELETE"])
def Deleteproduct(code):
   print("DELETE CODE:", code)

   for index, local_product in enumerate(local_storage):

      if local_product["product"]["code"] == code:

         deleted_product = local_storage.pop(index)

         save_to_local_file()

         return jsonify({
               "message": "Product deleted successfully",
               "deletedProduct": deleted_product
         }), 200

def save_to_local_file():
   string_data = "products = " + pprint.pformat(local_storage,sort_dicts=False)

   with open(storage.__file__, "w") as file:
    file.write(string_data)

def getproductData(code):
   url = f"https://world.openfoodfacts.net/api/v3.6/product/{code}.json"
   response = requests.get(
      url,
      headers={
         "User-Agent": "Summative-lab-1-take-2"
      },
      timeout=15
   )
   # print("STATUS CODE:", response.status_code)
   # print("RESPONSE:", response.text[:500])
   response.raise_for_status()
   data = response.json()
   return data


if __name__ == "__main__":
    app.run(debug = True)