const express = require("express");
const jwt = require("jsonwebtoken");
const {authMiddleware} = require("./middleware");

require("dotenv").config();

const {userModel, todoModel} = require("./models");

const app = express();

app.use(express.json());

// *** In-Memory DB's
// let CURR_USER_ID = 1;
// let CURR_TODO_ID = 1;

// let USERS = [];
// let TODOS = [];

// actual Database -> MongoDB

// TODO :- migrate all remaining endpoint from in-memory db to new mongoDB

app.get("/", (req, res) => {
    res.send("Todo App");
})

app.post("/signup", async(req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    // using in-memory db's - without mongoDB
    // const user = USERS.find((u) => u.username === username);

    // using mongoDB -> DB calls are all 'asynchronous'
    const user = await userModel.findOne({  
        username: username
    });
    if(user){
        res.status(411).json({
            message : "User with this username already exists"
        });
        return;
    }
    // creating user using in-memory - withoud mongoDB
    // userModel.push({
    //     id: CURR_USER_ID++,
    //     username : username,
    //     password: password
    // });

    const newUser = await userModel.create({
        username : username,
        password : password
    });

    res.json({
        message: "User Successfully registered",
        id : newUser._id
    });

})

app.post("/signin", async(req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    const user = await userModel.findOne({
        username: username,
        password: password
    });
    if(!user){
        res.status(411).json({
            message : "User has not signed up or Invalid credentials"
        });
        return;
    }

    const token = jwt.sign(
        {user:user}, 
        process.env.JWT_SECRET
    );

    res.json({
        token : token
    });

})

app.post("/todo", authMiddleware, async(req, res) => {
    
    const title = req.body.title;
    const desc = req.body.description;
    const userId = req.userId;

    await todoModel.push({
        id: CURR_TODO_ID++,
        title: title,
        description : desc,
        userId: userId
    });

    res.json({
        message: "Todo added"
    });

})

app.get("/todos", authMiddleware, async(req, res) => {
    const userId = req.userId;

    const todos = await todoModel.filter(todo => todo.userId === userId);

    res.json({
        todos: todos
    });
})

app.delete("/todo/:todoId", authMiddleware, async(req, res) => {

    const userId = req.userId;
    const todoId = parseInt(req.params.todoId); // comes in string

    TODOS = await todoModel.filter(todo => todo.id !== todoId && todo.userId === userId);
    
    res.json({
        message : "Todo deleted", 
        id: todoId
    });
})

app.listen(3000, () => {
    console.log("Server started at port 3000");
})