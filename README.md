# Assignment 2 — Personal Portfolio Management System
 
**Student:** Ziyakhmetova Zhasmina 

**Group:** SE-2509

## 1. Objective

The objective of this assignment is to develop a REST API for managing personal portfolio profiles using Node.js and Express.js. The application demonstrates CRUD operations, MVC architecture, modular routing, request validation and centralized error handling. All functionality is accessible through HTTP endpoints and can be tested using Postman without a frontend.

## 2. Project Setup

### Step 1 — Initialize the project

The Node.js project was initialized and Express was installed using the following commands:

```
npm init -y
npm install express
```

### Step 2 — Run the application

Requirements: Node.js, npm and Postman.

To run the existing project, clone the repository and install its dependencies:

```bash
git clone https://github.com/MIshandrius/WEBAs2.git
cd WEBAs2
npm install
node app.js
```

The Express server listens on port 3000. JSON request bodies are parsed using the built-in `express.json()` middleware.

Server URL: `http://localhost:3000`

![Express server running on port 3000](screenshots/server.png)

### Step 3 — Implement MVC architecture and modular routing

The application is organized into separate modules to maintain separation of concerns.

```text
WB/
├── app.js
├── controller/
│   └── profController.js
├── model/
│   └── profModel.js
├── router/
│   └── profRoute.js
├── middleware/
│   ├── profValidate.js
│   └── errorHandler.js
├── package.json
├── package-lock.json
└── README.md
```

- **Model:** stores profiles in a JavaScript array and performs CRUD operations.
- **Controller:** processes requests, calls model functions and returns JSON responses with appropriate HTTP status codes.
- **Router:** uses `express.Router()` to connect HTTP endpoints to controller functions.
- **Middleware:** validates incoming data, checks IDs and handles errors.
- **app.js:** configures Express, registers middleware and mounts the router at `/api/profiles`.

The request flow is: client → application → router → validation middleware (when required) → controller → model → JSON response.

There is no frontend or separate view layer because the application is a REST API.

![MVC folder structure and modular routing](screenshots/mvc.png)

### Step 4 — Implement profile management

Each profile contains the following fields:

| Field | Type | Description |
| --- | --- | --- |
| `id` | Number | Automatically generated unique profile ID |
| `name` | String | Full name |
| `email` | String | Email address |
| `professionalTitle` | String | Professional title |
| `biography` | String | Short personal biography |
| `skills` | Array of strings | Optional list of skills |

The model supports creating, retrieving, updating and deleting profiles. Data is stored in memory, so it resets when the server restarts.

### Step 5 — Implement validation and error handling

The custom middleware validates required fields, email format, positive integer IDs and the optional skills array. It also removes unnecessary whitespace from text fields.

The request logger records HTTP methods and URLs. The centralized error handler returns JSON responses for invalid requests, nonexistent resources, unknown routes and unexpected server errors.

![Validation and error-handling middleware](screenshots/middleware.png)

## 3. API Endpoint Documentation

**Base URL:** `http://localhost:3000/api/profiles`

| Method | Endpoint | Description | Success status |
| --- | --- | --- | --- |
| GET | `/api/profiles` | Retrieve all profiles | 200 OK |
| GET | `/api/profiles/:id` | Retrieve a profile by ID | 200 OK |
| POST | `/api/profiles` | Create a profile | 201 Created |
| PUT | `/api/profiles/:id` | Replace an existing profile | 200 OK |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 OK |

POST and PUT requests must include a JSON body with the `Content-Type: application/json` header.

### Example request body (POST / PUT)

```json
{
  "name": "John Smith",
  "email": "john@example.com",
  "professionalTitle": "Software Developer",
  "biography": "I am interested in backend web development.",
  "skills": ["JavaScript", "Node.js", "Express.js"]
}
```

The POST endpoint generates the profile ID automatically. PUT requires all four text fields; omitting skills replaces the previous skills list with an empty array.

### Example successful response (POST — 201 Created)

```json
{
  "id": 1,
  "name": "John Smith",
  "email": "john@example.com",
  "professionalTitle": "Software Developer",
  "biography": "I am interested in backend web development.",
  "skills": ["JavaScript", "Node.js", "Express.js"]
}
```

### Error responses

| Status code | Meaning | Example |
| --- | --- | --- |
| 400 Bad Request | Invalid or malformed input | Missing required fields, invalid email, invalid ID |
| 404 Not Found | Resource or route does not exist | Profile with an unknown ID |
| 500 Internal Server Error | Unexpected server error | An unexpected exception in application logic |

Example JSON error response:

```json
{
  "error": "Profile not found"
}
```

