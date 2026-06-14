var express = require("express");
var bodyparser = require("body-parser");
var upload = require("express-fileupload");
var exe = require("./conection");
var path = require("path");

var user_route = require("./route/user");
var admin_route = require("./route/admin");

var app = express();

app.use(bodyparser.urlencoded({ extended: true }));
app.use(upload());

// Static files
app.use(express.static(path.join(__dirname, "public")));

// **View engine set करा**
app.set("view engine", "ejs");                
app.set("views", path.join(__dirname, "views"));  

app.use("/", user_route);
app.use("/admin", admin_route);


app.listen(1000)
