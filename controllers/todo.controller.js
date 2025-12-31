
const Todo = require('../models/todo')

//add todo
exports.addTodo = async(req,res) =>{
    try{
        const newTodo = new Todo({
            title: req.body.title,
            description: req.body.description 
        })

        await newTodo.save();
            res.status(200).json({
                message: "Todo added successfully"
            })
    }catch(error){
        console.log(error);
        res.status(400).json({
             message: "something went wrong"
        })
     
        

    }
}

exports.getAllTodos = async(req,res) =>{
    try{
        const docs = await Todo.find();
        return res.status(200).json(docs);

    }
    catch(error){
        console.log(error);
        res.status(400).json({
             message: "something went wrong"
        })
    }
}

exports.gettodo = async(req, res)=>{
    try{
        const id = req.params.id;
        const doc = await Todo.find({id:id});
        return res.status(200).json(doc);

    }
    catch(error){console.log(error);
        res.status(400).json({
             message: "something went wrong"
        })
    }
}

exports.updateTodo = async(req,res)=>{
    try{
        const id =req.params.id;
        const {title,description}=req.body;
        await Todo.updateOne({_id: id},{ $set:{title,description} });
        return res.status(200).json({
            message:"Todo updated successsfully"
        })

    }
    catch(error){
        console.log(error);
        res.status(400).json({
            message:"something wents wrong"

        })

    }
} 
exports.deleteTodo = async(req,res)=>{
    try{
        const id = req.params.id;
        await Todo.deleteOne({_id: id});
        return res.status(200).json({
            message:"todo deleted successfully"
        })
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            message:"something wents wrong"
        })
    }
}
