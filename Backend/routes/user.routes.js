const express = require('express')
const router = express.Router();
const {body} = require('express-validator')
const  userController = require('../controllers/user.controller.js')

router.get('/',(req,res)=>{
   res.status(200).json('Server working fine for user routes');
})

router.post('/register',[
   body('email').isEmail().withMessage('give a valid email'),
   body('fullname.firstname').isLength({min:3}).withMessage('firstname should atleast be 3 character long'),
   body('password').isLength(6).withMessage('password must be atleaast 6 characters long')
],
userController.registerUsers)




module.exports = router;