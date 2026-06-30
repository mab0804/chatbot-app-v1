import Chatbot from "./Chatbot";
import {useState,useEffect,useRef} from "react";
function ChatMessage({chatMessages})
{
    const containerRef=useRef(null);
   useEffect(() =>{
    const container=containerRef.current;
    if(container)
    {
        container.scrollTop=container.scrollHeight;
    }
   },[chatMessages])
    return (
        <div 
            className="chat-messages-container"
            ref={containerRef}>
            {chatMessages.map((chatMessage) => {
                return (
                    <Chatbot
                        key={chatMessage.key} 
                        message={chatMessage.message} 
                        sender={chatMessage.sender}
                     />
                );
            })}
        </div>
    )
}
export default ChatMessage;