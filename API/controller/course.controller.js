import '../models/connection.js';
import url from 'url';
import jwt from 'jsonwebtoken';
import rs from 'randomstring';

import CourseSchemaModel from '../models/course.model.js';
/*
export const save=(req,res,next)=>{
 console.log(req.body); 
 res.send("test");
}
*/

export const save=async (req,res,next)=>{
 var courseList=await CourseSchemaModel.find().sort({_id:-1});
 var _id=courseList.length==0?1:courseList[0]._id+1;    
 var courseDetails={...req.body,"_id":_id};   
 var course=await CourseSchemaModel.create(courseDetails);
 if(course)
  res.status(201).json({"status":true});
 else
  res.status(500).json({"status": false});
}

export const fetch=async (req,res,next)=>{
  var condition_obj=url.parse(req.url,true).query;
  var courseList = await CourseSchemaModel.find(condition_obj);
  if(courseList.length!=0)
    res.status(201).json(courseList);
  else
    res.status(500).json({"result": "Server Error"});
}

export const updateCourse=async(req,res,next)=>{
  let courseDetails = await CourseSchemaModel.findOne(JSON.parse(req.body.condition_obj));
  if(courseDetails){
     let course=await CourseSchemaModel.updateOne(JSON.parse(req.body.condition_obj),{$set: JSON.parse(req.body.content_obj)});   
     if(course)
      res.status(201).json({"msg":"record updated successfully"});
     else
      res.status(500).json({error: "Server Error"});
  }
  else
   res.status(404).json({error: "Requested resource not available"});
}