import { useState, useEffect, useRef } from "react";
import ChatBox from "./ChatBox";
import InputBox from "./InputBox";

export default function ChatApp() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const endOfMessagesRef = useRef(null);

  const [threadId] = useState(getOrCreateThreadId);

  function getOrCreateThreadId() {
    let threadId = localStorage.getItem("threadId");
    if (!threadId) {
      threadId = `${Date.now().toString(36)}${Math.random().toString(36).substring(2, 8)}`;
      localStorage.setItem("threadId", threadId);
    }
    return threadId;
  }


  async function callServer(inputText) {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/chat`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ threadId, message: inputText }),
      });

      if (!response.ok) throw new Error("Error generating the response.");
      const result = await response.json();
      return result.message;
    } catch (error) {
      console.log("Error :", error);
      
      return "Something went wrong!";
    }
  }

  async function handleSend(text) {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setLoading(true);

    const reply = await callServer(text);
    setMessages((prev) => [...prev, { sender: "assistant", text: reply }]);
    setLoading(false);
  }

  // Auto scroll effect
  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="container mx-auto max-w-3xl pb-44 px-2 overflow-y-auto min-h-screen">
      <ChatBox messages={messages} loading={loading} />
      <div ref={endOfMessagesRef} />
      <InputBox onSend={handleSend} />
    </div>
  );
}
