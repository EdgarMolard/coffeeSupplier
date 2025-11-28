const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors")
const supplier = require("./app/controller/supplier.controller");
const coffee = require("./app/controller/coffee.controller");
const app = express();
const mustacheExpress = require("mustache-express")
const favicon = require('serve-favicon');

// parse requests of content-type: application/json
app.use(bodyParser.json());
// parse requests of content-type: application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({extended: true}));
app.use(cors());
app.options("*", cors());
app.engine("html", mustacheExpress())
app.set("view engine", "html")
app.set("views", __dirname + "/views")
app.use(express.static('public'));
app.use(favicon(__dirname + "/public/img/favicon.ico"));

// ==================== HOME ====================
app.get("/", (req, res) => {
    res.render("home", {});
});

// ==================== SUPPLIER ROUTES ====================
// List all suppliers
app.get("/suppliers/", supplier.findAll);
// Show the add supplier form
app.get("/supplier-add", (req, res) => {
    res.render("supplier-add", {});
});
// Receive the add supplier POST
app.post("/supplier-add", supplier.create);
// Show the update supplier form
app.get("/supplier-update/:id", supplier.findOne);
// Receive the update supplier POST
app.post("/supplier-update", supplier.update);
// Receive the POST to delete a supplier
app.post("/supplier-remove/:id", supplier.remove);

// ==================== COFFEE ROUTES ====================
// List all coffees
app.get("/coffees/", coffee.findAll);
// Show the add coffee form
app.get("/coffee-add", (req, res) => {
    res.render("coffee-add", {});
});
// Receive the add coffee POST
app.post("/coffee-add", coffee.create);
// Show the update coffee form
app.get("/coffee-update/:id", coffee.findOne);
// Receive the update coffee POST
app.post("/coffee-update", coffee.update);
// Receive the POST to delete a coffee
app.post("/coffee-remove/:id", coffee.remove);
// handle 404
app.use(function (req, res, next) {
    res.status(404).render("404", {});
})


// set port, listen for requests
const app_port = process.env.APP_PORT || 3000
app.listen(app_port, () => {
    console.log(`Server is running on port ${app_port}.`);
});