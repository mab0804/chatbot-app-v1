import ChatMessage from "./ChatMessage";
import {useState} from "react";
import "./App.css";

function ChatInput({ sendMessage })
{
    const [inputValue, setInputValue] = useState("");
    function handleSendMessage() {
        sendMessage(inputValue);
        setInputValue("");
    }
    return (
        <div className="chat-input-container">
        <input
            type="text"
            placeholder="Type your message..."
            onChange={(e) => {
                setInputValue(e.target.value);
            }}
            value={inputValue}
            className="chat-input"
        />
        <button 
        onClick={handleSendMessage}
        className="send-button"
        >Send</button>
        </div>
    )
}
export default ChatInput;