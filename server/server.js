const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const db = require("./database/database");

const app = express();

app.use(cors());

app.use(express.json());


const server = http.createServer(app);


const io = new Server(server, {
  cors:{
    origin:"*",
    methods:["GET","POST"]
  }
});


const users = {};


app.get("/",(req,res)=>{
  res.send("ChatApp Server Running");
});



io.on("connection",(socket)=>{


console.log("✅ User connected:",socket.id);



socket.on("join",(username)=>{


users[socket.id]=username;


io.emit("receiveMessage",{

type:"system",
text:`🟢 ${username} joined the chat`

});


io.emit(
"onlineUsers",
Object.values(users)
);


});





socket.on("sendMessage", (message) => {

  const messageId = Date.now();

  try {
    const stmt = db.prepare(
      "INSERT INTO messages (username, message) VALUES (?, ?)"
    );

    stmt.run(message.username, message.text);

    console.log("✅ Message Saved");

  } catch (err) {
    console.log("Database Error:", err.message);
  }

  const chatMessage = {
    id: messageId,
    type: "chat",
    username: message.username,
    text: message.text,
    status: "sent"
  };

  io.emit("receiveMessage", chatMessage);

  io.emit("messageDelivered", messageId);
});





// Read status

socket.on("messageRead",(id)=>{


io.emit(
"messageRead",
id
);


});





socket.on("typing",(username)=>{


socket.broadcast.emit(
"userTyping",
username
);


});





socket.on("stopTyping",()=>{


socket.broadcast.emit(
"userStoppedTyping"
);


});





socket.on("disconnect",()=>{


const username=users[socket.id];



if(username){


io.emit("receiveMessage",{

type:"system",

text:`🔴 ${username} left the chat`

});


delete users[socket.id];


io.emit(
"onlineUsers",
Object.values(users)
);


}



console.log(
"❌ User disconnected:",
socket.id
);



});



});





const PORT = process.env.PORT || 5000;


server.listen(PORT,()=>{

console.log(
`🚀 Server running on port ${PORT}`
);

});