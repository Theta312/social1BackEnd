const mongoose = require('mongoose');
const User = require('../Models/user.model.js');

const Post = require('../Models/post.model.js');

const commentSchema = new mongoose.Schema({
    content: {
        type: String
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: User,
        required: true
    },
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: Post,
        required: true
    }
}, {
    timestamps: true
});


const Comment = mongoose.model('Comment', commentSchema);


module.exports = Comment;