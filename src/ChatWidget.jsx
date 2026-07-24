import { useState, useRef, useEffect } from 'react';

// Deployed backend URL
const API_URL = 'https://portfolio-backend-wb0a.onrender.com/chat';

const INITIAL_MESSAGES = [
  {
    role: 'assistant',
    text: "Hi! I'm Mani's AI assistant. Ask me anything about his background, skills, or projects 👋",
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  },
];

// Helper to get current time string
function getCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ── Individual message bubble ──────────────────────────────────────────────
function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center mr-2 mt-0.5 text-xs shadow-md text-white font-bold">
          🤖
        </div>
      )}
      <div className="flex flex-col max-w-[78%]">
        <div
          className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed break-words shadow-sm ${
            isUser
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-sm'
              : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
          }`}
        >
          {message.text}
        </div>
        <span
          className={`text-[10px] text-gray-400 mt-1 block px-1 ${
            isUser ? 'text-right' : 'text-left'
          }`}
        >
          {message.time || getCurrentTime()}
        </span>
      </div>
    </div>
  );
}

// ── Typing indicator ───────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex justify-start mb-3">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center mr-2 mt-0.5 text-xs shadow-md text-white font-bold">
        🤖
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm shadow-sm px-4 py-3.5 flex items-center gap-1.5">
        <span
          className="w-2 h-2 rounded-full bg-purple-500 animate-bounce"
          style={{ animationDelay: '0ms' }}
        />
        <span
          className="w-2 h-2 rounded-full bg-purple-500 animate-bounce"
          style={{ animationDelay: '150ms' }}
        />
        <span
          className="w-2 h-2 rounded-full bg-purple-500 animate-bounce"
          style={{ animationDelay: '300ms' }}
        />
      </div>
    </div>
  );
}

// ── Main widget ────────────────────────────────────────────────────────────
export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom whenever messages change or loading state toggles
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const sendMessage = async () => {
    const text = inputValue.trim();
    if (!text || isLoading) return;

    const userMessage = { role: 'user', text, time: getCurrentTime() };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      const replyText =
        data.reply ?? "I received your message but couldn't parse the response.";

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: replyText, time: getCurrentTime() },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Sorry, something went wrong. Please try again in a moment.',
          time: getCurrentTime(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* ── Chat window ─────────────────────────────────────────────────── */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 flex flex-col rounded-2xl shadow-2xl overflow-hidden border border-gray-100 bg-gray-50 transition-all duration-300 transform scale-100 origin-bottom-right"
          style={{ width: '380px', height: '500px' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-purple-700 to-indigo-800 flex-shrink-0 text-white shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lg border border-white/20">
                🤖
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-wide">Ask about Mani</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400/50" />
                  <span className="text-[10px] text-purple-200 font-medium">AI Assistant • Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors duration-150 text-base leading-none focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              ✕
            </button>
          </div>

          {/* Message list */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1 bg-gray-50 scroll-smooth">
            {messages.map((msg, idx) => (
              <MessageBubble key={idx} message={msg} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="flex-shrink-0 flex items-center gap-2 px-4 py-4 border-t border-gray-100 bg-white">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              placeholder="Ask a question about Mani..."
              className="flex-1 text-sm px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition"
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !inputValue.trim()}
              aria-label="Send message"
              className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-purple-600 shadow-md hover:shadow-purple-500/20 active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 rotate-90"
              >
                <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* ── Chatbot FAB ──────────────────────────────────────────────────── */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {/* Tooltip label — visible when chat is closed */}
        {!isOpen && (
          <span className="bg-gray-900 text-white text-xs font-semibold px-3 py-2 rounded-full shadow-lg whitespace-nowrap border border-gray-800/20">
            Chat with AI ✨
          </span>
        )}

        {/* Button wrapper — provides the pulsing ring when closed */}
        <div className="relative">
          {!isOpen && (
            <span className="absolute inset-0 rounded-full bg-purple-500 opacity-40 animate-ping" />
          )}
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close chat' : 'Chat with AI'}
            className="relative w-14 h-14 rounded-full text-white shadow-xl flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2 hover:scale-105 active:scale-95"
            style={{
              background: isOpen
                ? '#1e1b4b'
                : 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)',
            }}
          >
            {isOpen ? (
              /* ✕ close icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6"
              >
                <path
                  fillRule="evenodd"
                  d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              /* Bot / AI icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-7 h-7"
              >
                <path d="M13 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm-2 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
                <path
                  fillRule="evenodd"
                  d="M12 2a1 1 0 0 1 1 1v1.07A8.001 8.001 0 0 1 20 12v1a2 2 0 0 1-2 2h-.17A6.001 6.001 0 0 1 6.17 15H6a2 2 0 0 1-2-2v-1a8.001 8.001 0 0 1 7-7.93V3a1 1 0 0 1 1-1Zm-6 10a6 6 0 1 1 12 0v1H6v-1Zm1.17 3a6.001 6.001 0 0 0 9.66 0H7.17Z"
                  clipRule="evenodd"
                />
                <path d="M9 19a1 1 0 0 1 1-1h4a1 1 0 1 1 0 2h-4a1 1 0 0 1-1-1Z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </>
  );
}

export default ChatWidget;
