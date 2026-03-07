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

commentRouter.use(isAuthenticated);

//POST createComment use query param
commentRouter.post('/comments', createComment)
//GET allComments 
commentRouter.get('/comments', fetchAllUsersComments);
//GET ALL comments for a user
commentRouter.get('/comments', isAuthorized('admin'), fetchUsersComments);
//PATCH updateComment
commentRouter.patch('/comments/:id', updateComment);
//DELETE deleteComment
commentRouter.delete('/comments/:id', deleteComment);






module.exports = commentRouter;