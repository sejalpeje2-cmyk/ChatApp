import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import ChatBox from "./components/ChatBox";

const socket = io("http://localhost:5000");

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);
  const [typingUser, setTypingUser] = useState("");

  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    socket.on("onlineUsers", (users) => {
  console.log("Online Users:", users);
});

    socket.on("connect_error", () => {
      alert("Unable to connect to the server.");
    });
    socket.on("userTyping", (username) => {
  setTypingUser(username);
});

socket.on("userStoppedTyping", () => {
  setTypingUser("");
});

    return () => {
      socket.off("receiveMessage");
      socket.off("connect_error");
    };
  }, []);

  const sendMessage = () => {
  console.log("sendMessage called");

  if (!message.trim()) return;

  const chatMessage = {
    username,
    text: message,
  };

  console.log(chatMessage);

  socket.emit("sendMessage", chatMessage);

  setMessage("");
};
  const joinChat = () => {
  if (!username.trim()) return;

  socket.emit("join", username);

  localStorage.setItem("username", username);

  setJoined(true);
};

  return (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f4f4f4",
    }}
  >
    {!joined ? (
      <div
        style={{
          width: "350px",
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Join Chat</h2>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        <button
          onClick={joinChat}
          style={{
            width: "100%",
            padding: "10px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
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
/>
    )}
  </div>
);
}
export default App;