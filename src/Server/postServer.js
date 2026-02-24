const express = require('express');
const postRouter = express.Router();
const {
    createPost,
    fetchAllUsersPosts, 
    updatePost, 
    deletePost,
    
} = require('../Controllers/postControllers.js');




postRouter.param('id', (req,res,next,id) => {
    if (id) {
        req.postId = id;
        next();
    }
});


//POST createpost use query param
postRouter.post('/posts', createPost);
//GET allpost for a user
postRouter.get('/posts', fetchAllUsersPosts);
//PATCH updatepost
postRouter.patch('/posts/:id', updatePost);
//DELETE deletepost
postRouter.delete('/posts/:id', deletePost);






module.exports = postRouter;