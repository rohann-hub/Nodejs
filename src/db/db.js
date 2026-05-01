const mongoose = require('mongoose');


async function connectDB() {

    await mongoose.connect(
        "mongodb://rhn:dddiiisss@ac-m6a6bpt-shard-00-00.uaboi04.mongodb.net:27017,ac-m6a6bpt-shard-00-01.uaboi04.mongodb.net:27017,ac-m6a6bpt-shard-00-02.uaboi04.mongodb.net:27017/?ssl=true&replicaSet=atlas-4929h8-shard-0&authSource=admin&appName=complete-backend"
    );

    console.log("Connected to MongoDB");

}

module.exports = connectDB;