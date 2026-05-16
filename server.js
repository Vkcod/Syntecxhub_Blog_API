const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const blogRoutes = require("./routes/blogRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/blogs", blogRoutes);

app.get("/", (req, res) => {
  res.send("Blog API is running...");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });