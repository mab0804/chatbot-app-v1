import Chatbot from "./Chatbot";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import {useState} from "react";
import "./App.css";
function App() {

   const [chatMessages,setChatMessages]=useState([
        { message: "Hello, I'm the chatbot!", sender: "robot" ,key:"id1"},
        { message: "How can I assist you today?", sender: "robot" ,key:"id2"},
    ]);
  
    function sendMessage(newMessage)
    {
      const updatedMessages = [
            ...chatMessages,
            { message: newMessage, sender: "user" ,key:crypto.randomUUID()}
        ];
        setChatMessages(updatedMessages);
       const response= window.Chatbot.getResponse(newMessage);
       console.log("Response from Chatbot:", response);
       setChatMessages([
            ...updatedMessages,
            { message: response, sender: "robot" ,key:crypto.randomUUID()}
        ])
    }

  return (
    <div className="App">
      <ChatMessage chatMessages={chatMessages} />
      <ChatInput sendMessage={sendMessage} />
    </div>
  );
}

export default App;