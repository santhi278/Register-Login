var mongoose = require("mongoose");

async function connectTodataBase() {
    try {
        await mongoose.connect(process.env.MODEL_URL);
        console.log("Connected to the database");
    } catch (error) {
        console.error("Error", error.message);
    }
}

module.exports = connectTodataBase;
