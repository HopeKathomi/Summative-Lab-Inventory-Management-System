from flask import Flask, request, jsonify
from flask_cors import CORS
from Database.array_storage import products
import Database.array_storage as storage
import requests

app = Flask(__name__)
CORS(app)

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
            if not products.get(field) and productData.get(field):
               products["product"][field] = productData[field]
   print("UPDATED PRODUCT:", local_storage)
   return jsonify({"code":products}),200

def save_to_local_file():
   string_data = "products = " + str(local_storage)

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