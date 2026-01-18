const controller = require('../controller./userController')
const express = require("express")
const routerz = express.Router()

routerz.post("/datapost", controller.createUser)
routerz.get("/getdata", controller.allData)

module.exports = routerz