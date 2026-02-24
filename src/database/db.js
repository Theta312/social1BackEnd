const mongoose = require('mongoose');



const connectDB = async() => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}`);
        console.log(`Database has connected!`);
    } catch(e) {
        console.log('Mongo connection has failed ', e);
        process.exit(1)
    }
};

module.exports = connectDB;