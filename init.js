//add dummy data to db
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
.then(() => {
    console.log("connected with db");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [
    new Chat({
        from: "alice",
        to: "bob",
        msg: "Hey Bob, are you coming to the meeting?",
        date: Date.now(),
    }),
    new Chat({
        from: "bob",
        to: "alice",
        msg: "Yeah, I’ll be there in 10.",
        date: Date.now(),
    }),
    new Chat({
        from: "alice",
        to: "charlie",
        msg: "Charlie, can you review the document?",
        date: Date.now(),
    }),
    new Chat({
        from: "charlie",
        to: "alice",
        msg: "Sure, I’ll check it out now.",
        date: Date.now(),
    }),
    new Chat({
        from: "dave",
        to: "alice",
        msg: "Did you see the new update?",
        date: Date.now(),
    }),
];

Chat.insertMany(allChats);
