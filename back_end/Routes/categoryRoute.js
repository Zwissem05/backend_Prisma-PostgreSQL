import {Router} from 'express'
import {createCategory,listCategories,updateCategory,DeleteCategory} from '../Controllers/categoryController.js'

const router=Router()

router.post('/',createCategory);
router.get('/',listCategories)
router.put('/:id',updateCategory)
router.delete('/:id',DeleteCategory)


export default router