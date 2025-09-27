import Product from '../models/product.model.js'
import mongoose from 'mongoose'

 export const getProducts = async (req ,res)=>{

    try{
         const data =  await Product.find({});
        return    res.status(200).json({seccess :true , data})
    }catch(err){
       return res.status(500).json({seccess :false , message : "server errors"})
    }

}

export const addProducts = async (req ,res)=>{
    const prod  = req.body;

    if(!prod.name || !prod.price || !prod.image){
        res.status(400).json({success :false , message: "please provide all fields"})
    }

    const newProduct = new Product(prod);
    try{
        await newProduct.save();
        res.status(201).json({success : true , data : newProduct})
    }catch(error){
        res.status(500).json({sccess :false , message :"server Error"})
    }
}

export const updatProducts = async (req ,res)=>{
   const {id} = req.params;
   const prod = req.body;

   if(!mongoose.Types.ObjectId.isValid(id)){
    return  res.status(404).json({seccess :false , message : "in valid id"})
   }
   try{
    const updateProd = await Product.findByIdAndUpdate(id , prod , {new:true})
    return res.status(200).json({success:true , data:updateProd})
   }catch(err){
    return res.status(500).json({seccess :false , message : "server errors"})

   }
   
 }

export const deleteProducts =async (req , res) =>{
    const {id} = req.params;
    try{
        await Product.findByIdAndDelete(id)
        return res.status(200).json({seccess :true , message : "product is deleted"})
    }catch(err){
        return res.status(404).json({seccess :false , message : "product not found"})
    }
}