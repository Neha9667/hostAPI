const mongoose = require("mongoose");

// uri =
//   "mongodb+srv://nehasharma96672_db_user:MzDXskpqCW2S4LQm@nehaapi.haxozuv.mongodb.net/NehaAPI?retryWrites=true&w=majority&appName=NehaAPI";

// pass as a parameter
const connectDB = (uri) => {
  console.log("connect db");

  // return mongoose.connect(uri, options, callback);
  return mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
};
module.exports = connectDB;
