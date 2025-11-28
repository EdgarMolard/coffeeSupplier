const Coffee = require("../models/coffee.model.js");


const {body, validationResult} = require("express-validator");


exports.create = [

    // Validate and sanitize the name field.
    body('libelle', 'The coffee libelle is required').trim().isLength({min: 1}).escape(),
    body('pays', 'The coffee pays is required').trim().isLength({min: 1}).escape(),
    body('torrefaction', 'The coffee torrefaction is required').trim().isLength({min: 1}).escape(),
    body('format', 'The coffee format is required').trim().isLength({min: 1}).escape(),

    // Process request after validation and sanitization.
    (req, res, next) => {

        // Extract the validation errors from a request.
        const errors = validationResult(req);

        // Create a genre object with escaped and trimmed data.
        const coffee = new Coffee(req.body);

        if (!errors.isEmpty()) {
            // There are errors. Render the form again with sanitized values/error messages.
            res.render('coffee-add', {title: 'Create Genre', coffee: coffee, errors: errors.array()});
        } else {
            // Data from form is valid., save to db
            Coffee.create(coffee, (err, data) => {
                if (err)
                    res.render("500", {message: `Error occurred while creating the Coffee.`});
                else res.redirect("/coffees");
            });
        }
    }
];

exports.findAll = (req, res) => {
    Coffee.getAll((err, data) => {
        if (err)
            res.render("500", {message: "The was a problem retrieving the list of coffees"});
        else res.render("coffee-list-all", {coffees: data});
    });
};

exports.findOne = (req, res) => {
    Coffee.findById(req.params.id, (err, data) => {
        if (err) {
            if (err.kind === "not_found") {
                res.status(404).send({
                    message: `Not found Coffee with id ${req.params.id}.`
                });
            } else {
                res.render("500", {message: `Error retrieving Coffee with id ${req.params.id}`});
            }
        } else res.render("coffee-update", {coffee: data});
    });
};


exports.update = [

    // Validate and sanitize the name field.
    body('libelle', 'The coffee libelle is required').trim().isLength({min: 1}).escape(),
    body('pays', 'The coffee pays is required').trim().isLength({min: 1}).escape(),
    body('torrefaction', 'The coffee torrefaction is required').trim().isLength({min: 1}).escape(),
    body('format', 'The coffee format is required').trim().isLength({min: 1}).escape(),

    // Process request after validation and sanitization.
    (req, res, next) => {

        // Extract the validation errors from a request.
        const errors = validationResult(req);

        // Create a genre object with escaped and trimmed data.
        const coffee = new Coffee(req.body);
        coffee.i;

        if (!errors.isEmpty()) {
            // There are errors. Render the form again with sanitized values/error messages.
            res.render('coffee-update', {coffee: coffee, errors: errors.array()});
        } else {
            // Data from form is valid., save to db
            Coffee.updateById(
                req.body.id,
                coffee,
                (err, data) => {
                    if (err) {
                        if (err.kind === "not_found") {
                            res.status(404).send({
                                message: `Coffee with id ${req.body.id} Not found.`
                            });
                        } else {
                            res.render("500", {message: `Error updating Coffee with id ${req.body.id}`});
                        }
                    } else res.redirect("/coffees");
                }
            );
        }
    }
];

exports.remove = (req, res) => {
    Coffee.delete(req.params.id, (err, data) => {
        if (err) {
            if (err.kind === "not_found") {
                res.status(404).send({
                    message: `Not found Coffee with id ${req.params.id}.`
                });
            } else {
                res.render("500", {message: `Could not delete Coffee with id ${req.body.id}`});
            }
        } else res.redirect("/coffees");
    });
};

exports.removeAll = (req, res) => {
    Coffee.removeAll((err, data) => {
        if (err)
            res.render("500", {message: `Some error occurred while removing all coffees.`});
        else res.send({message: `All Coffees were deleted successfully!`});
    });
};