import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function ChatWindow({ activeChat, username }) {
  const [messagesMap, setMessagesMap] = useState({});
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);

  const messages = messagesMap[activeChat] || [];

  // Auto scroll to bottom
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    if (!username) return;

    socket.emit("register", username);

    socket.on("receiveMessage", (data) => {
      const chatPartner =
        data.sender === username ? data.receiver : data.sender;

      setMessagesMap((prev) => ({
        ...prev,
        [chatPartner]: [...(prev[chatPartner] || []), data],
      }));
    });

    return () => socket.off("receiveMessage");
  }, [username]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const data = { sender: username, receiver: activeChat, text: message };

    socket.emit("sendMessage", data);

    setMessagesMap({
      ...messagesMap,
      [activeChat]: [...messages, { ...data, sender: "me" }],
    });

    setMessage("");
  };

  if (!activeChat) {
    return <div className="chat-window">Select a contact to start chatting</div>;
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h3>{activeChat}</h3>
        <span>Online</span>
      </div>

      <div className="chat-body">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`bubble ${msg.sender === "me" ? "sent" : "received"}`}
          >
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-footer">
        <input
          placeholder="Type a message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>➤</button>
      </div>
    </div>
  );
}

export default ChatWindow;
