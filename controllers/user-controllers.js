var user = require("../model/user-model")
var bcrypt = require("bcrypt")
var webToken = require("jsonwebtoken")
//register controller
var register = async(req,res)=>{
    try{
    //extract the user information
    var {userName,email,password,role} = req.body
    // checkWhere the userName and email exists
    var userExists = await user.findOne({$or : [{userName},{email}]})
    if(userExists){
        return res.status(400).json({message : "user Exists"})
    }
    //generate  a salt and hash the password
    var salt = await bcrypt.genSalt(10)
    var hashPassWord = await bcrypt.hash(password,salt)
    //create a new user in the data Base
    var myUser = await user.create({
        userName,
        email ,
        password : hashPassWord,
        role
    })
    //send the successfull response
    if(myUser){
        return res.status(201).json({message : "Created a new User"})
    }else{
        return res.status(404).json({message : "Cannot created"})
    }
    }catch(error){
        console.log("error",error);
   }
}
var login = async(req,res)=>{
    //collect the user name and the password
    var {userName,passwaord} = req.body
    //check wheather the user exista or not
    var userThere = await user.findOne({userName})
    if(!userThere){
        return res.status(400).json({message : "Invalid User Name or Password"})
    }
    var isPassword = await bcrypt.compare(passwaord,userThere.passwaord)
    if(isPassword){
        return res.status(400).json({message : "Invalid user Name or Password"})
    }
    var generateToken = webToken.sign({
        userName : userThere._id,
        email : userThere.email,
        role : userThere.passwaord
    },process.env.JSON_WEB_TOKEN,{expiresIn : "10m"})
    res.status(200).json({message : "Login successfull",token : generateToken})
}
module.exports = {
    register,
    login
}