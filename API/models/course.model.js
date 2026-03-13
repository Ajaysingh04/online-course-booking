import mongoose from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';

const CourseSchema = mongoose.Schema({
  _id: Number,
  coursename: {
    type: String,
    required: [true,"Course Name is required"],
    lowercase: true,
    trim: true,
  },
  duration: {
    type: Number,
    required: [true,"duration is required"],    
    trim: true
  },
  fees: {
    type: Number,
    required: [true,"Fees is required"],    
    trim: true
  },
  coursemodule: {
    type: String,
    required: [true,"Course module is required"],    
    trim: true,
    lowercase:true
  }
});

// Apply the uniqueValidator plugin to UserSchema.
CourseSchema.plugin(uniqueValidator);

// compile schema to model
const CourseSchemaModel = mongoose.model('course_collection',CourseSchema);

export default CourseSchemaModel