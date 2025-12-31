const express = require('express');
const cors =require('cors');
const bodyParser=require('body-parser');
const mongoose=require('mongoose');
const todoRoute=require('./routes/todo.route')
const userRoutes = require("./routes/user.route");
require('dotenv').config()


const app = express();
app.use(cors());
app.use(bodyParser.json());


mongoose.connect(process.env.MONGODB_STRING_CONNECTION)
.then(()=>{
    console.log("mongodb connected");
}).catch(error=>{
    console.log("error",error);
}
)

app.use("/todo",todoRoute);
app.use("/user", userRoutes);


module.exports = app; 