// const express = require('express')
import express from 'express';
const app = express();
 const db = require('./db');
//import db from './db.js';
require('dotenv').config();
//const passport = require('./auth');

const bodyParser = require('body-parser');
app.use(bodyParser.json());//req.body
const PORT = process.env.PORT || 3000;

//Import the router files
const userRoutes = require('./routes/userRoutes');

//Use the routers
app.use('/user', userRoutes);

app.listen(PORT, () => {
  console.log('Listening on port 3000');
})
