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
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Store users
const users = {};

app.get("/", (req, res) => {
  res.send("ChatApp Server Running");
});


io.on("connection", (socket) => {

  console.log("✅ User connected:", socket.id);


  // Join user
  socket.on("join", (username) => {

    users[socket.id] = username;

    socket.username = username;


    io.emit("receiveMessage", {
      type: "system",
      text: `🟢 ${username} joined the chat`,
    });


    io.emit("onlineUsers", Object.values(users));

  });



  // Send message
  socket.on("sendMessage", (message) => {

    console.log("Received:", message);


    const msgId = Date.now();


    db.run(
      "INSERT INTO messages (username, message) VALUES (?, ?)",
      [message.username, message.text],
      (err) => {

        if(err){
          console.log("❌ Database Error:", err.message);
        }
        else{
          console.log("✅ Message Saved");
        }

      }
    );


    const newMessage = {

      id: msgId,
      type: "chat",
      username: message.username,
      text: message.text,
      status: "sent"

    };


    // Send message to all users
    io.emit("receiveMessage", newMessage);


  });



  // Delivered status
  socket.on("messageDelivered", (id)=>{

    socket.broadcast.emit("updateStatus",{

      id:id,
      status:"delivered"

    });

  });



  // Read status
  socket.on("messageRead",(id)=>{


    socket.broadcast.emit("updateStatus",{

      id:id,
      status:"read"

    });


  });



  // Typing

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



  // Disconnect

  socket.on("disconnect",()=>{


    const username = users[socket.id];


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


const PORT = 5000;


server.listen(PORT,()=>{

console.log(
`🚀 Server running on http://localhost:${PORT}`
);

});