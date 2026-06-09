# CabDrive Backend — User Routes Documentation

This document describes the **User** routes, especially:
- `POST /users/register`

Base URL (default):
- `http://localhost:3000`

---

## 1) Register User
### `POST /users/register`

Creates a new user account and returns:
- a JWT token
- the created user object

> Route is mounted as `app.use('/users', userRoutes)` and `router.post('/register', ...)`.

#### Request Headers
- `Content-Type: application/json`

#### Request Body (JSON)
```json
{
  "fullname": {
    "firstname": "Aashish",
    "lastname": "Kumar"
  },
  "email": "aashish@example.com",
  "password": "mypassword"
}
```

##### Validation Rules (from `user.routes.js`)
- `email` must be a valid email (`express-validator`)
- `fullname.firstname` must be at least **3** characters
- `password` must be at least **6** characters

> Note: `user.controller.js` destructures `{ fullname, email, password }` and expects:
> - `fullname.firstname`
> - `fullname.lastname`
>
> If `fullname` / `firstname` / `lastname` are missing, Mongoose schema requirements may fail.

#### Example Request
```bash
curl -X POST "http://localhost:3000/users/register" \
  -H "Content-Type: application/json" \
  -d '{
    "fullname": {"firstname":"Aashish","lastname":"Kumar"},
    "email":"aashish@example.com",
    "password":"mypassword"
  }'
```

#### Success Response
##### `200 OK`
```json
{
  "status": "success",
  "token": "<jwt-token>",
  "user": {
    "_id": "<user-id>",
    "fullname": {
      "firstname": "Aashish",
      "lastname": "Kumar"
    },
    "email": "aashish@example.com",
    "socketId": null
  }
}
```

Where `token` is generated using:
- `jwt.sign({ _id: this._id }, process.env.JWT_SECRET)`

#### Error Responses

##### `400 Bad Request` — Validation Errors
This is returned when `express-validator` fails.

```json
{
  "errors": [
    {
      "type": "field",
      "value": "not-an-email",
      "msg": "give a valid email",
      "path": "email",
      "location": "body"
    }
  ]
}
```

Common validation failures:
- Invalid email
- `fullname.firstname` shorter than 3 chars
- `password` shorter than 6 chars

##### Potential `500 Internal Server Error` — Runtime/DB Issues
The current controller does not catch exceptions and uses async operations that may throw (e.g., database errors).

Typical shape (not implemented explicitly in the controller, but may occur):
```json
{
  "error": "<server error message>"
}
```

---

## Notes / Implementation Details
- Password is hashed before saving:
  - `userModel.generatePassword(password)` uses `bcrypt.hash(password, 10)`
- Password field is not returned from MongoDB because in the schema:
  - `password: { select: false }`
- JWT secret must be set in environment:
  - `JWT_SECRET`

---

## Health Check
### `GET /users/`
Returns a simple message.

##### `200 OK`
```json
"Server working fine for user routes"
```

