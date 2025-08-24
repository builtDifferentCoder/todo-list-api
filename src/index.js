require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const helmet = require("helmet");
const userRoutes = require("./routes/userRoutes");
const todoRoutes = require("./routes/todoRoutes");

app.use(helmet());
app.use(cors());
app.use(express.json());
//user routes
app.use("/", userRoutes);
app.use("/", todoRoutes);

const connectToDB = require("./db/db");

connectToDB().then(() => {});

const PORT = process.env.PORT || 2500;
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
