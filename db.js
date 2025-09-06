const mongoose = require('mongoose');
require('dotenv').config();

//Define the MOngoDB connection URL
const mongoURL = process.env.MONGODB_URL_LOCAL
//Replace "mydatabase" with your database name

//const mongoURL = process.env.MONGODB_URL;

//set up MongoDB connection
// mongoose.connect(mongoURL, {
mongoose.connect(mongoURL, {
  useNewUrlParser: true,
  useUnifiedTopology:true
})

//Get the default connection 
// Mongoose maintains a default connectiuon object representing the MongoDB connection
const db = mongoose.connection;

// Define event listeners for database connection
db.on('connected', () => {
  console.log('conneted to MongoDB server');
});

db.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});
db.on('disconnected', () => {
  console.log('MongoDB disconnection');
});

//Export the database connection
module.exports = db;