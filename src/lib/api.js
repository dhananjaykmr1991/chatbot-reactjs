import API_BASE from '../utils/config.js';


// Get all threads (guest or user)
export async function fetchThreads() {
  const res = await fetch(`${API_BASE}/threads`, { credentials: "include" });
  return res.json();
}

// Create new thread
export async function createThread() {
  const res = await fetch(`${API_BASE}/threads`, {
    method: "POST",
    credentials: "include",
  });
  return res.json();
}

// Fetch messages in a thread
export async function fetchThreadMessages(threadId) {
  const res = await fetch(`${API_BASE}/threads/${threadId}`, { credentials: "include" });
  return res.json();
}

// Stream chat response
export async function streamChat(threadId, userInput, onDelta, onDone) {
  console.log("Streaming chat for thread:", threadId ,` user input:`, userInput);
  const res = await fetch(`${API_BASE}/chat/stream`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // so cookies (session_id) are sent
    body: JSON.stringify({ thread_id: threadId, user_input: userInput }),
  });

  if (!res.body) throw new Error("No response body");

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split("\n").filter(Boolean);

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = JSON.parse(line.slice(6));
        if (data.delta) onDelta(data.delta);
        if (data.done) onDone();
      }
    }
  }
}
