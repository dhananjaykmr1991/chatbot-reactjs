import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import { fetchThreads, createThread, fetchThreadMessages } from "./lib/api";

export default function App() {
  const [threads, setThreads] = useState([]);
  const [currentThread, setCurrentThread] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchThreads().then(setThreads);
  }, []);

  const handleSelectThread = async (tid) => {
    setCurrentThread(tid);
    const data = await fetchThreadMessages(tid);
    console.warn("Fetched messages for thread", tid, data);
    setMessages(data.messages);
  };

  const handleNewChatButton = async () => {
    setMessages([]);
    setCurrentThread(null);
  };

  const handleNewThread = async () => {
    const t = await createThread();
    console.log("Created new thread:", t);
    setCurrentThread(t.thread_id);
    setThreads((prev) => [t, ...prev]); 
    return t; 
  };

  const handleSend = async (msg) => {
    let threadId = currentThread;
  
    if (messages.length === 0 && msg.role === "user") {
      const t = await handleNewThread();  
      threadId = t.thread_id;             
    }
  
    setMessages((prev) => {
      
      if (msg.role === "user" || prev[prev.length - 1].role === "user") {
        return [...prev, msg];
      } else {
        
        return [...prev.slice(0, -1), msg];
      }
    });
  
    return threadId; // optional: return to ChatWindow if needed
  };

  return (
    <div className="flex h-screen">
      <Sidebar
        threads={threads}
        currentThread= {currentThread}
        onSelect={handleSelectThread}
        onNew={handleNewChatButton}
      />
      
      <ChatWindow
        threadId={currentThread}
        messages={messages}
        onSend={handleSend}
      />
      
    </div>
  );
}
