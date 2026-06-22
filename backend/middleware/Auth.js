import jwt from 'jsonwebtoken';

export const ensureAuthenticated = (req,res,next)=>{
    const auth = req.headers['authorization'];

    if(!auth){
        return res.status(403).json({message: 'Unathorized, JWT Token is rquired'})
    }

    try{
        const authValue = auth.split("Bearer ")[1];
        const decoded = jwt.verify(authValue,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        return res.status(403).json({message: 'Unathorized, JWT Token wrong or expired'})
    }
}
