const { Router } = require("express");
const loginRouter = Router();
const authController = require("../controllers/AuthController");
const inputValidation = require("../validators/inputValidation");
const validateRequest = require("../validators/validateRequest");

loginRouter.post(
    "/login",
    inputValidation.validateLogin,
    validateRequest,
    authController.loginUser
);
loginRouter.get("/protected", authController.secureUser);
loginRouter.post("/logout", authController.logoutUser);

module.exports = loginRouter;
