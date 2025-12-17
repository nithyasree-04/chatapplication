function Sidebar({ activeChat, setActiveChat, username }) {
  const contacts = ["Nithya", "Priyanka", "Sanjana", "Muthu"].filter(
    (name) => name !== username
  );

  return (
    <div className="sidebar">
      <div className="sidebar-header">WhatsApp</div>
      {contacts.map((chat) => (
        <div
          key={chat}
          className={`chat-item ${activeChat === chat ? "active" : ""}`}
          onClick={() => setActiveChat(chat)}
        >
          <div className="avatar">{chat[0]}</div>
          <div>
            <h4>{chat}</h4>
            <p>Last message...</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;