## 4. Postman Testing

The following test cases cover the main CRUD operations and invalid requests. Each screenshot should show the HTTP method, URL, status code and JSON response. For POST and PUT requests, it should also show the request body.

<!-- Replace each screenshot path with the real Postman screenshot. Do not claim a test was completed until you have captured the actual result. -->

### Test 1 — Create a profile (POST)

**Endpoint:** `/api/profiles`  
**Expected status:** 201 Created  
**Expected result:** A new profile is returned with an automatically generated ID.

![POST create profile — 201 Created](screenshots/POST_method.png)

### Test 2 — Retrieve all profiles (GET)

**Endpoint:** `/api/profiles`  
**Expected status:** 200 OK  
**Expected result:** An array containing the created profile is returned.

![GET retrieve all profiles — 200 OK](screenshots/GET_method.png)

### Test 3 — Retrieve a profile by ID (GET)

**Endpoint:** `/api/profiles/2`  
**Expected status:** 200 OK  
**Expected result:** The profile with ID 2 is returned.

![GET retrieve profile by ID — 200 OK](screenshots/GET_byID_method.png)

### Test 4 — Update a profile (PUT)

**Endpoint:** `/api/profiles/1`  
**Expected status:** 200 OK  
**Expected result:** The profile is updated with the new information while keeping its original ID.

For example, resend the complete JSON body with a different professional title or skills list.

![PUT update profile — 200 OK](screenshots/PUT_byID_method.png)

### Test 5 — Validate required fields (POST)

**Endpoint:** `/api/profiles`  
**Expected status:** 400 Bad Request  
**Expected result:** A request with a missing required field, such as `name`, is rejected with a clear JSON error message.

![POST missing required field — 400 Bad Request](screenshots/POST_validateField_method.png)

### Test 6 — Validate an invalid email (POST)

**Endpoint:** `/api/profiles`  
**Expected status:** 400 Bad Request  
**Expected result:** A request with an incorrectly formatted email is rejected.

![POST invalid email — 400 Bad Request](screenshots/POST_validateField_method.png)

### Test 7 — Validate an invalid ID (GET)

**Endpoint:** `/api/profiles/miras`  
**Expected status:** 400 Bad Request  
**Expected result:** The request is rejected because the ID is not a positive integer.

![GET invalid ID — 400 Bad Request](screenshots/GET_byIDnotValid_method.png)

### Test 8 — Retrieve a nonexistent profile (GET)

**Endpoint:** `/api/profiles/3`  
**Expected status:** 404 Not Found  
**Expected result:** The API returns a JSON error indicating that the profile was not found.

![GET nonexistent profile — 404 Not Found](screenshots/GET_byIDnotFound_method.png)

### Test 9 — Request an unknown route (GET)

**Endpoint:** `/api/names`  
**Expected status:** 404 Not Found  
**Expected result:** The centralized error handler returns a route-not-found error.

![GET unknown route — 404 Not Found](screenshots/NonExistentRoute_method.png)

### Test 10 — Delete a profile (DELETE)

**Endpoint:** `/api/profiles/1`  
**Expected status:** 200 OK  
**Expected result:** A success message and the deleted profile are returned.

![DELETE profile — 200 OK](screenshots/DELETE_byID_method.png)

### Test 11 — Verify deletion (GET)

**Endpoint:** `/api/profiles/1`  
**Expected status:** 404 Not Found  
**Expected result:** The deleted profile can no longer be retrieved.

![GET deleted profile — 404 Not Found](screenshots/GET_verifyDelete_method.png)

### Test 12 — Handle malformed JSON (POST)

**Endpoint:** `/api/profiles`  
**Expected status:** 400 Bad Request  
**Expected result:** An incomplete JSON body is rejected with an invalid-JSON error.

![POST malformed JSON — 400 Bad Request](screenshots/POST_notJSON_method.png)

The 500 error handler also supplies a generic JSON response if an unexpected exception occurs. This behavior can be checked separately using a controlled, temporary fault during development; the fault should not remain in the submitted application.

## 5. Final Reflection

During this assignment, I developed a backend application using Node.js and Express.js and organized it according to MVC principles. Separating the model, controller and routing logic helped me understand how requests travel through an application and made the code easier to maintain.

Implementing validation middleware and centralized error handling demonstrated how to prevent invalid data from entering the application and return clear responses to clients. The project also helped me understand the differences between GET, POST, PUT and DELETE requests and the importance of using appropriate HTTP status codes.

A limitation of the current implementation is that profiles are stored in memory. In a future version, I would connect the application to a database to provide persistent storage and add automated tests to verify the API after each change.
