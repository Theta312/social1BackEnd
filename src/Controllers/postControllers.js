
const User = require('../Models/user.model.js');
const Post = require('../Models/post.model.js');




const createPost = async(req,res,next) => {
    try {
        //if they didnt type in all fields
        const { content, author } = req.body;
        

        if (!content) {
            let err = new Error('Please type in all fields.');
            err.status = 400;
            next(err);
            return;
        };

        const user = await User.findById(author);
        if (!user) {
            let err = new Error('User does not exist');
            err.status = 404;
            next(err);
            return;
        };

        if (user.email !== req.user.email) {
            let err = new Error('You are not allowed to post for this user.');
            err.status = 401;
            next(err);
            return;
        }

        //create post
        let newPost = await Post.create({
            content,
            author
        });

        if (newPost) {
            res.status(201).json({
                status: 'Ok',
                messaage: 'New Post has been created!'
            });
        } else {
            let err = new Error('Something went wrong creating the Post.');
            err.status = 500,
                next(err);
            return;
        };
    } catch (e) {
        console.log(e)
    }
};

const fetchAllUsersPosts = async(req,res,next) => {
    try {
        
        const allPost = await Post.find().populate('author', 'username fullName').populate('likes', "username");
        res.json({
            status: 'OK',
            data: allPost
        });
            
        
    } catch(e) {
        console.log(e)
    }
};

const updatePost = async(req,res,next) => {
    try {
        const { content } = req.body;

        //make sure only the author of this post can update it
        const { author } = await Post.findById(req.postId);
        const user = await User.findById(author);
        if (req.user.email !== user.email) {
            let err = new Error('You are not allowed to update this users post');
            err.status = 401;
            next(err);
            return;
        }

        const postFound = await Post.findByIdAndUpdate(req.postId, {content: content});
                
        if (!postFound) {
            let err = new Error('Post does not exist.');
            err.status = 404;
            next(err);
            return;
        } else {
            res.json({
                status: 'OK',
                message: "Post has been updated."
            })
        }
        


    } catch(e) {
        console.log(e)
    }
};

const deletePost = async(req,res,next) => {
    try {

        //make sure only user of said post can delete it
        const { author } = await Post.findById(req.postId);
        const user = await User.findById(author);
        if (req.user.email !== user.email) {
            let err = new Error('You are not allowed to delete this users post');
            err.status = 401;
            next(err);
            return;
        }


        const postDeleted = await Post.findByIdAndDelete(req.postId);
        if (postDeleted) {
            res.status(204).json({
                status: "OK",
                message: "Post has been Deleted."
            })
        } else {
            let err = new Error('No post was found to delete');
            err.status = 404;
            next(err);
            return;
        }
    } catch(e) {
        console.log(e)
    }
};

const togglePostLikes = async(req,res,next) => {
    try {
        const id = req.postId;
        const { userId } = req.body;
        const findPost = await Post.findById(id).populate('author', "username");
        if (!findPost) {
            let err = new Error('Post does not exist');
            err.status = 404;
            next(err);
            return;
        };

        const alreadyLiked = findPost.likes.some(element => element.toString() == userId);
        if (alreadyLiked) {
            findPost.likes = findPost.likes.filter(element => element.toString() != userId);
        } else {
            findPost.likes.push(userId);
        }

        await findPost.save();

        res.json({
            status: "OK",
            message: `User ${alreadyLiked ? 'unliked' : 'liked'} the post!`
        });

    } catch(e) {
        console.log(e)
    }
}

const fetchUsersPost = async(req,res,next) => {
    try {
        const { author } = req.query
        const allUsersPost = await Post.find( {author} ).populate('author', 'username fullName');
        res.json({
            status: 'OK',
            data: allUsersPost
        })
    } catch(e) {
        console.log(e)
    }
}




module.exports = {
    createPost,
    fetchAllUsersPosts, 
    updatePost, 
    deletePost,
    togglePostLikes,
    fetchUsersPost
}