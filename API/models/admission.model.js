import mongoose from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';

const AdmissionSchema = mongoose.Schema({
  _id: Number,
  batchid: Number,//for admission number {
  admissiondate: String,
  email: String,
  paymentstatus: String,
  paymentid: String,
  batchtitle: String,
  amount: Number,

});

// Apply the uniqueValidator plugin to UserSchema.
AdmissionSchema.plugin(uniqueValidator);

// compile schema to model
const AdmissionSchemaModel = mongoose.model('admission_collection', AdmissionSchema);

export default AdmissionSchemaModel