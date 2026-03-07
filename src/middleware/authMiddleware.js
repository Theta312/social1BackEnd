const jwt = require('jsonwebtoken');


const isAuthenticated = (req,res,next) => {
    try {
        const { token } = req.headers
        
        //verify token
        const user = jwt.verify(token, process.env.SECRET_KEY);
        req.user = user;
        if (!req.user.loggedIn) {
          let err = new Error('User is not logged in, please log in.')
          err.status = 401;
          next(err);
          return;
        };
        next();

    } catch(e) {
        console.log(e)
        let err = new Error('Authentication failed. Please log-In');
        err.status = 401;
        next(err);
        return;
    }
};


const isAuthorized = (...rolesAccepted) => {
    try {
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
} catch(e) {
        console.log(e)
    }
}

module.exports= {
    isAuthenticated,
    isAuthorized
}