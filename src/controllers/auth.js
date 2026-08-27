// ============================================
// 🔐 AUTH CONTROLLER — Handles register & login
// ============================================
// Authentication controllers manage user identity:
// registering new accounts and logging in existing ones.

import bcrypt from "bcrypt";
import User from "../database/models/user.js";
import jwt from "jsonwebtoken";
// JWT (JSON Web Token) is a standard for securely transmitting info as a token.
// After login, the server creates a signed token that the client sends with future requests.

// ============================================
// 📝 REGISTER a new user
// ============================================

export const Register = async(req,res)=>{
    try{
        // Destructure: extract password, keep the rest in userData
        const {password,...userData}= req.body;
        // Check if this email is already taken
        const existing = await User.findOne({where: {email:userData.email}})
        if(existing)
            return res.status(404).json({message: "this email arleady exist"});

        // Hash the password for secure storage
        const hashpassword = await bcrypt.hash(password,10);
        // Create the user with the hashed password
        const userAccount = await User.create({...userData,password:hashpassword});
        const { password: _, ...safeUser } = userAccount.toJSON();
        res.status(201).json({message:"user account created successfully",user: safeUser})
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

// ============================================
// 🔑 LOGIN — authenticate existing user
// ============================================

export const Login = async(req,res)=>{
    try{
        const {email,password} = req.body;
        // Find the user by their email address
        const user = await User.findOne({where:{email}});
        if(!user)
            return res.status(404).json({message: "your credentials is no longer in database"});

        // bcrypt.compare() checks if the provided password matches the stored hash
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch)
            return res.status(401).json({message:"invalid emil or password"});  // 401 = Unauthorized

        // Generate a JWT token containing the user's info
        // jwt.sign({data}, secretKey, {options})
        const token = jwt.sign(
            {id:user.id,role:user.role,fullName:user.fullName,email:user.email,PhoneNumber:user.PhoneNumber},
            process.env.JWT_SECRET,
            {expiresIn:'2d'}
        )
        const { password: _, ...safeUser } = user.toJSON();
        res.status(200).json({message:"Login successfully",token,user: safeUser})
    }catch(error){
        res.status(500).json({error:error.message})
    }
}