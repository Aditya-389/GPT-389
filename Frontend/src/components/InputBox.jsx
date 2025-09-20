



import { useState, useRef, useEffect } from "react";

export default function InputBox({ onSend }) {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  function handleKeyPress(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  function sendMessage() {
    if (text.trim()) {
      onSend(text);
      setText("");
    }
  }

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto"; // reset height
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`; 
    }
  }, [text]);

  return (
    <div className="fixed inset-x-0 bottom-0 bg-neutral-900 flex flex-col ">
      <div className=" flex items-center justify-center">
        <div className="bg-neutral-800 p-2 rounded-3xl w-full max-w-3xl mb-3">
          <textarea
            ref={textareaRef}
            id="input"
            className="w-full resize-none outline-0 p-3 bg-transparent overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track "
            placeholder="Type your message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <div className="flex items-center justify-end">
            <button
              onClick={sendMessage}
              className="bg-white px-4 py-1 text-black rounded-full cursor-pointer hover:bg-gray-300"
            >
              Ask
            </button>
          </div>
        </div>
      </div>
      <span className="text-center mb-1 text-sm">This can also make mistakes. Use it on your own risk.</span>
    </div>
  );
}
