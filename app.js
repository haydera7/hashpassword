//jshint esversion:6
/*const express = require("express");
const mongoose = require("mongoose");
const ejs = require("ejs");
const bodyparser = require("body-parser");
 
const app = express();
app.use(express.static("public"));
app.set('view engine','ejs');
app.use(bodyparser.urlencoded ({
    extended : true
}));


//mongoose.connect("mongodb+srv://haydermohamed7:hay12345678@cluster0.hdqiaud.mongodb.net/userDB",{useNewUrlParser:true});
mongoose.connect(
  "mongodb+srv://haydermohamed7:hay12345678@cluster0.hdqiaud.mongodb.net/userDB"
)
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ MongoDB error:", err));

 const userSchema = {
    email : String,
    password : String
 }; 
 const User = new  mongoose.model("User",userSchema);

app.get("/",function(req,res){
    res.render("home");
});
app.get("/login",function(req,res){
     res.render("login");
});
app.get("/register",function(req,res){
    res.render("register");
});

app.post("/register", async function(req, res) {
  try {
    const newUser = new User({
      email: req.body.username,
      password: req.body.password
    });

    await newUser.save();  // ✅ no callback
    console.log("✅ User registered:", req.body.username);
    res.render("secrets");

  } catch (err) {
    console.log("❌ Error saving user:", err);
    res.send("Error saving user.");
  }
});



 app.listen(3000, function () {
  console.log("✅ Server is running on port 3000");
});

*/ 
//jshint esversion:6
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const ejs = require("ejs");
const bodyParser = require("body-parser");
const encrypt = require("mongoose-encryption");
const app = express();

app.use(express.static("public"));
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to MongoDB Atlas
mongoose.connect(
  "mongodb+srv://haydermohamed7:hay12345678@cluster0.hdqiaud.mongodb.net/userDB"
)
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ MongoDB error:", err));
console.log(process.env.SECRET);
// Proper schema definition
const userSchema = new mongoose.Schema({
  email: String,
  password: String
});

// You should store this securely
userSchema.plugin(encrypt, { secret: process.env.SECRET, encryptedFields: ["password"] });
const User = mongoose.model("User", userSchema);




// Routes
app.get("/", (req, res) => {
  res.render("home");
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/register", (req, res) => {
  res.render("register");
});

// Register POST
app.post("/register", async (req, res) => {
  try {
    const newUser = new User({
      email: req.body.username,
      password: req.body.password
    });

    // ⚡ Must not pass a callback
    await newUser.save();

    console.log("✅ User registered:", req.body.username);
    res.render("secrets");

  } catch (err) {
    console.log("❌ Error saving user:", err);
    res.send("Error saving user.");
  }
});
/*app.post("/login",function(req,res){
    const username = req.body.username;
    const password = req.body.password;

User.findOne({email : username},function(err,founduser){
    if(err){
        console.log(err);
    }else {
        if(founduser){
            if(founduser.password === password){
                res.render("secrets");
            }
        }
    }
});
});*/
app.post("/login", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  try {
    const foundUser = await User.findOne({ email: username });

    if (!foundUser) {
      return res.send("❌ User not found. Please register first.");
    }

    if (foundUser.password === password) {
      return res.render("secrets"); // Successful login
    } else {
      return res.send("❌ Incorrect password.");
    }
  } catch (err) {
    console.log("❌ Login error:", err);
    res.send("❌ Error logging in.");
  }
});


// Start server
app.listen(3000, () => {
  console.log("✅ Server is running on port 3000");
});
