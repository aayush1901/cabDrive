const  userModel= require('../models/user.model');
const userService = require('../services/user.services')
const {validationResult} = require('express-validator')



module.exports.registerUsers= async(req,res,next)=>{
   const errors = validationResult(req);
   if(!errors.isEmpty()){
      return res.status(400).json({errors:errors.array()});
   }
   
   const {fullname,email,password}= req.body;
   const firstname = fullname.firstname
   const lastname = fullname.lastname
   const hashedPassword = await userModel.generatePassword(password)

   const user = await userService.createUser({
      firstname, lastname,email,password:hashedPassword
   })
   const token = user.generateAuthToken();
   res.status(200).json({status:'success',token,user});



}