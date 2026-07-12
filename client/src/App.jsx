import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import ChatBox from "./components/ChatBox";

const socket = io("https://chatapp-backend-1tig.onrender.com");


function App() {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);
  const [typingUser, setTypingUser] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);



  useEffect(() => {
    
    socket.on("receiveMessage", (msg) => {
      console.log("receiveMessage:", msg);


      const newMessage = {
        ...msg,
        isMe: msg.username === username
      };


      setMessages((prev)=>[
        ...prev,
        newMessage
      ]);



      // दुसऱ्या user ने message पाहिला
      if(
        msg.type==="chat" &&
        msg.username !== username
      ){

        socket.emit(
          "messageRead",
          msg.id
        );

      }


    });



    
    socket.on("messageDelivered",(id)=>{
      console.log("messageDelivered:", id);


      setMessages((prev)=>
        prev.map((msg)=>
          msg.id===id
          ?
          {
            ...msg,
            status:"delivered"
          }
          :
          msg
        )
      );


    });




    socket.on("messageRead",(id)=>{


      setMessages((prev)=>
        prev.map((msg)=>
          msg.id===id
          ?
          {
            ...msg,
            status:"read"
          }
          :
          msg
        )
      );


    });





    socket.on("onlineUsers",(users)=>{

      setOnlineUsers(users);

    });




    socket.on("userTyping", (user) => {
  if (user !== username) {
    setTypingUser(user);
  }
});






    socket.on("userStoppedTyping",()=>{

      setTypingUser("");

    });




    socket.on("connect_error",()=>{

      alert("Server connection failed");

    });





    return ()=>{

      socket.off("receiveMessage");
      socket.off("messageDelivered");
      socket.off("messageRead");
      socket.off("onlineUsers");
      socket.off("userTyping");
      socket.off("userStoppedTyping");
      socket.off("connect_error");

    };


  },[username]);







  const sendMessage = ()=>{


    if(!message.trim())
      return;



    const chatMessage = {
  id: Date.now(),
  username,
  text: message,
  status: "sent"
};

socket.emit("sendMessage", chatMessage);



    setMessage("");

  };








  const joinChat=()=>{


    if(!username.trim())
      return;



    socket.emit(
      "join",
      username
    );



    localStorage.setItem(
      "username",
      username
    );



    setJoined(true);


  };







return (

<div
style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"100vh",
background:"#f4f4f4"
}}
>


{
!joined ?

<div

style={{
width:"350px",
background:"#fff",
padding:"20px",
borderRadius:"10px",
boxShadow:"0 0 10px rgba(0,0,0,0.2)"
}}

>


<h2
  style={{
    textAlign: "center",
    color: "#222",
    fontWeight: "bold",
    marginBottom: "20px",
  }}
>
  Join Chat
</h2>



<input
  type="text"
  placeholder="Enter Username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "16px",
    color: "#222",
    backgroundColor: "#fff",
    boxSizing: "border-box",
  }}
/>




<button

onClick={joinChat}

style={{

width:"100%",
padding:"10px",
background:"#007bff",
color:"#fff",
border:"none",
borderRadius:"5px",
cursor:"pointer"

}}

>

Join Chat

</button>



</div>



:




<ChatBox

messages={messages}

message={message}

setMessage={setMessage}

sendMessage={sendMessage}

username={username}

typingUser={typingUser}

socket={socket}

onlineUsers={onlineUsers}

/>



}


</div>

);


}


export default App;