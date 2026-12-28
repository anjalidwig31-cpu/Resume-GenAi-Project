const express = require('express')
const authController = require( "../Controllers/auth.controller")

const authRouter = express.Router()
//JsDoc Comments
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public 
 */

authRouter.post("/register", authController.registerUserController)

module.exports = authRouter