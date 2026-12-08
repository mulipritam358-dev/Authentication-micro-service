const express = require("express");
const cors = require("cors");
const app = express();
const constants = require("./constants/constant")
const {connectTomongoose} = require("./connect")
const {databaseName} = require("./config") 
const AuthRoute = require("./Route/AuthRoute")
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

app.use(express.json())

app.use("/api/auth-services", AuthRoute)

async function startServer() {
  try {
    await connectTomongoose(process.env.databaseName);
    app.listen(constants.constants.PORT, () =>
      console.log(`server connected ${constants.constants.PORT}`),
    );
  } catch (error) {
    console.error("Failed to connect to MongoDB or initialize rooms:", error);
    process.exitCode = 1;
  }
}

startServer();