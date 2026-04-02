const express = require("express");
const jwt = require("jsonwebtoken");
const {authMiddleware} = require("./middleware");

const app = express();

app.use(express.json());

let CURR_USER_ID = 1;
let CURR_TODO_ID = 1;

let USERS = [];
let TODOS = [];

app.get("/", (req, res) => {
    res.send("Todo App");
})

app.post("/signup", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = USERS.find((u) => u.username === username);
    if(user){
        res.status(411).json({
            message : "User with this username already exists"
        });
        return;
    }

    USERS.push({
        id: CURR_USER_ID++,
        username : username,
        password: password
    });

    res.json({
        message: "User Successfully registered",
        id: CURR_USER_ID - 1
    });

})

app.post("/signin", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    const user = USERS.find(u => u.username === username && u.password === password);
    if(!user){
        res.status(411).json({
            message : "User has not signed up or Invalid credentials"
        });
        return;
    }

    const token = jwt.sign(user, "secret_123");

    res.json({
        token : token
    });

})

app.post("/todo", authMiddleware, (req, res) => {
    
    const title = req.body.title;
    const desc = req.body.description;
    const userId = req.userId;

    TODOS.push({
        id: CURR_TODO_ID++,
        title: title,
        description : desc,
        userId: userId
    });

    res.json({
        message: "Todo added"
    });

})

app.get("/todos", authMiddleware, (req, res) => {
    const userId = req.userId;

    const todos = TODOS.filter(todo => todo.userId === userId);

    res.json({
        todos: todos
    });
})

app.delete("/todo/:todoId", authMiddleware, (req, res) => {

    const userId = req.userId;
    const todoId = parseInt(req.params.todoId); // comes in string

    TODOS = TODOS.filter(todo => todo.id !== todoId && todo.userId === userId);
    
    res.json({
        message : "Todo deleted", 
        id: todoId
    });
})

app.listen(3000, () => {
    console.log("Server started at port 3000");
})