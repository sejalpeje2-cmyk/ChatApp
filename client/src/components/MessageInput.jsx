function MessageInput({
  message,
  setMessage,
  sendMessage,
  username,
  socket
}) {

  const handleTyping = (e) => {
  setMessage(e.target.value);

  console.log("Typing:", username);

  if (e.target.value.trim() !== "") {
    socket.emit("typing", username);
  } else {
    socket.emit("stopTyping");
  }
};

  const handleSend = () => {
  console.log("Send button clicked");

  socket.emit("stopTyping");
  sendMessage();
};

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <input
        type="text"
        value={message}
        onChange={handleTyping}
        placeholder="Type your message..."
        style={{
  flex: 1,
  padding: "12px",
  fontSize: "17px",
  border: "1px solid #ccc",
  borderRadius: "8px",
}}
      />

      <button
        onClick={handleSend}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Send
      </button>
    </div>
  );
}

export default MessageInput;