const app = require('./App/app.js');
const dotenv = require('dotenv');
const connectDB = require('./database/db.js');

//middleware to use env
dotenv.config();

const PORT = process.env.PORT || 5000;



const startServer = async() => {
    try {
        await connectDB();

        app.on("error", (error) => {
            console.log("error", error);
            throw error;
        });

        app.listen(PORT, () => {
            console.log(`Server is running on port: ${PORT}`)
        });
    } catch(e) {
        console.log(`There has been an error connecting to the database: ${e}`);
    }
};


startServer();