var express = require("express");
var authmiddleWare = require("../middleWare/home-MIddleWare");
var router = express.Router();

router.get("/home", authmiddleWare, (req, res) => {
    res.json({ message: "Welcome to the home page" });
});

module.exports = router;
