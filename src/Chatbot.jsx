function Chatbot({message,sender}) {
  return (
    <div className={sender==="user"?"chat-message-user":"chat-message-robot"}>
      {sender==="robot"&&<img src="/robot.png" alt="Robot" className="chat-message-avatar"/>}
      <div className="chat-message-text">
        {message}
      </div>
      {sender==="user"&&<img src="/user.png" alt="User" className="chat-message-avatar"/>}
    </div>
  );
}

export default Chatbot;