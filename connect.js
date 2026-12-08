const mongoose = require('mongoose')
async function connectTomongoose(databaseName) {
    console.log("database", databaseName)
    return mongoose.connect(`mongodb://localhost:27017/${databaseName}`)
}

module.exports = { connectTomongoose }