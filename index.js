require("dotenv").config()
var express = require("express")

var connectTodataBase = require("./dataBase/user")
var userRoute = require("./routes/user-Routes")
var app = express()
//connect to thye dataBase
connectTodataBase()
//add the middle ware
app.use(express.json())
app.use("/api/auth",userRoute)


var PORT = process.env.PORT || 7000
app.listen(PORT,()=>{
    console.log("THE SERVER IS RUNNIBG");
    
})