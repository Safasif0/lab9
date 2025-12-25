const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/CourseRouter");

const app = express();

/* Middleware */
app.use(express.json());

/* MongoDB connection */
mongoose
  .connect("mongodb://127.0.0.1:27017/courseDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

/* Routes */
app.use("/api/courses", courseRouter);

/* Start server */
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  mongoose
  .connect("mongodb://127.0.0.1:27017/courseDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

});
