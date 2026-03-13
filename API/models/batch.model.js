import mongoose from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';
import { type } from 'os';

const BatchSchema = mongoose.Schema({

  _id:{
    type:Number,
  },

  batchtitle: {
    type: String,
    required: [true,"Batch Title is required"],
    lowercase: true,
    trim: true,
  },

  startdate: {
    type: String,
    required: [true,"start date is required"],    
    trim: true
  },

  facultyname: {
    type: String,
    required: [true,"Faculty Name is required"],    
    trim: true
  },

  batchstatus:{
    type:Number,
    default:1
  }

});

// Apply the uniqueValidator plugin
BatchSchema.plugin(uniqueValidator);

// compile schema to model
const BatchSchemaModel = mongoose.model('batch_collection',BatchSchema);

export default BatchSchemaModel;