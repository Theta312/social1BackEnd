const jwt = require('jsonwebtoken');


const isAuthenticated = (req,res,next) => {
    try {
        const { token } = req.header;
        //verify token
        const user = jwt.verify(token, process.env.SECRET_KEY);
        req.user = user;
        next();
        return
    } catch(e) {
        let err = new Error('Authentication failed. Please log-In');
        err.status = 401;
        next(err);
        return;
    }
};


const isAuthorized = (...rolesAccepted) => {
    try {} catch(e) {
        console.log(e)
    }
    return (req,res,next) => {
        const { role } = req.user;
        if (!rolesAccepted.includes(role)) {
            let err = new Error('You are not authorized!');
            err.status = 403;
            next(err);
            return;
        } else {
            next()
        }
    }
}

module.exports= {
    isAuthenticated,
    isAuthorized
}