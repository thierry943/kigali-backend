// ============================================
// 🛡️ AUTHENTICATION & AUTHORIZATION MIDDLEWARE
// ============================================
// Middleware functions run between when a request arrives and when the route handler runs.
// They can modify the request, check permissions, or end the response early.
//
// There are 3 parts to every middleware:
//   req  — the incoming request
//   res  — the outgoing response
//   next — a function that passes control to the next middleware or route handler

import jwt from "jsonwebtoken";

// ============================================
// 🔒 PROTECT — Verifies JWT token
// ============================================
// This middleware checks that the user sent a valid JWT token in the header.
// If valid, it decodes the token and attaches user info to req.user.

export const Protect = (req,res,next) =>{
    // Read the "Authorization" header from the HTTP request
    const authHeader = req.headers.authorization;

    // Optional chaining (?.) — if authHeader is undefined, it won't crash
    // Check that the header starts with "Bearer " (standard JWT format)
    if (!authHeader?.startsWith("Bearer "))
      return res.status(401).json({ message: "No token provided" });

    // The token is the second part after "Bearer " (e.g., "Bearer abc.def.ghi")
    // .split(' ') splits the string into an array, [1] gets the token part
    const token = authHeader.split(' ')[1];
    try{
        // jwt.verify() decodes the token using our secret key.
        // If the token is expired or tampered with, it throws an error.
        // The decoded data is stored in req.user so route handlers can use it.
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();  // Pass control to the next middleware or route handler
    }catch(error){
        res.status(401).json({message:"invalid or expired token"});
    }
}

// ============================================
// 👥 ALLOWED ROLES — Restricts access by user role
// ============================================
// This is a "higher-order function" — a function that returns another function.
// (...roles) uses the "rest parameter" to accept any number of role arguments.
// Example: AllowedRoles("admin", "seller")

export const AllowedRoles = (...roles) => (req,res,next) => {
    // Check if the user's role (set by Protect middleware) is in the allowed list
    if(!roles.includes(req.user.role))
        return res.status(403).json({message: "access denied"});  // 403 = Forbidden
    next();
}

