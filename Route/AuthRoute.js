const express = require('express')
const router = express.Router();
const {handleCreateUser, handleDeleteUser, handleLogoin, handleUpdateUser, handleForgotPassword} = require("../Controller/AuthController")
const {loginLimitUser} = require("../middleware/RateLimitter")
const {authenticateToken} = require("../middleware/AuthenticateToken")


router.post("/user", handleCreateUser)
router.post("/user-login", loginLimitUser, handleLogoin)
router.put("/update-user", authenticateToken, handleUpdateUser)
router.delete("/deactivate-user", authenticateToken, handleDeleteUser)
router.put("/forgot-password", handleForgotPassword)
module.exports = router