const express = require("express")
const authRoute = express.Router();

const authenticationMiddleware = require(".././middleware/auth.middleware");
const authControllers = require(".././controllers/auth.controller");

authRoute.post("/register", authControllers.authRegisterController);
authRoute.post("/login", authControllers.authLoginController);
authRoute.get("/getMe", authenticationMiddleware.identifyUser, authControllers.getMeController);

module.exports = authRoute;