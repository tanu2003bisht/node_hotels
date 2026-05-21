const mongoose = require('mongoose')
require('dotenv').config();
//define mongodb connection url
//const mongoURL = 'mongodb://localhost:27017/hotels'// local database
const mongoURL = process.env.MONGODB_URL_LOCAL//use this when u want to use local
//const mongoURL = process.env.MONGODB_URL;

//set up mongo db connection
mongoose.connect(mongoURL,{
    serverSelectionTimeoutMS: 5000,  // timeout after 5 seconds
    heartbeatFrequencyMS: 2000,      // check connection every 2 seconds
})



//get the default connection
//mongoose set the default connection object representing the mongodb connection
const db = mongoose.connection;

//define event listener on database connections
db.on('connected', () => {
    console.log('connected to mongodb server');
})

db.on('error',(err) => {
    console.error('MongoDB connection error:', err);
})

db.on('disconnected', () => {
    console.log('MongoDB disconnected');
})

db.on('reconnected',() =>{
    console.log('MongoDB reconnected');
})



//export the database connection
module.exports = db;


