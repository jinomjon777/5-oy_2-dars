const express = require("express");
const path = require("path");
require("dotenv").config()
const galleryRouter = require("./router/galery.routes");

const app = express();
const PORT=process.env.PORT || 3000
app.use(express.json());


app.use("/upload", express.static("upload"));

app.use(galleryRouter);

app.listen(PORT, () => {
  console.log("Server is runing at "+PORT);
}); 
