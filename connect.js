const mongoose = require("mongoose");
async function connectTomongoose(databaseName) {
  try {
    await mongoose.connect(`mongodb://localhost:27017/${databaseName}`, {
      maxPoolSize: 20,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      waitQueueTimeoutMS: 3000,
    });

    console.log("mongoDB connected");
  } catch (error) {
    console.error("Database connection failed");
    process.exit(1);
  }

//   return mongoose.connect(`mongodb://localhost:27017/${databaseName}`);
}

module.exports = { connectTomongoose };
