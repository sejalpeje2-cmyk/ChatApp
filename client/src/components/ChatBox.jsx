import { useEffect } from "react";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

function ChatBox({
  messages,
  message,
  setMessage,
  sendMessage,
  username,
  typingUser,
  socket,
  onlineUsers
}) {


  useEffect(()=>{

    messages.forEach((msg)=>{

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

  },[messages, username, socket]);



  return (

    <div
      style={{
        width:"500px",
        background:"#fff",
        padding:"20px",
        borderRadius:"10px",
        boxShadow:"0 0 10px rgba(0,0,0,0.2)"
      }}
    >


      <h2
  style={{
    textAlign: "center",
    fontSize: "22px",
    fontWeight: "700",
    color: "#222",
    marginBottom: "15px",
    letterSpacing: "0.5px",
  }}
>
  Realtime Chat App
</h2>



      <p
        style={{
          textAlign:"center",
          color:"green",
          fontSize:"14px"
        }}
      >
        🟢 Online: {onlineUsers.join(", ")}
      </p>



      <MessageList
        messages={messages}
      />



      <p
        style={{
          color:"gray",
          fontStyle:"italic",
          minHeight:"20px"
        }}
      >
        {typingUser
          ?
          `${typingUser} is typing...`
          :
          ""
        }
      </p>



      <MessageInput

        message={message}

        setMessage={setMessage}

        sendMessage={sendMessage}

        username={username}

        socket={socket}

      />


    </div>

  );

}

export default ChatBox;