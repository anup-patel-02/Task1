# Task API

A RESTful CRUD API built with Node.js, Express.js, MongoDB, and Mongoose.

## Features

* Create a new task
* Get all tasks
* Get a single task by ID
* Update a task
* Delete a task
* MongoDB database integration
* Mongoose schema validation
* Error handling middleware
* Request logging middleware
* Environment variable configuration

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Dotenv
* Nodemon

---

## Project Structure

```text
task-api/
│
├── config/
│   └── db.js
│
├── models/
│   └── Task.js
│
├── controllers/
│   └── taskController.js
│
├── routes/
│   └── taskRoutes.js
│
├── middleware/
│   ├── logger.js
│   └── errorHandler.js
│
├── postman/
│   └── TaskAPI.postman_collection.json
│
├── .env
├── .env.example
├── README.md
├── package.json
└── server.js
```

---

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Move into the project directory:

```bash
cd task-api
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory.

Example:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskdb
```

For MongoDB Atlas:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskdb
```

---

## Running the Application

Development Mode:

```bash
npm run dev
```

Production Mode:

```bash
npm start
```

Server will run on:

```text
http://localhost:5000
```

---

## API Endpoints

### Create Task

**POST**

```http
/api/tasks
```

Request Body:

```json
{
  "title": "Learn Express",
  "description": "Build CRUD API",
  "status": "pending"
}
```

---

### Get All Tasks

**GET**

```http
/api/tasks
```

---

### Get Single Task

**GET**

```http
/api/tasks/:id
```

Example:

```http
/api/tasks/684e5f7c1234567890abcd
```

---

### Update Task

**PUT**

```http
/api/tasks/:id
```

Request Body:

```json
{
  "status": "completed"
}
```

---

### Delete Task

**DELETE**

```http
/api/tasks/:id
```

---

## Task Schema

```json
{
  "title": "String",
  "description": "String",
  "status": "pending | completed",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Validation Rules

| Field       | Rule                           |
| ----------- | ------------------------------ |
| title       | Required, minimum 3 characters |
| description | Required                       |
| status      | Must be pending or completed   |

---

## Error Handling

The API handles:

* Invalid MongoDB IDs
* Validation errors
* Resource not found errors
* Database connection errors
* Internal server errors

Example:

```json
{
  "success": false,
  "message": "Task not found"
}
```

---

## Logging

Every request is logged.

Example:

```text
GET /api/tasks
POST /api/tasks
PUT /api/tasks/123
DELETE /api/tasks/123
```

---

## Testing

All API endpoints can be tested using Postman.

The exported Postman collection is available in:

```text
postman/TaskAPI.postman_collection.json
```

---

## Sample Response

```json
{
  "success": true,
  "data": {
    "_id": "684e5f7c1234567890abcd",
    "title": "Learn Express",
    "description": "Build CRUD API",
    "status": "pending"
  }
}
```

---

## Author

Abhinav Pandey

Built as a CRUD API assignment using Express.js, MongoDB, and Mongoose.
