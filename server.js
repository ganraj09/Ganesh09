// server.js

const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = 3000;
const path = require("path");




// Import routes
const videoUploadRoute = require("./routes/uploads");
// Serve the uploads folder statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// Use routes
app.use("/api", videoUploadRoute);


// Middleware to parse JSON
app.use(express.json());

//static Folder for Image Access
app.use("/uploads",express.static("uploads"));



//mongodb connection
app.use(express.json());


const mongoURL = "mongodb+srv://ganeshtikke009:ganesh12345@cluster09.wufi8dn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster09"

mongoose.connect(mongoURL)
  .then(() => {
    console.log(" mongo db connected");
  })
  .catch((error) => {
    console.error("Error", error);
  });



app.get("/", (req, res) => {
  res.send("Api Working Fine");
});

const userRoutes = require("./routes/UserRoutes");
app.use("/api", userRoutes);

//for register the user
const userAuth = require("./routes/auth");
app.use("/api", userAuth);


// Image upload route
const uploadRoute = require("./routes/uploads"); //  import upload route
app.use("/api", uploadRoute); //  mount it on /api/upload

// Start the server
app.listen(3000,'0.0.0.0',() => {
  console.log("server running on http://localhost:" + PORT);

});


