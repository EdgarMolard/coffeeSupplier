const mysql = require("mysql2");
const dbConfig = require("../config/config");
// constructor
const Coffee = function (coffee) {
    this.id = coffee.id;
    this.libelle = coffee.libelle;
    this.pays = coffee.pays;
    this.torrefaction = coffee.torrefaction;
    this.format = coffee.format;
};
// connecting on each request so the server will start without a db connection, plus
//   a simple mechanism enabling the app to recover from a momentary missing db connection
Coffee.dbConnect = () => {
    const connection = mysql.createConnection({
        host: dbConfig.APP_DB_HOST,
        user: dbConfig.APP_DB_USER,
        password: dbConfig.APP_DB_PASSWORD,
        database: dbConfig.APP_DB_NAME
    });
    connection.connect(error => {
        if (error) {
            console.log("Error connecting to Db")
            throw error;
        }
        console.log("Successfully connected to the database.");
    });
    return connection;
}

Coffee.create = (newCoffee, result) => {
    const dbConn = Coffee.dbConnect();
    dbConn.query("INSERT INTO cafe SET ?", newCoffee, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }
        console.log("created coffee: ", {id: res.insertId, ...newCoffee});
        result(null, {id: res.insertId, ...newCoffee});
    });
};

Coffee.getAll = result => {
    const dbConn = Coffee.dbConnect();
    dbConn.query("SELECT * FROM cafe", (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }
        console.log("coffees: ", res);
        result(null, res);
    });
};

Coffee.findById = (coffeeId, result) => {
    const dbConn = Coffee.dbConnect();
    dbConn.query(`SELECT * FROM cafe WHERE id = ${coffeeId}`, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }
        if (res.length) {
            console.log("found coffee: ", res[0]);
            result(null, res[0]);
            return;
        }
        result({kind: "not_found"}, null);
    });
};

Coffee.updateById = (id, coffee, result) => {
    const dbConn = Coffee.dbConnect();
    dbConn.query(
        "UPDATE cafe SET libelle = ?, pays = ?, torrefaction = ?, format = ? WHERE id = ?",
        [coffee.libelle, coffee.pays, coffee.torrefaction, coffee.format, id],
        (err, res) => {
            if (err) {
                console.log("error: ", err);
                result(err, null);
                return;
            }
            if (res.affectedRows === 0) {
                result({kind: "not_found"}, null);
                return;
            }
            console.log("updated coffee: ", {id: id, ...coffee});
            result(null, {id: id, ...coffee});
        }
    );
};

Coffee.delete = (id, result) => {
    const dbConn = Coffee.dbConnect();
    dbConn.query("DELETE FROM cafe WHERE id = ?", id, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }
        if (res.affectedRows === 0) {
            result({kind: "not_found"}, null);
            return;
        }
        console.log("deleted coffee with id: ", id);
        result(null, res);
    });
};

Coffee.removeAll = result => {
    const dbConn = Coffee.dbConnect();
    dbConn.query("DELETE FROM cafe", (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }
        console.log(`deleted ${res.affectedRows} coffees`);
        result(null, res);
    });
};

module.exports = Coffee;