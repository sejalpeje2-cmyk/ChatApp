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

      const updatedMessage = {
        ...msg,
        isMe: msg.username === username
      };

      setMessages((prev) => [
        ...prev,
        updatedMessage
      ]);


      if (
        msg.type === "chat" &&
        msg.username !== username
      ) {
        socket.emit(
          "messageDelivered",
          msg.id
        );
      }

    });



    socket.on("updateStatus", (data) => {

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === data.id
            ?
            {
              ...msg,
              status:data.status
            }
            :
            msg
        )
      );

    });



    socket.on("onlineUsers",(users)=>{

      setOnlineUsers(users);

    });



    socket.on("userTyping",(user)=>{

      setTypingUser(user);

    });



    socket.on("userStoppedTyping",()=>{

      setTypingUser("");

    });



    socket.on("connect_error",()=>{

      alert("Server connection failed");

    });



    return ()=>{

      socket.off("receiveMessage");
      socket.off("updateStatus");
      socket.off("onlineUsers");
      socket.off("userTyping");
      socket.off("userStoppedTyping");

    };


  },[username]);




  const sendMessage = ()=>{

    if(!message.trim())
      return;


    socket.emit(
      "sendMessage",
      {
        username,
        text:message
      }
    );


    setMessage("");

  };




  const joinChat = ()=>{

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


    {!joined ? (

      <div
        style={{
          width:"350px",
          background:"#fff",
          padding:"25px",
          borderRadius:"12px",
          boxShadow:"0 0 15px rgba(0,0,0,0.2)"
        }}
      >

        <h2
          style={{
            textAlign:"center",
            color:"#222"
          }}
        >
          Join Chat
        </h2>


        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          style={{
            width:"92%",
            padding:"12px",
            border:"1px solid #ccc",
            borderRadius:"6px",
            marginBottom:"8px"
          }}
        />


        <button
          onClick={joinChat}
          style={{
            width:"100%",
            padding:"12px",
            background:"#007bff",
            color:"white",
            border:"none",
            borderRadius:"8px",
            fontWeight:"bold",
            cursor:"pointer"
          }}
        >
          Join Chat
        </button>


      </div>


    ) : (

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

    )}


    </div>

  );

}

export default App;