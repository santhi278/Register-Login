var jwt = require("jsonwebtoken")
var authmiddleWare = (req,res,next)=>{
    console.log("THE MIDDLE WARE IS RUNNING");
    var headerAuth = req.headers["authorization"]
    var token = headerAuth && headerAuth.split(" ")[1]
    if(!token){
        return res.status(401).json({message : "No Token"})
    }
    try{
        var decodedToken = jwt.verify(token,process.env.JSON_WEB_TOKEN)
        req.user = decodedToken
        console.log(req.user);
        next()
    }catch(error){
        return res.status(401).json({message : "Invalid Token"})
    }
} 
module.exports = authmiddleWare