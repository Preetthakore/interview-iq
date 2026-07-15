// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   name: {
//     type: String,   
//     required: true
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true
//     },

//     credits: {
//       type: Number,
//       default: 100
//     }

// } ,{timestamps: true} );

// // const User =new mongoose.model('Userone', userSchema);

// // module.exports = User;

// const User = mongoose.models.Userone || mongoose.model('Userone', userSchema);


const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  credits: {
    type: Number,
    default: 100
  }
}, { timestamps: true });

const User = mongoose.models.Userone || mongoose.model('Userone', userSchema);

module.exports = User;