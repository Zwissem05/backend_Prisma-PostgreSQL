import { Router } from "express";
import {createProduct,listProduct,getProductById,updateProduct,deleteProduct,getProductByCategory} from "../Controllers/productController.js"

const router=Router()

router.post('/',createProduct)
router.get('/',listProduct)
router.get('/:id',getProductById)
router.put('/:id',updateProduct)
router.delete('/:id',deleteProduct)
router.get('/category/:id',getProductByCategory)






export default router