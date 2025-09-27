import express from 'express'
import dotenv from 'dotenv'
import path from 'path'
import { connectDB } from './config/db.js';
import productsRoutes from './routes/products.route.js';




dotenv.config()
const app = express();

const __dirname = path.resolve();
app.use(express.json())

app.use('/api/products' ,productsRoutes )

if(process.env.NODE_ENV === "production" ){
    app.use(express.static(path.join(__dirname , "/front-end/dist")))
}   app.get((req ,res) =>{
    res.sendFile(path.resolve(__dirname , "front-end" , "dist" , "index.html"))
})


app.listen(process.env.PORT || 4000, ()=>{
    connectDB()
    console.log("local host connect success");
    
})
