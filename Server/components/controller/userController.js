import express from "express";
import User from "../model/userModel.js";

const router = express.Router();

// Test route
router.get("/test", (request, response) => {
  response.status(200).send({ message: "Hello World!!!" });
});

// Fetch all users
router.get("/", (request, response) => {
  User.find()
    .then(users => response.json(users))
    .catch(error => {
      console.error("Error:", error);
      response.status(400).json({ error: String(error) });
    });
});

router.post('/register', (request, response) => {
  const {username, password, firstName, lastName } = request.body;
  const user = new User({
    username,
    password,
    firstName,
    lastName,
  })

  try{
    user.save();
    response.status(201).send({
      message: 'User created successfully',
      status: true,
    });
  } catch (error) {
    response.status(500).send({
      message: "Unable to create user",
      status: false,
    })
  }
});

// Login route
router.post("/login", (request, response) => {
  const { username, password } = request.body;

  User.findOne({
    username: request.body.username
  })
    .then((user) => {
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
    })
    .catch((error) => {
      console.log(error);
      response.status(500).send({
        message: 'Incorrect credentials',
        success: false
      });
    });
});

router.put('/update/:id', (request, response) => {
  User.findById(request.params.id)
    .then((user) => {
      user.username = request.body.username;
      user.password = request.body.password;
      user.firstName = request.body.firstName;
      user.lastName = request.body.lastName;

      user.save()
        .then((result) => {
          response.status(201).send({
            message: "User updated successfully",
            success: true,
          });
        })
        .catch((error) => {
          console.log(error);
          response.status(500).send({
            message: "User update failed",
            success: false
          });
        });
    })
    .catch((error) => {
      response.status(500).send({
        Error: error
      });
    });
});

router.delete('/:id', (request, response) => {
  User.findByIdAndDelete(request.params.id).then(() => {
    response.status(201).send({
      message: "User deleted successfully",
      success: true,
    });
  }).catch((error) => {
    response.status(500).send({
      message: "No User Found",
      success: false
    });
  });
});

export default router;
