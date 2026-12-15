const express = require('express')
const router = express.Router();
const {handleCreateUser, handleLogoin} = require("../Controller/AuthController")
const {loginLimitUser} = require("../middleware/RateLimitter")

router.post("/user", handleCreateUser)
router.post("/user-login", loginLimitUser, handleLogoin)

module.exports = router