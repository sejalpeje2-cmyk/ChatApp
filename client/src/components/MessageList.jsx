function MessageList({ messages }) {
  return (
    <div
      style={{
        height: "300px",
        border: "1px solid #ccc",
        marginBottom: "10px",
        padding: "10px",
        overflowY: "auto",
      }}
    >
      {messages.map((msg, index) =>
  msg.type === "system" ? (
    <p
      key={index}
      style={{
        color: "green",
        fontStyle: "italic",
        textAlign: "center",
      }}
    >
      {msg.text}
    </p>
  ) : (
    <p key={index}>
      <strong>{msg.username}:</strong> {msg.text}
    </p>
  )
)}
    </div>
  );
}

export default MessageList;