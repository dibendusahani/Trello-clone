const express = require("express");
const app = express();

const routes = require("./routes");
const {
  errorMiddleware,
  notFound,
  logger
} = require("./middlewares");

app.use(express.json());
app.use(logger);

app.use("/api", routes);

app.use(notFound);
app.use(errorMiddleware);

module.exports = app;
