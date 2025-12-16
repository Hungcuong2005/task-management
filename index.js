const express = require("express");
const bodyParser = require("body-parser");
const database = require("./config/database")

require("dotenv").config();

const app = express();
const port = process.env.PORT;
database.connect();

app.use(bodyParser.json());

const taskRoute = require("./api/v1/routes/task.route");

app.use("/api/v1/task", taskRoute);



app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});