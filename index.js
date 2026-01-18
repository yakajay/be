const express = require("express")
const app = express()
const mongoose = require("mongoose")
const dotenv = require("dotenv")
const router = require("./routes/userRoutes")
const cors = require("cors")

dotenv.config()

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.mongouri) // here we are connecting the DB
.then(() => {
    console.log("Db Connected");
})

app.use("/api/users", router) // Creating the route with URL.

app.listen("5011", () => {})