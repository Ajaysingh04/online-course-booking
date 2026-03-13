import '../models/connection.js';
import url from 'url';
import jwt from 'jsonwebtoken';
import rs from 'randomstring';
import UserSchemaModel from '../models/user.model.js';
import sendMail from './mailapi.controller.js';
import nodemailer from "nodemailer";

/*
export const save=(req,res,next)=>{
 console.log(req.body); 
 res.send("test");
}
*/

export const login=async (req,res,next)=>{
 var condition_obj={...req.body,"status":1};
 var userList=await UserSchemaModel.find(condition_obj);
 if(userList.length!=0)
 {
  var payload={"email":userList[0].email}; 
  var key=rs.generate();
  var token=jwt.sign(payload,key); 
  res.status(201).json({"status":true,"token":token,"userDetails":userList[0]});
 } 
 else
  res.status(404).json({"status":false,"token":"error"});    
}

export const save=async (req,res,next)=>{
 var userList=await UserSchemaModel.find().sort({_id:-1});
 var _id=userList.length==0?1:userList[0]._id+1;    
 var userDetails={...req.body,"_id":_id,"status":0,"role":"student","info":Date()};   
 var user=await UserSchemaModel.create(userDetails);
 if(user)
 {
  res.status(201).json({"status":true});
  //for mail sending ..............................
   sendMail(userList[0].email,userList[0].password);
  //............................................... 
 }
  else
  res.status(500).json({"status": false});
}

export const fetch=async (req,res,next)=>{
  //var condition_obj=url.parse(req.url,true).query;
  //var userList = await UserSchemaModel.find(condition_obj);  
  var userList = await UserSchemaModel.find();
  if(userList.length!=0)
    res.status(201).json(userList);
  else
    res.status(500).json({"result": "Server Error"});
 }


export const deleteUser=async(req,res,next)=>{
   var condition_obj=req.body;
  //var condition_obj=JSON.parse(req.body.condition_obj);
  var user = await UserSchemaModel.find(condition_obj);
  if(user.length!=0){
    let result = await UserSchemaModel.deleteMany(condition_obj); 
    if(result)
     res.status(201).json({"msg":"record deleted successfully...."});
    else
     res.status(500).json({error: "Server Error"});
  }
  else
    res.status(404).json({error: "Resource not found"}); 
} 

export const updateUser=async(req,res,next)=>{
  let userDetails = await UserSchemaModel.findOne(req.body.condition_obj);  
  if(userDetails){
     let user=await UserSchemaModel.updateOne(req.body.condition_obj,{$set: req.body.content_obj});        
     if(user)
      res.status(201).json({"msg":"record updated successfully"});
     else
      res.status(500).json({error: "Server Error"});
  }
  else
   res.status(404).json({error: "Requested resource not available"});
}

export const forgetpwd = async (req,res,next)=>{
  var user = await UserSchemaModel.findOne({"email":req.body.email});

  if(user){
    res.status(200).json({
      "msg":"Your Password is : "+user.password
    });
  }
  else{
    res.status(404).json({
      "msg":"Email not found"
    });
  }
}

//==============================================================

//code for send otp
export const sendotp = async(req,res)=>{
const user = await UserSchemaModel.findOne({email:req.body.email});
if(user){
const otp = Math.floor(100000 + Math.random()*900000);
await UserSchemaModel.updateOne({email:req.body.email},{$set:{otp:otp}});

let transporter = nodemailer.createTransport({
service:"gmail",
auth:{
user:"batchphp930@gmail.com",
pass:"ircj rucz kwek fdyf"
}
});

await transporter.sendMail({
from:"batchphp930@gmail.com",
to:req.body.email,
subject:"OTP for Password Reset",
text:"Your OTP is : "+otp
});

res.json({msg:"OTP sent to your email"});

}
else{
res.status(404).json({msg:"Email not found"});
}
}


//for verifyotp api ........................................
export const verifyotp = async(req,res)=>{

const user = await UserSchemaModel.findOne({
email:req.body.email,
otp:req.body.otp
});

if(user){

await UserSchemaModel.updateOne(
{email:req.body.email},
{$set:{password:req.body.password,otp:null}}
);

res.json({msg:"Password Updated Successfully"});
}
else{
res.status(400).json({msg:"Invalid OTP"});
}

}