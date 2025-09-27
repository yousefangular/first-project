import express from 'express'
import {getProducts , addProducts ,updatProducts , deleteProducts} from '../conerollers/product.controller.js'



const router  = express.Router()


router.get("/" , getProducts)

router.post("/",addProducts)

router.patch("/:id" , updatProducts)

router.delete("/:id", deleteProducts)

export default router
