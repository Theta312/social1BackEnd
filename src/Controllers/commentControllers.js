const User = require('../Models/user.model.js');
const Post = require('../Models/post.model.js');
const Comment = require('../Models/comment.model.js')



const createComment = async(req,res,next) => {
    try {
        //if they didnt type in all fields
        const { content, author, postId } = req.body;
        

        if (!content) {
            let err = new Error('Please type in all fields.');
            err.status = 400;
            next(err);
            return;
        };

        const post = await Post.findById(postId);

        if (!post) {
            let err = new Error('Post does not exist');
            err.status = 404;
            next(err);
            return;
        };

        // //make sure comment is being commented by the same person
        const user = await User.findById(author)
        if (user.email !== req.user.email) {
            let err = new Error('You are not allowed to comment for this user.');
            err.status = 401;
            next(err);
            return;
        }

        //create post
        let newComment = await Comment.create({
            content,
            author,
            post: postId
        });

        if (newComment) {
            res.status(201).json({
                status: 'Ok',
                messaage: 'New Comment has been created!'
            });
        } else {
            let err = new Error('Something went wrong creating the comment.');
            err.status = 500,
                next(err);
            return;
        };
    } catch (e) {
        console.log(e)
    }
};

const fetchAllUsersComments = async(req,res,next) => {
    try {
            const allComments = await Comment.find().populate('author', 'username fullName').populate('post', "content");
            res.json({
                status: 'OK',
                data: allComments
            });
    } catch(e) {
        console.log(e)
    }
};

const updateComment = async(req,res,next) => {
    try {
        const { content } = req.body;
        //make sure that comment is being updated by the person who commented it
        const { author } = await Comment.findById(req.commentId);
        const findAuthor = await User.findById(author);
        if (findAuthor.email !== req.user.email) {
            let err = new Error('You are not allowed to comment for this account');
            err.status = 401;
            next(err);
            return;
        }


        const commentFound = await Comment.findByIdAndUpdate(req.commentId, {content: content});
                
        if (!commentFound) {
            let err = new Error('Comment does not exist.');
            err.status = 404;
            next(err);
            return;
        } else {
            res.json({
                status: 'OK',
                message: "Comment has been updated."
            })
        }
        


    } catch(e) {
        console.log(e)
    }
};

const deleteComment = async(req,res,next) => {
    try {
        const commentDeleted = await Comment.findByIdAndDelete(req.commentId);
        if (commentDeleted) {
            res.status(204).json({
                status: "OK",
                message: "Comment has been Deleted."
            })
        } else {
            let err = new Error('No comment was found to delete');
            err.status = 404;
            next(err);
            return;
        }
    } catch(e) {
        console.log(e)
    }
};

const fetchUsersComments = async(req,res,next) => {
    const { postId } = req.query

    const allPostComments = await Comment.find( {post: postId} ).populate('author', 'username fullName').populate('post', "content");
        res.json({
            status: 'OK',
            data: allPostComments
        })
};






module.exports = {
    createComment,
    fetchAllUsersComments, 
    updateComment, 
    deleteComment,
    fetchUsersComments
}