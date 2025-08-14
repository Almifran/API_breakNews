const route = require('express').Router();
const userControllers = require("../controllers/user.controllers");
//route.get("/",userControllers.helloWord);
route.post("/",userControllers.creat);
module.exports = { route };