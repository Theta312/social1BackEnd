
const User = require('../Models/user.model.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async(req,res,next) => {
    try {

        //if they didnt type in all fields
        const { username, email, fullname, bio, password, role } = req.body;
        const { filename } = req.file;

        if (!username || !email || !fullname || !bio) {
            let err = new Error('Please type in all fields to register user');
            err.status = 400;
            next(err);
            return;
        };

        //find if user exist
        const userFound = await User.findOne({email: email});
        

        if (userFound) {
            let err = new Error('User already Exist, try new Email');
            err.status = 400;
            next(err);
            return;
        };

        //incrypt password
        const hashPasword = await bcrypt.hash(password, 10);

        //create user
        let newUser = await User.create({
            username,
            email,
            fullName: fullname,
            bio,
            profileImg: `/uploads/${filename}`,
            password: hashPasword,
            loggedIn: false,
            role
        });

        if (newUser) {
            res.status(201).json({
                status: 'Ok',
                messaage: 'New User has been created!'
            });
        } else {
            let err = new Error('Something went wrong creating the User.');
            err.status = 500,
            next(err);
            return;
        };
    } catch(e) {
        console.log(e);
    }
};

const fetchUser = async(req,res,next) => {
    try {
        //see if user exist
        const userFound = await User.findById(req.userId).select('username fullName profileImg bio');

        if (userFound) {
            res.json({
                status: 'OK',
                account: userFound
            })
        } else {
            let err = new Error('User with ID does not exist.');
            err.status = 404;
            next(err);
            return;
        }
    } catch(e) {
        console.log(e)
    }
};

const loginUser = async(req,res,next) => {
    try {
        const { email, password } = req.body;
        //see if they exist
        const userFound = await User.findOne({email: email});

        if (!userFound) {
            let err = new Error('User with email does not exist.');
            err.status = 404;
            next(err);
            return;
        };

        //compare passwords
        let correctPassword = await bcrypt.compare(password, userFound.password);
        if (!correctPassword) {
            let err = new Error('Wrong password, please retype password');
            err.status = 400;
            next(err)
        }

        let userLoggedIn = await User.findOneAndUpdate({email: email}, {
            loggedIn: !userFound.loggedIn
        }, { returnDocument: 'after' });

        let userInfo = {
            name: userLoggedIn.fullName,
            email: userLoggedIn.email,
            username: userLoggedIn.username,
            role: userLoggedIn.role,
            loggedIn: userLoggedIn.loggedIn
        };

        const token = jwt.sign( userInfo, process.env.SECRET_KEY, {
            expiresIn: 24*60*60
        })

        if (userLoggedIn) {
            res.json({
                status: 'OK',
                message: `User ${userFound.loggedIn ? 'has logged out' : 'has logged in'}`,
                token
            })
        } else {
            let err = new Error('Something went wrong with logging in');
            err.status = 500;
            next(err);
            return;
        };
    } catch(e) {
        console.log(e)
    }
};

const fetchAllUsers = async(req,res,next) => {
    try {
        const allUsers = await User.find().select('username fullName profileImg bio');
        res.json({
            status: 'OK',
            data: allUsers
        });
    } catch(e) {
        console.log(e)
    };
}

const updateUser = async(req,res,next) => {
    try {
        const { fullname, bio } = req.body
        //find if user exist
        const userFound = await User.findById(req.userId);
        
        if (!userFound) {
            let err = new Error('User does not exist.');
            err.status = 404;
            next(err);
            return;
        };

        if (userFound.email !== req.user.email) {
            let err = new Error('You are not allowed to update this account.');
            err.status = 401;
            next(err)
        }

        let updatedUser = {}

        if (fullname) {
            updatedUser.fullName = fullname;
        };

        if (bio) {
            updatedUser.bio = bio
        };

       

        const updatedData = await User.findByIdAndUpdate(req.userId, {$set: updatedUser}, {returnDocument: 'after'});

        if (updatedData) {
            res.json({
                message: "User has been updated.",
                account: updatedData
            })
        } else {
            let err = new Error('Unable to update account, something went wrong.');
            err.status = 500;
            next(err);
            return;
        }

    } catch(e) {
        console.log(e)
    }
};

const deleteUser = async(req,res,next) => {
    try {
        
        //find to see if user making the req and user being passed in are the same
        const userFound = await User.findById(req.userId);

        if (userFound.email !== req.user.email) {
            let err = new Error('You are not allowed to update this account.');
            err.status = 401;
            next(err);
            return;
        }

        //find user based on id and delete it
        const userDeleted = await User.findByIdAndDelete(req.userId);

        if (userDeleted) {
            res.status(204).json({
                status: "OK",
                message: "User has been Deleted."
            });
            return;
        } else {
            let err = new Error('No user was found to delete');
            err.status = 404;
            next(err);
            return;
        }
    } catch(e) {
        console.log(e)
    }
};

module.exports = {
    registerUser,
    fetchUser,
    updateUser,
    deleteUser,
    fetchAllUsers,
    loginUser
}