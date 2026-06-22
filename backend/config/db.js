import mongoose from 'mongoose'
import dotenv from 'dotenv';

dotenv.config();

const mongo_url = process.env.MONGO_URL;

const connect = ()=>{mongoose.connect(mongo_url)
    .then(()=>{
        console.log('Mongodb Connected');
    })
    .catch((err)=>{
        console.log("MongoDB Connection Error :",err);
    })
}

export default connect;