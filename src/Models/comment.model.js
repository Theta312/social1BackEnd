const mongoose = require('mongoose');
const User = require('../Models/user.model.js')

const commentSchema = new mongoose.Schema({
    content: {
        type: String
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: User
    }
}, {
    timestamps: true
});


const Comment = mongoose.model('Comment', commentSchema);


module.exports = Comment;