import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

function ChatBox({
  messages,
  message,
  setMessage,
  sendMessage,
  username,
  typingUser,
  socket
}) {
  return (
    <div
      style={{
        width: "400px",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Realtime Chat App</h2>

      <MessageList messages={messages} />

      {/* Typing Indicator */}
      <p
        style={{
          color: "gray",
          fontStyle: "italic",
          minHeight: "20px",
          marginBottom: "10px",
        }}
      >
        {typingUser ? `${typingUser} is typing...` : ""}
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