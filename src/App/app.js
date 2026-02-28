const express = require('express');
const app = express();
const morgan = require('morgan');
const path = require('path');

//------import routes
const userRouter = require('../Server/userServer.js');
const postRouter = require('../Server/postServer.js');
const commentRouter = require('../Server/commentServer.js');



//------middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', '..', 'uploads')))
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
app.use('/', postRouter);
app.use('/', commentRouter);



//------error middleware
app.use((err,req,res,next) => {
    const status = err.status || 500;
    res.status(status).send({
        status,
        message: err.message
    })
});

module.exports = app;