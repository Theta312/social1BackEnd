const mongoose = require('mongoose');
const User = require('../Models/user.model.js')

const postSchema = new mongoose.Schema({
    content: {
        type: String
    },
    postImg: {
        type: String
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: User
    },
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: User
        }
    ]
}, {
    timestamps: true
});


const Post = mongoose.model('Post', postSchema);


module.exports = Post;