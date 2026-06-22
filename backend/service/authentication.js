import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_Secret = process.env.JWT_Secret;

function createTokenForUser(user){
    const payload ={
        _id :user._id,
        email : user.email,
    };
    const token = jwt.sign(payload,JWT_Secret,{expiresIn : '24h'});
    return token;
}

function validateToken(token){
    const payload = jwt.verify(token,JWT_Secret);
    return payload;
}


export {createTokenForUser,validateToken};