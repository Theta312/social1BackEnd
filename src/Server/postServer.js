const express = require('express');
const postRouter = express.Router();
const {
    createPost,
    fetchAllUsersPosts, 
    updatePost, 
    deletePost,
    togglePostLikes,
    fetchUsersPost
} = require('../Controllers/postControllers.js');

const { 
    isAuthenticated,
    isAuthorized
} = require('../middleware/authMiddleware.js');


postRouter.param('id', (req,res,next,id) => {
    if (id) {
        req.postId = id;
        next();
    }
});


//POST createpost use query param
postRouter.post('/posts',isAuthenticated, createPost);
//POST for likes
postRouter.post('/posts/:id/like-toggle', isAuthenticated, togglePostLikes);
//GET allpost for users
postRouter.get('/posts',isAuthenticated, isAuthorized("admin"), fetchAllUsersPosts);
//GET all posts of a user
postRouter.get('/post',isAuthenticated, fetchUsersPost);
//PATCH updatepost
postRouter.patch('/posts/:id',isAuthenticated, updatePost);
//DELETE deletepost
postRouter.delete('/posts/:id',isAuthenticated, deletePost);






module.exports = postRouter;