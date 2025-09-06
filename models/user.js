const mongoose = require('mongoose');
//Define the Person schema
const userSchema = new mongoose.Schema({
  name:{
    type: String,
    required: true
  },
  age:{
    type: Number,
    required: true
  },
  mobile: {
    type: String,
  },
  email: {
    type: String,
  },
  address: {
    type: String,
    required: true
  },
  aadharCardNumber: {
    type: Number,
    required: true,
    unqiue: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['voter', 'admin'],
    default:'voter'
  },
  isVoted: {
    type: Boolean,
    default: false
  }
});

userSchema.pre('save', async function (next){
  const person = this;

  //Hash the password only if it has been modified (or is new)
  if (!person.isModified('password')) return next();
  try {
    //hash password generation 
    const salt = await bcrypt.genSalt(10);

    //hash password 
    const hashedPassword = await bcrypt.hash(person.password, salt);

    //override the plain paasword with the hashed one 
    person.password = hashedPassword;
    next();
  } catch (err) {
    return next(err);
  }
})

userSchema.method.comparePassword = async function (candidatePassword) {
  try {
    //use bcrypt to compare the provided password with the hashed password
    const isMatch = await bcrypt.compare(candidatePassword, this.password);
    return isMatch;
  } catch (err) {
    throw err;
  }
}
//Create person model
const User = mongoose.model('User', userSchema);
module.exports = User;