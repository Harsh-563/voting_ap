const mongoose = require('mongoose');
//Define the Person schema
const candidateSchema = new mongoose.Schema({
  name:{
    type: String,
    required: true
  },
  party: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  votes: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      },
      votedAt: {
        type: Date,
        defalut: Data.now()
      }
    }
  ],
  voteCount: {
    type: Number,
    defalut: 0
  }
});

//Create person model
const Candidate = mongoose.model('Candidate', candidateSchema);
module.exports = Candidate;