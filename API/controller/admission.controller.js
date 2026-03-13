import '../models/connection.js';
import url from 'url';
//import jwt from 'jsonwebtoken';
//import rs from 'randomstring';

import AdmissionSchemaModel from '../models/admission.model.js';
/*
export const save=(req,res,next)=>{
 console.log(req.body); 
 res.send("test");
}
*/

export const save=async (req,res,next)=>{
 var admissionList=await AdmissionSchemaModel.find().sort({_id:-1});
 var _id=admissionList.length==0?1:admissionList[0]._id+1;    
 var admissionDetails={...req.body,"_id":_id,"admissiondate":Date()};   
 var admission=await AdmissionSchemaModel.create(admissionDetails);
 if(admission)
  res.status(201).json({"status":true});
 else
  res.status(500).json({"status": false});
}

export const fetch=async (req,res,next)=>{
  var condition_obj=url.parse(req.url,true).query;
  var admissionList = await AdmissionSchemaModel.find(condition_obj);
  if(admissionList.length!=0)
    res.status(201).json(admissionList);
  else
    res.status(500).json({"result": "Server Error"});
}

