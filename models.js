const mongoose = require("mongoose");

require("dotenv").config();

// connecting to mongoDB database
mongoose.connect(process.env.MONGODB_URL)
.then (() => console.log("MongoDB Connected"))
.catch((err) => console.log("Error: ", err));   

// mongoose schema & model object

// schema objects
const UserSchema = new mongoose.Schema({
    // id: Schema.ObjectId,     // don't need id, mongoDB by default add it
    username : String,
    password : String
});

const TodoSchema = new mongoose.Schema({
    title : String,
    description: String,
    userId : mongoose.Types.ObjectId
});

// model objects
const userModel = mongoose.model("users", UserSchema);      // "users" -> same name as in the mongoDB compass
const todoModel = mongoose.model("todos", TodoSchema);      // "todos" -> same name as in the mongoDB compass

module.exports = {
    userModel: userModel,
    todoModel: todoModel
};
