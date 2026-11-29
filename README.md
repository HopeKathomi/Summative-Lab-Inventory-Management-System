# Product Inventory Management System

## 1. Project Overview

The Product Inventory Management System is a web application built with **React (Vite)** on the frontend and **Python Flask** on the backend.

The application allows users to manage product information through a simple interface. Users can add new products, view existing products, retrieve additional product information from the Open Food Facts API, and delete products.

The system uses the Open Food Facts API to retrieve additional product details based on a product's barcode. Retrieved information is used to enrich existing product records.

## 2. Key Features

- **View Products:** Displays available products in a table.
- **Add Products:** Allows users to enter product information through a form.
- **Retrieve Product Information:** Uses a product barcode to request additional information from Open Food Facts.
- **Update Product Information:** Adds selected missing fields retrieved from Open Food Facts to an existing local product record.
- **Delete Products:** Removes a product from the local product collection.
- **Data Persistence:** Saves changes to a local Python file (`array_storage.py`).

## 3. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- Fetch API
- React Hooks (`useState`, `useEffect`)

### Backend
- Python
- Flask
- Flask-CORS
- Requests
- Pprint

### External API
- [Open Food Facts API](https://world.openfoodfacts.org/data)

## 4. Application Architecture

The application follows a frontend-backend architecture.

**Frontend (React):**
- Displays the product inventory.
- Collects product information through forms.
- Sends HTTP requests to the Flask backend.
- Updates the interface using React state.

**Backend (Flask):**
- Receives requests from the React frontend.
- Manages product records stored in a Python list.
- Communicates with the Open Food Facts API.
- Saves changes to the local Python storage file.

**External API (Open Food Facts):**
- Provides additional product information using product barcodes.

### Application Data Flow

1. React requests the available products from Flask.
2. Flask returns the locally stored product records.
3. React displays the records in a table.
4. Users can add, update, or delete products.
5. Flask processes the requested operation and updates local storage.
6. When additional information is required, Flask retrieves it from Open Food Facts.

## 5. Project Structure

The project is organised into frontend and backend components.

```text
project/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ViewItems.jsx
│   │   │   ├── AddProduct.jsx
│   │   │   └── UpdateProduct.jsx
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── backend/
    ├── Database/
    │   └── array_storage.py
    │
    └── app.py
```

*Note: This is an illustrative structure. Adjust the folder names to match your actual project.*

## 6. API Endpoints

The Flask backend exposes the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieves all locally stored products. |
| POST | `/addProduct` | Adds a new product to local storage. |
| PATCH | `/updateProduct/<code>` | Retrieves additional product information from Open Food Facts and adds selected missing fields to the matching local product. |
| DELETE | `/deleteProduct/<code>` | Deletes a product from local storage using its barcode. |

### GET `/`

Returns the collection of locally stored products.

### POST `/addProduct`

Accepts product information in JSON format and adds it to the local product collection.

Example request body:

```json
{
    "code": "3017620422003",
    "product_name": "Nutella",
    "brand": "Ferrero",
    "categories": "Chocolate spreads",
    "quantity": "400g"
}
```

### PATCH `/updateProduct/<code>`

Uses the supplied barcode to retrieve product information from Open Food Facts.

The backend checks the matching local product and adds the following fields when they are missing locally and available from the API:

- `expiration_date`
- `image_front_small_url`
- `packaging`
- `product_type`

The updated product is then returned to the frontend.

### DELETE `/deleteProduct/<code>`

Removes the matching product from the local product collection using its barcode.

## 7. Data Structure

Products are stored as a list of dictionaries. Each record contains a status field and a nested product dictionary.

Example:

```python
products = [
    {
        "status": 1,
        "product": {
            "code": "3017620422003",
            "product_name": "Nutella",
            "brands": "Ferrero",
            "categories": "Chocolate spreads",
            "quantity": "400g",
            "nutriscore_grade": "e",
            "ecoscore_grade": "d",
            "nova_group": 4
        }
    }
]
```

The `code` field represents the product barcode and is used to identify products during update and delete operations.

## 8. Installation and Setup

### Prerequisites

Ensure you have the following installed:

- Node.js and npm
- Python 3
- pip

### Backend Setup

1. Navigate to the backend directory.

2. Create a virtual environment:

```bash
python3 -m venv venv
```

3. Activate the virtual environment:

```bash
source venv/bin/activate
```

4. Install the required Python packages:

```bash
pip install Flask Flask-Cors requests
```

5. Start the Flask application:

```bash
python app.py
```

The backend will run at:

```text
http://127.0.0.1:5000
```

### Frontend Setup

1. Navigate to the frontend directory.

2. Install the dependencies:

```bash
npm install
```

3. Start the Vite development server:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

## 9. External API Integration

The application integrates with Open Food Facts to retrieve product information.

The backend uses the following API URL:

```text
https://world.openfoodfacts.net/api/v3.6/product/{code}.json
```

The `{code}` parameter represents the product barcode.

The application sends a GET request to the API and processes the returned JSON response.

## 10. Data Storage

The application currently uses a Python list as its local data store.

Product changes are persisted by writing the updated list back to `Database/array_storage.py` using Python's `pprint` module.

This approach is suitable for demonstrating basic data management and API integration in a learning project. For a production application, a database such as SQLite or PostgreSQL would provide more reliable storage, querying, and concurrent access.

## 11. Future Improvements

Potential improvements include:

- Implementing database storage using SQLite or PostgreSQL.
- Adding product search and filtering.
- Introducing form validation.
- Improving error handling for failed API requests.
- Adding loading indicators during API requests.
- Preventing duplicate product barcodes.
- Adding user authentication and access control.
- Improving the user interface for mobile devices.
- Adding pagination for large product collections.

## 12. License
MIT

## 13. Author

Hope Kathomi