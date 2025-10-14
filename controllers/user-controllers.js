var user = require("../model/user-model");
var bcrypt = require("bcrypt");
var webToken = require("jsonwebtoken");

// register controller
var register = async (req, res) => {
  try {
    // extract the user information
    var { userName, email, password, role } = req.body;

    // check whether the userName or email exists
    var userExists = await user.findOne({ $or: [{ userName }, { email }] });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // generate a salt and hash the password
    var salt = await bcrypt.genSalt(10);
    var hashPassWord = await bcrypt.hash(password, salt);

    // create a new user in the database
    var myUser = await user.create({
      userName,
      email,
      password: hashPassWord,
      role,
    });

    // send the successful response
    if (myUser) {
      return res.status(201).json({ message: "Created a new user" });
    } else {
      return res.status(500).json({ message: "User creation failed" });
    }
  } catch (error) {
    console.log("error", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// login controller
var login = async (req, res) => {
  try {
    // collect the user name and the password
    var { userName, password } = req.body;

    // check whether the user exists or not
    var userThere = await user.findOne({ userName });

    if (!userThere) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    // check if password exists in DB
    if (!userThere.password) {
      return res.status(500).json({ message: "User password not found in DB" });
    }

    // compare passwords
    var isPassword = await bcrypt.compare(password, userThere.password);

    if (!isPassword) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    // generate JWT
    var generateToken = webToken.sign(
      {
        userName: userThere._id,
        email: userThere.email,
        role: userThere.role,
      },
      process.env.JSON_WEB_TOKEN,
      { expiresIn: "10m" }
    );

    res.status(200).json({ message: "Login successful", token: generateToken });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  register,
  login,
};
