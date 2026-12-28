const userModel = require("../models/user.model")
const bcrypt = require ("bcryptjs")
const jwt = require("jsonwebtoken")

/**
 * @name registerUsrController
 * @description register a new user , expects username,email and password
 * @access Public 
 */

async function registerUserController(req,res){
    const {username, email, password}= req.body

    if(!username || !email || !password){
        return res.status(400).json({
            message:"All fields are required"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [ { username}, {email}]
    })
   //**
   // - If a matching user is found → it stores the user document(JavaScript object).
   //   If no matching user is found → it stores null.
   //  */
/** isUserAlreadyExits.username == username */
    if(isUserAlreadyExists){
        return res.status(400).json({
            message:"Account already exists with this email address or username"
        })
    }

    const hash = await bcrypt.hash(password, 10)
    
    const user = await userModel.created({
        username,
        email,
        password:hash
    })

    const token = jwt.sign(
        {id : user._id , username: user.username },
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )

    res.cookie("token",token)

    res.status(201).json({
        message:"User registered successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })



}

/**
 * @name loginUserController
 * @description login a user, expects email and password in the request
 * @access Public
 */

async function loginUserController(req,res){
    const {email,password} = req.body

    const user = await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

 
    const isPasswordValid =await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message :"Invalid email or password"
        })
    }

    const token = jwt.sign(
        {id : user._id , username: user.username },
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )

}



module.exports = {
    registerUserController
}