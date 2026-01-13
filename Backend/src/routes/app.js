const express = require("express");
const app = express();

const routes = require("./routes");
const errorMiddleware = require("./middlewares/error.middleware");

app.use(express.json());

app.use("/api", routes);

app.use(errorMiddleware);

module.exports = app;
