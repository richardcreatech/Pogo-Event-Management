import { useEffect, useId, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import "./PogoChatbot.css";

const SCROLL_THRESHOLD = 180;
const RESPONSE_DELAY = 450;

function getBotResponse(message) {
  const text = message
    .toLowerCase()
    .trim()
    .replace(/[^\w\s']/g, " ")
    .replace(/\s+/g, " ");

  if (/^(hi|hello|hey|hiya)( there| pogo| bot)?$/.test(text)) {
    return "Hey there! 👋 Ready to find your next good time?";
  }
  if (/\b(are you a real person|are you human|real person|real human)\b/.test(text)) {
    return "Unfortunately, no. I'm a bunch of code with excellent social skills. 😂";
  }
  if (/\b(are you coming|will you come).*\b(party|event)\b/.test(text)) {
    return "I would, but I haven't figured out how to leave the browser yet. 😭";
  }
  if (/\b(who are you|what are you)\b/.test(text)) {
    return "I'm Pogo's little digital sidekick: here to help you find the fun. 🤖";
  }
  if (/\b(what is pogo|what's pogo|tell me about pogo)\b/.test(text)) {
    return "Pogo is where good people, great experiences and unforgettable moments come together. Think of it as your invitation to step outside the ordinary.";
  }
  if (/\bwhat can i do\b|\bwhat can i find\b|\bwhat do you do\b/.test(text)) {
    return "You can discover events and experiences, meet your kind of people, and find a good reason to get out there.";
  }
  if (/\b(where are you located|where are you based|where is pogo|location)\b/.test(text)) {
    return "Our activities and locations are always evolving, so check the website for the latest Pogo updates. The fun is on the move! 🌍";
  }
  if (/\b(join|waitlist|sign up|signup)\b/.test(text)) {
    return "You can join the waitlist from the button at the top of the website. We'll save you a spot! ✨";
  }
  if (/\bevents?\b/.test(text)) {
    return "You can explore upcoming Pogo events right here on the website. Keep an eye out—your next favourite night might be just around the corner.";
  }

  return "I didn't quite catch that. Try asking about Pogo, events, or joining the waitlist—and if all else fails, try turning the fun off and on again. 😉";
}

function PogoChatbot() {
  const [visible, setVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 0,
      sender: "bot",
      text: "Hey! I'm Pogo Bot. Ask me about Pogo, events, or how to join. 👋",
    },
  ]);
  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const nextMessageIdRef = useRef(1);
  const responseTimersRef = useRef(new Set());
  const chatId = `pogo-chat-${useId()}`;

  useEffect(() => {
    const revealAfterScroll = () => {
      if (window.scrollY >= SCROLL_THRESHOLD) setVisible(true);
    };

    window.addEventListener("scroll", revealAfterScroll, { passive: true });
    revealAfterScroll();
    return () => window.removeEventListener("scroll", revealAfterScroll);
  }, []);

  useEffect(
    () => () => {
      responseTimersRef.current.forEach((timer) => window.clearTimeout(timer));
      responseTimersRef.current.clear();
    },
    []
  );

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView?.({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "end",
    });
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const sendMessage = (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMessage = {
      id: nextMessageIdRef.current++,
      sender: "user",
      text,
    };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsTyping(true);

    const response = getBotResponse(text);
    const timer = window.setTimeout(() => {
      responseTimersRef.current.delete(timer);
      setMessages((current) => [
        ...current,
        { id: nextMessageIdRef.current++, sender: "bot", text: response },
      ]);
      setIsTyping(responseTimersRef.current.size > 0);
    }, RESPONSE_DELAY);
    responseTimersRef.current.add(timer);
  };

  const closeChat = () => {
    setIsOpen(false);
    launcherRef.current?.focus();
  };

  return (
    <div className="pogo-chatbot">
      <section
        id={chatId}
        className={`pogo-chatbot__panel${isOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="false"
        aria-labelledby={`${chatId}-title`}
        aria-hidden={!isOpen}
      >
        <header className="pogo-chatbot__header">
          <span className="pogo-chatbot__header-icon" aria-hidden="true">
            <Bot size={21} strokeWidth={2.2} />
          </span>
          <div className="pogo-chatbot__heading">
            <h2 id={`${chatId}-title`}>Pogo Bot</h2>
            <span className="pogo-chatbot__status">
              <span className="pogo-chatbot__status-dot" aria-hidden="true" />
              Online
            </span>
          </div>
          <button
            type="button"
            className="pogo-chatbot__close"
            aria-label="Close Pogo Bot chat"
            onClick={closeChat}
          >
            <X size={19} />
          </button>
        </header>

        <div className="pogo-chatbot__messages" role="log" aria-label="Chat messages">
          {messages.map((message) => (
            <div
              className={`pogo-chatbot__message is-${message.sender}`}
              key={message.id}
            >
              {message.text}
            </div>
          ))}
          {isTyping && (
            <div className="pogo-chatbot__message is-bot pogo-chatbot__typing" aria-label="Pogo Bot is typing">
              <span />
              <span />
              <span />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="pogo-chatbot__composer" onSubmit={sendMessage}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            maxLength={500}
            placeholder="Ask me something..."
            aria-label="Message Pogo Bot"
            onChange={(event) => setInput(event.target.value)}
          />
          <button
            type="submit"
            className="pogo-chatbot__send"
            aria-label="Send message"
            disabled={!input.trim()}
          >
            <Send size={18} />
          </button>
        </form>
      </section>

      <button
        ref={launcherRef}
        type="button"
        className={`pogo-chatbot__launcher${visible ? " is-visible" : ""}`}
        aria-label={isOpen ? "Close Pogo Bot chat" : "Open Pogo Bot chat"}
        aria-expanded={isOpen}
        aria-controls={chatId}
        aria-hidden={!visible}
        disabled={!visible}
        onClick={() => setIsOpen((current) => !current)}
      >
        <Bot size={28} strokeWidth={2.1} />
      </button>
    </div>
  );
}

export default PogoChatbot;
