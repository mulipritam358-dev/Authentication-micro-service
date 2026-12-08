const express = require('express')
const router = express.Router();
const {handleCreateUser} = require("../Controller/AuthController")

router.post("/user", handleCreateUser)

module.exports = router