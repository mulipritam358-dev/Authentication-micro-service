const express = require("express");
const cors = require("cors");
const app = express();
const constants = require("./constants/constant")
const {connectTomongoose} = require("./connect")
const {databaseName} = require("./config") 
const AuthRoute = require("./Route/AuthRoute")
const env = require("dotenv").config();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

app.use(express.json())
const PORT = process.env.PORT || 8080;

app.use("/api/auth-services", AuthRoute)

async function startServer() {
  try {
    await connectTomongoose(process.env.databaseName);
    // app.listen(constants.constants.PORT, () =>
    //   console.log(`server connected ${constants.constants.PORT}`),
    // );

    app.listen(PORT, "0.0.0.0", () => {
  console.log(`Auth Service running on port ${PORT}`);
});
  } catch (error) {
    console.error("Failed to connect to MongoDB or initialize rooms:", error);
    process.exitCode = 1;
  }
}

startServer();