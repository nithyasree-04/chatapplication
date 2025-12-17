import { useState } from "react";
import Sidebar from "./sidebar";
import ChatWindow from "./Chatwindow";
import "./App.css";

function App() {
  const contacts = ["Nithya", "Priyanka", "Sanjana", "Muthu"];
  const [username, setUsername] = useState("");
  const [tempName, setTempName] = useState("");
  const [activeChat, setActiveChat] = useState("");

  // Login screen
  if (!username) {
    return (
      <div className="login">
        <h2>Enter your name</h2>
        <input
          type="text"
          placeholder="Your name..."
          value={tempName}
          onChange={(e) => setTempName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && tempName.trim()) {
              setUsername(tempName.trim());
              setActiveChat(contacts.find((c) => c !== tempName.trim()) || "");
            }
          }}
        />
        <button
          onClick={() => {
            if (tempName.trim()) {
              setUsername(tempName.trim());
              setActiveChat(contacts.find((c) => c !== tempName.trim()) || "");
            }
          }}
        >
          Start Chat
        </button>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Sidebar
        activeChat={activeChat}
        setActiveChat={setActiveChat}
        username={username}
      />
      <ChatWindow activeChat={activeChat} username={username} />
    </div>
  );
}

export default App;
