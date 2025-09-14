import express from 'express'
import category_router from './Routes/categoryRoute.js'
import product_router from './Routes/productRoute.js'
const app=express();
const PORT=3500;


//Middleware
app.use(express.json());
app.use('/categories',category_router)
app.use('/product',product_router)


app.listen(PORT,() => {
    console.log(`server started at the port ${PORT}`)
})