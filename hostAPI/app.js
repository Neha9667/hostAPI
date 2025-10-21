// MzDXskpqCW2S4LQm
// mongodb+srv://nehasharma96672_db_user:MzDXskpqCW2S4LQm@nehaapi.haxozuv.mongodb.net/?retryWrites=true&w=majority&appName=NehaAPI
require("dotenv").config();
// creating instance
const express = require("express");
const app = express();

const connectDB = require("./db/connect");

const PORT = process.env.PORT || 5000;

const products_routes = require("./routes/products");
// for live hosting we use process.env.PORT

// The req object represents the HTTPS request and has properties for the request query string, parameters, body, and HTTP headers.
app.get("/", (req, res) => {
  res.send("Hi, I am live");
});

// middleware or to set router
app.use("/api/products", products_routes);

const start = async () => {
  try {
    // pass as a argument0
    await connectDB(process.env.MONGODB_URL);
    app.listen(PORT, () => {
      console.log(`${PORT} Yes I am connected`);
    });
  } catch (error) {
    console.log(error);
  }
};
//
start();
