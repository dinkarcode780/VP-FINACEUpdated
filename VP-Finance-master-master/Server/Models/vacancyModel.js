const mongoose = require('mongoose');

const vacancySchema = new mongoose.Schema({
  vacancy: {
    type: String,
    required: true,
  },
  designation: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  platform: {
    type: String,
    required: true,

  },
  document: {
    type: String, // Path to the uploaded file
    required: true,
  },
  age:{
    type:Number
  },
  educations:{
    type:String
  },
  workExperience:{
    type:String
  },

  skills:{
    type:String
  },
  residancey:{
    type:Boolean,
    default:false
  },
  nativePlace:{
    type:String
  }
}, { timestamps: true });

const Vacancy = mongoose.model('Vacancy', vacancySchema);

module.exports = Vacancy;