Contacts Management API

A RESTful Contacts Management API built with Node.js, Express, and MongoDB.
The API supports user registration and authentication using JWT and allows each user to create, view, update, and delete only their own contacts.

Features

User registration and login with JWT authentication

Password hashing with bcrypt

Create new contacts

Retrieve a list of the logged-in user’s contacts

Update existing contacts (only if owned by the user)

Delete contacts (only if owned by the user)

Centralized error handling

Environment-based configuration

Tech Stack

Node.js

Express

MongoDB + Mongoose

JWT (jsonwebtoken)

bcrypt / bcryptjs

dotenv

cors

nodemon (development)