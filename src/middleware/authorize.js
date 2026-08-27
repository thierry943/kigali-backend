// ============================================
// 🛡️ AUTHORIZE MIDDLEWARE — Role-based access control
// ============================================
// An alternative to the AllowedRoles middleware above.
// Same purpose: only let users with certain roles through.
//
// Higher-order function: takes allowed roles, returns a middleware function.

const authorize = (...role) => (req, res, next) =>{
    // role is an array of allowed role names (e.g., ["admin", "seller"])
    if(!role.includes(req.user.role))
        return res.status(403).json({message:"access denied"})
    next();
};

export default authorize