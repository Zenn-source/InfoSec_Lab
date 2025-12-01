
import express from "express";
import cors from 'cors';
import bodyParser from "body-parser";
import dbConnect from './components/middleware/dbConnect.js'
import userController from './components/controller/userController.js';

const app = express();
const port = 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

// Initialize MongoDB connection
dbConnect();

app.use('/user', userController);

// Test route
app.get("/test", (request, response) => {
  response.status(200).send({ message: "Hello World!!!" });
});

app.get('/', (request, response) => {
  response.send('Hello');
});

// Login route
app.post("/login", (request, response) => {
  const username = request.body.username;
  const password = request.body.password;

  if (username === "User" && password === "1234") {
    return response.status(201).send({
      message: `Hello ${username}`,
      success: true,
    });
  } else {
    return response.json({
      message: "Incorrect credentials",
      success: false,
    });
  }
});

// Start server
app.listen(port, err => {
  console.log(`Server running on http://localhost:${port}`);
});
