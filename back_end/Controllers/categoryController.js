import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()

export const createCategory = async (req, res) => {
    try {

        if (!req.body.name)
            return res.status(422).json({ error: 'Name is required' })

        if (await prisma.category.findUnique({ where: { name: req.body.name } }))
            return res.status(422).json({ error: ` ${req.body.name} category exists already` })


        const newCategory = await prisma.category.create({
            data: {
                name: req.body.name

            }
        })
        return res.status(201).json(newCategory)

    } catch (error) {
        return res.status(500).json({ error: error.message })
    }
}

export const listCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany()
        return res.status(200).json(categories)
    } catch (error) {
            return res.status(500).json({ error: error.message })

    }
}

export const updateCategory = async (req, res) => {
    try {
        if (!await prisma.category.findUnique({ where: { id: parseInt(req.params.id) } }))
            return res.status(404).json({ error: "Category not found" })

        if (!req.body.name)
            return res.status(422).json({ error: 'Name is required' })

        if (await prisma.category.findUnique({ where: { name: req.body.name } }))
            return res.status(409).json({ error: ` ${req.body.name} category exists already` })


        const updateCategory=await prisma.category.update({
            data:{
                name:req.body.name
            },
            where:{
                id:parseInt(req.params.id)
            }
        })
        return res.status(200).json(updateCategory)
    } 
    catch (error) {
      res.status(500).json({error:error.message})
    }
}

export const DeleteCategory=async(req,res) => {
try {
      if (!await prisma.category.findUnique({ where: { id: parseInt(req.params.id) } }))
            return res.status(404).json({ error: "Category not found" })

      const productCount= await prisma.product.count(
        {
            where:{
                categoryId:parseInt(req.params.id)
            }
        }
      )
      if (productCount){
        return res.status(409).json({error:`Category is being used in ${productCount} products `})
      }

      const DeleteCategory=await prisma.category.delete({
        where:{
            id:parseInt(req.params.id)
        }
      })
       return res.status(204).send()
    
} catch (error) {
    return res.status(500).json({error:error.message})
}
}