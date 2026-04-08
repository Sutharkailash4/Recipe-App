const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authenticationRoutes = require("./routes/auth.routes");

app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.use("/api/auth", authenticationRoutes);

module.exports = app;