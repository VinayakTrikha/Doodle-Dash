import { useState } from "react";

const ChatBox = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const handleClick = () => {
    setMessages((prev) => [, input,...prev]);
    setInput("");
  };
  return (
    <div className="flex flex-col mr-5 ml-10 mt-[6px]">
      <div>
        <div>ChatBox Component</div>
        <div className=" flex flex-col-reverse overflow-scroll h-[400px] min-w-[200px] border-[1px] border-s-[1px] bg-white rounded-lg shadow-md p-4">
          {messages.map((mssg) => (
            <span>{mssg}</span>
          ))}
        </div>
      </div>
      <input
        type="text"
        value={input}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleClick();
        }}
        onChange={(e) => setInput(e.target.value)}
        className="border-[1px] border-solid border-black mt-5 rounded-lg bg-white px-2 h-10"
      />
      <button
        type="submit"
        onClick={handleClick}
        className="border-[1px] border-solid border-black mt-5 rounded-lg bg-green-700 px-2 h-10"
      >
        Send
      </button>
    </div>
  );
};
export default ChatBox;
