const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
    
const invoiceRoutes = require("./routes/invoiceRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api", invoiceRoutes)

mongoose.connect("mongodb://127.0.0.1:27017/invoiceDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))

app.get("/", (req,res)=>{
    res.send("Invoice API Running")
})

app.listen(5000, ()=>{
    console.log("Server running on port 5000")
})