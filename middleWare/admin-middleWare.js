var adminMiddleWare = (req,res,next)=>{
    var userType = req.user.role
    if(userType != "admin"){
       return res.status(401).json({message : "users not allowed "})
    }
    next()
}
module.exports = adminMiddleWare