const bcrypt = require("bcrypt");
const User = require("../models/User");

exports.register = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  User.findUserByEmail(email, (err, user) => {
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    User.createUser(email, hashedPassword, (err) => {
      if (err) {
        return res.status(500).json({ message: "Error creating user" });
      }

      res.status(201).json({ message: "User registered successfully" });
    });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  User.findUserByEmail(email, (err, user) => {
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = bcrypt.compareSync(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email
      }
    });
  });
};

exports.updateUser = (req, res) => {
  const userId = req.params.id;
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  User.updateUser(userId, email, (err) => {
    if (err) {
      return res.status(500).json({ message: "Error updating user" });
    }

    res.json({ message: "User updated successfully" });
  });
};

