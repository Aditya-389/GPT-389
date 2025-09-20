


export default function ChatBox({ messages, loading }) {
  return (
    <div className="space-y-4">
      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`p-4 rounded-xl w-130 whitespace-pre-wrap break-words ${
            msg.sender === "user"
              ? "bg-neutral-800 ml-auto"
              : "w-full"
          }`}
        >
          {msg.text}
        </div>
        
      ))}
      
      {loading && (
        <div className="my-6 animate-pulse text-gray-400">Thinking...</div>
      )}
    </div>
  );
}
