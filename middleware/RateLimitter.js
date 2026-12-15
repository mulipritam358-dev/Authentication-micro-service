const { rateLimit } = require('express-rate-limit')

const loginLimitUser = rateLimit({
    windowMs: 15*60*1000, 
    limit: 10, 
    standardHeaders: true, 
    legacyHeaders: false, 

    message: {
        Responce: "Too many login attempts. Account suspends temparoty. pls contact custommer care"
    }
})

module.exports = {loginLimitUser}