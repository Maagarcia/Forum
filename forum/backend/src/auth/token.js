import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()


export const createToken = (token, secret)=>{
    // console.log(secret);
    // console.log('teste')
    return jwt.sign(token, secret);
}

export const verifyToken = (token, secret)=>{
    return jwt.verify(token, secret)
}