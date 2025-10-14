var express = require("express")
const authmiddleWare = require("../middleWare/home-MIddleWare")
const adminMiddleWare = require("../middleWare/admin-middleWare")
var router = express.Router()
router.get("/admin",authmiddleWare,adminMiddleWare,(req,res)=>{
    res.json({message : "WELCOME TO THE ADMIN PAGE"})
    
})
module.exports = router