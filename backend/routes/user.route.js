const express = require('express');
const { getCurrentUser } = require('../controllers/user.controller.js');
const  isAuth  = require('../middlewares/isAuth.js');




const userRouter = express.Router();

userRouter.get("/current-user",isAuth,getCurrentUser);



module.exports=userRouter;