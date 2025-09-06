export default function MessageBubble({ role, content }) {

    return (
      <div
        className={`p-3 my-2 rounded-lg max-w-lg ${
          role === "user"
            ? "bg-green-500 text-white self-start"
            : "bg-gray-200 text-black self-start"
        }`}
      >
        
       <h2>{content}</h2>
      </div>
    );
  }
  