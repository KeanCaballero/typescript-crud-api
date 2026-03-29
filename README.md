# TypeScript CRUD API

A REST API built with TypeScript, Node.js, Express, and MySQL.

## Setup Instructions

1. Clone or download the project
2. Install dependencies:
   npm install
3. Configure your database in config.json:
   - Set your MySQL host, port, user, and password
4. Run the development server:
   npm run start:dev
5. Server runs on http://localhost:4000

## Testing the API (using Postman)

| Method | URL | Description |
|--------|-----|-------------|
| POST | /users | Create a new user |
| GET | /users | Get all users |
| GET | /users/:id | Get user by ID |
| PUT | /users/:id | Update a user |
| DELETE | /users/:id | Delete a user |

## Example: Create a User
POST http://localhost:4000/users
Body:
{
  "title": "Mr",
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane@example.com",
  "password": "secret123",
  "confirmPassword": "secret123",
  "role": "User"
}
```