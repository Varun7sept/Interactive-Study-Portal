const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    unique: true,
   match: /^[a-z]+(?:\.|)(ai|ae|bt|ch|cs|cd|cy|cv|ec|ee|et|im|is|me)[0-9]{2}@rvce\.edu\.in$/,

  },
  password: {
    type: String,
    required: true,
  }
});

module.exports = mongoose.model('User', userSchema);
