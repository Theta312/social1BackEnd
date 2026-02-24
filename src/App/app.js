const express = require('express');
const app = express();
const morgan = require('morgan');


//------import routes
const userRouter = require('../Server/userServer.js');





//------middleware
app.use(express.json());

//app.use(express.urlencoded({ extended: false }))
app.use(morgan('dev'));

app.get('/', (req,res,next) => {
    res.json({
        status: 'OK',
        message: 'Social Media App is working'
    })
});


//------routes
app.use('/', userRouter)





//------error middleware
app.use((err,req,res,next) => {
    const status = err.status || 500;
    res.status(status).send({
        status,
        message: err.message
    })
});

module.exports = app;