const express = require('express');
const userRouter = express.Router();
const upload = require('../middlewares/upload.js')
const {
    registerUser,
    fetchUser,
    updateUser,
    deleteUser,
    fetchAllUsers,
    loginUser
} = require('../Controllers/userControllers.js');

userRouter.param('id', (req,res,next,id) => {
    if (id) {
        req.userId = id;
        next();
    }
})

//POST register
userRouter.post('/register',upload.single('profileImg'), registerUser);
//GET user
userRouter.get('/user/:id', fetchUser);
//GET allusers
userRouter.get('/users', fetchAllUsers);
//PATCH loginuser
userRouter.patch('/user/login', loginUser);
//PATCH updateUser
userRouter.patch('/user/:id', updateUser);
//DELETE user
userRouter.delete('/user/:id', deleteUser);

module.exports = userRouter;