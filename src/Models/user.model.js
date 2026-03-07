const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    fullName: {
        type: String,
        required: true
    },
    bio: {
        type: String,
        minLength: 10
    },
    profileImg: {
        type: String
    },
    password: {
        type: String,
        unique: true,
        required: true
    },
    loggedIn: {
        type: Boolean
    },
    role: {
        type: String,
        enum: ['user', 'admin']
    }
}, {
    timestamps: true
});


const User = mongoose.model('User', userSchema);


module.exports = User;