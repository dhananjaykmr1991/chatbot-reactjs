import { useState } from "react";
import MessageBubble from "./MessageBubble";
import { streamChat } from "../lib/api";

export default function ChatWindow({  messages, onSend }) {
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);

  const handleSend = async () => {
    setInputDisabled(true);
    if (!input.trim()) return;
  
    const userMsg = { role: "user", content: input };
    const threadId = await onSend(userMsg); 
  
    let assistantMsg = { role: "assistant", content: "Thinking..." };
    onSend(assistantMsg);
  
    setIsStreaming(true);
    await streamChat(
      threadId,
      input,
      (delta) => {
        if (assistantMsg.content === "Thinking...") {
          // first chunk, replace placeholder
          assistantMsg.content = delta;
        } else {
          assistantMsg.content += delta;
        }
        onSend({ ...assistantMsg });
      },
      () => setIsStreaming(false)
    );
    
  
    setInput("");
    setInputDisabled(false);
  };
  


  return (
    <div className="flex flex-col flex-1">
      <div className="flex-1 p-4 overflow-y-auto flex flex-col">
        {messages.map((m, idx) => (
          <MessageBubble key={idx} role={m.role} content={m.content} />
        ))}
      </div>
      <div className="p-4 border-t flex">
        <input
          value={inputDisabled? '' : input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          className= {inputDisabled? 'flex-1 border border-gray-300 p-2 rounded': 'flex-1 border p-2 rounded'}
          placeholder= {inputDisabled? '' : "Type here..."}
          disabled={isStreaming}
        />
        <button
          onClick={handleSend}
          className="ml-2 px-4 py-2 bg-green-600 text-white rounded"
          disabled={isStreaming}
        >
          Send
        </button>
      </div>
    </div>
  );
}
