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

postRouter.use(isAuthenticated);


//POST createpost use query param
postRouter.post('/posts', createPost);
//POST for likes
postRouter.post('/posts/:id/like-toggle', togglePostLikes);
//GET allpost for users
postRouter.get('/posts', isAuthorized("admin"), fetchAllUsersPosts);
//GET all posts of a user
postRouter.get('/post', fetchUsersPost);
//PATCH updatepost
postRouter.patch('/posts/:id', updatePost);
//DELETE deletepost
postRouter.delete('/posts/:id', deletePost);






module.exports = postRouter;