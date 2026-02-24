const express = require('express');
const app = express();
const morgan = require('morgan');

//------import routes

//------middleware
app.use(express.json())
//app.use(express.urlencoded({ extended: false }))
app.use(morgan('dev'));


//------routes


module.exports = app;