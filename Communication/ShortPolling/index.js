const express = require("express");
const app = express();

// Enable CORS for all origins (needed when opening HTML as a file)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

let data = "Intial Data";
app.get("/", (req, res) => {
  res.json({ data });
});
app.get("/update", (req, res) => {
  data = "Data Updated";
  res.json({ data });
});
app.listen(3002, () => {
  console.log("Server Started on http://localhost:3002");
});
