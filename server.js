const express = require("express");
const path = require("path");
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public"))); //direct server to redirect any static files (js, css, images) to the public folder

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.get("/about", (req, res) => {
  res.render("about.ejs");
});

app.get("/contact", (req, res) => {
  res.render("contact.ejs");
});

app.get("/admin", (req, res) => {
  res.render("admindashboard.ejs");
});

app.get("/driver", (req, res) => {
  res.render("driverdashboard.ejs");
});

app.get("/login", (req, res) => {
  res.render("login.ejs");
});

app.get("/register/admin", (req, res) => {
  res.render("registeradmin.ejs");
});

app.get("/register/driver", (req, res) => {
  res.render("registerdriver.ejs");
});
//routes to load pages

app.listen(3000, () => {
  console.log("Server is live on port 3000");
});
