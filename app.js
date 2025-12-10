var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const cors = require("cors");
require("./websock");

const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

var indexRouter = require("./routes/index");

var app = express();

app.use(cors());

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
// Swagger set up
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Express API",
      version: "1.0.0",
      description: "A sample API",
    },
    servers: [
      {
        url: `http://10.32.133.89:${process.env.PORT || 3000}`,
      },
    ],
  },
  apis: ["./routes/*.js"],
};
const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
var cron = require('node-cron');
const Counter = require("./models/counter");
const Ledger = require("./models/Ledger");

cron.schedule('* * * * *', async() => {
  console.log('running a task every 10 sec');
  const counters = await Counter.getAll();
  counters.map(async machineCt => {
    const machine_nm = machineCt.machine_nm
    const ledgers = await Ledger.getByMcId(machine_nm)
    const responseUpdate = await Ledger.update(ledgers.ledger_id, {last_counter: machineCt.counter, changed_dt: 'NOW()'})
    console.log(responseUpdate);
    console.log(ledgers);
  })
  console.log(counters);
  console.table(counters)
});

module.exports = app;
