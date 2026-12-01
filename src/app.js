//server ko instance create krna or middleware/routes /api ko use krna

const express = require("express");

const app = express()

app.use(express.json())


module.exports = app