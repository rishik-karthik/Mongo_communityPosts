const express = require("express");
const Path = require("path");
const app = express();
const mongoose = require('mongoose');

const Chat = require("./models/chat.js");
//npm i method-override
const methodOverride = require("method-override");

app.set("views", Path.join(__dirname, "views"));
app.set("view engine", "ejs");
//to serve static files
app.use(express.static(Path.join(__dirname, "public")));
//to pharse the data we get from form
app.use(express.urlencoded({extended : true}));
//to use put req from form
app.use(methodOverride("_method"));

main()
.then(() => {
    console.log("connected with db");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// let chat1 = new Chat({
//     from : "user1",
//     to : "user2",
//     msg : "Test Message 1 : fu",
//     date : Date.now(),
// }).save().then(res => console.log(res));

app.get("/", (req, res)=>{
    res.send("working");
});

//index route
app.get("/chats", async (req, res) => {
    let chats = await Chat.find();
    console.log(chats);
    res.render("index.ejs", {chats});
})

//add new chat
app.get("/chats/new", (req, res)=>{
    res.render("newChats.ejs")
});

//add msg
app.post("/chats", (req, res) =>{
    let {from, to, msg} = req.body;
    let newChat = new Chat({
        from : from,
        to : to,
        msg : msg,
        date : Date.now(),
    }).save()
    .then(res => console.log("Posted"))
    .catch(err => console.log(err));
    res.redirect("/chats")
})

//edit msg
app.get("/chats/:id/edit", async (req, res) => {
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", {chat});
})

//update
app.put("/chats/:id", async (req, res) =>{
    let {id} = req.params;
    let {msg} = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(id, {msg : msg}, {runValidators : true, new : true});
    res.redirect("/chats");
});

//delete
app.delete("/chats/:id", async (req, res) =>{
    let {id} = req.params;
    let DelChat = await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
})
app.listen(8080, () =>{
    console.log("port : 8080");
});