const mongoose = require("mongoose");
async function connectTomongoose(databaseName) {
  try {
    await mongoose.connect(`mongodb+srv://mulipritam358_db_user:SlYIy7ier3IeFLLm@cluster0.ujowygf.mongodb.net`, {
      dbName: "Authentication-Services"
    } , {
      maxPoolSize: 20,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      waitQueueTimeoutMS: 3000,
    });
    console.log("mongoDB connected");
  } catch (error) {
    process.exit(1);
  }

//   return mongoose.connect(`mongodb://localhost:27017/${databaseName}`);
}

module.exports = { connectTomongoose };
