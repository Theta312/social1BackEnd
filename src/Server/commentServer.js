const express = require('express');
const commentRouter = express.Router();
const {
    createComment,
    fetchAllUsersComments, 
    updateComment, 
    deleteComment,
    fetchUsersComments
} = require('../Controllers/commentControllers.js');
const {
    isAuthenticated,
    isAuthorized
} = require('../middleware/authMiddleware.js');


commentRouter.param('id', (req,res,next,id) => {
    if (id) {
        req.commentId = id;
        next();
    }
});



//POST createComment use query param
commentRouter.post('/comments',isAuthenticated, createComment)
//GET allComments 
commentRouter.get('/comments', isAuthenticated, fetchAllUsersComments);
//GET ALL comments for a user
commentRouter.get('/comments',isAuthenticated, isAuthorized('admin'), fetchUsersComments);
//PATCH updateComment
commentRouter.patch('/comments/:id', isAuthenticated, updateComment);
//DELETE deleteComment
commentRouter.delete('/comments/:id', isAuthenticated, deleteComment);






module.exports = commentRouter;