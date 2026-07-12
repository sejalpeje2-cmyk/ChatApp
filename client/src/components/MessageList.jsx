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
            textAlign: "center",
            color: "#2e7d32",
            fontSize: "10px"
            }}
          >
            {msg.text}
          </p>

        ) : (

          <div
            key={index}
            style={{
              display:"flex",
              justifyContent:
                msg.isMe ? "flex-end" : "flex-start",
              marginBottom:"10px"
            }}
          >

            <div
              style={{
                background:
                  msg.isMe ? "#dcf8c6" : "#fff",
                padding:"10px",
                borderRadius:"10px",
                maxWidth:"70%",
                border:"1px solid #ddd"
              }}
            >

              <strong>
                {msg.username}
              </strong>

              <br/>

              {msg.text}


              {msg.isMe && msg.status && (

                <span
  style={{
    marginLeft: "8px",
    color: msg.status === "read" ? "#2196f3" : "gray",
    fontWeight: "bold",
    fontSize: "14px",
  }}
>
  {msg.status === "sent" && "✓"}
  {msg.status === "delivered" && "✓✓"}
  {msg.status === "read" && "✓✓"}
</span>

              )}

            </div>

          </div>

        )

      )}

    </div>
  );
}

export default MessageList;