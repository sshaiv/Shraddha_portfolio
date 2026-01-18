// src/components/Chatbot.js
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Shraddha's portfolio assistant. How can I help you today? 🤖",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    const responses = {
      greetings: [
        "Hello! 👋 How can I help you?",
        "Hi there! 😊 Feel free to ask about my work.",
        "Hey! Welcome to Shraddha's portfolio.",
      ],
      skills: [
        "I specialize in React, Next.js, JavaScript,flutter, Mysql, HTML, CSS, and responsive UI development.",
        "My core skills include frontend development, UI design, API integration, and dashboard systems.",
        "I build scalable, clean, and user-friendly web applications.",
      ],
      projects: [
        "I have worked on healthcare projects like EMR systems, Nursing dashboards, Doctor apps, and Patient management platforms.",
        "My projects focus on hospital workflows, data management, and responsive dashboards.",
        "You can check all my work in the Projects section.",
      ],
      experience: [
        "I have 1+ year of experience building healthcare web applications.",
        "I’ve worked on real-world hospital systems like EMR, nursing station dashboards, and admin panels.",
        "My experience includes building production-ready interfaces and APIs.",
      ],
      contact: [
        "You can contact me using the contact form on this page.",
        "You can also find me on GitHub: https://github.com/sshaiv",
        "I’m open to new opportunities and collaborations!",
      ],
      about: [
        "I'm a passionate frontend developer focused on building clean and user-friendly applications.",
        "I love solving real-world problems using technology.",
        "I enjoy working on healthcare-based platforms and dashboards.",
      ],
      default: [
        "I can help you with my skills, projects, or experience. 😊",
        "Feel free to ask me about my work!",
        "What would you like to know?",
      ],
    };

    if (
      message.includes("hello") ||
      message.includes("hi") ||
      message.includes("hey")
    ) {
      return responses.greetings[
        Math.floor(Math.random() * responses.greetings.length)
      ];
    }
    if (message.includes("skill") || message.includes("tech")) {
      return responses.skills[
        Math.floor(Math.random() * responses.skills.length)
      ];
    }
    if (message.includes("project") || message.includes("work")) {
      return responses.projects[
        Math.floor(Math.random() * responses.projects.length)
      ];
    }
    if (message.includes("experience") || message.includes("job")) {
      return responses.experience[
        Math.floor(Math.random() * responses.experience.length)
      ];
    }
    if (
      message.includes("contact") ||
      message.includes("email") ||
      message.includes("reach")
    ) {
      return responses.contact[
        Math.floor(Math.random() * responses.contact.length)
      ];
    }
    if (message.includes("about") || message.includes("who")) {
      return responses.about[
        Math.floor(Math.random() * responses.about.length)
      ];
    }
    if (message.includes("hire") || message.includes("opportunity")) {
      return "I'm currently open to opportunities! You can contact me through the form on this website.";
    }
    if (message.includes("thanks")) {
      return "You're welcome! 😊";
    }
    if (message.includes("bye")) {
      return "Goodbye! 👋 Feel free to come back anytime.";
    }

    return responses.default[
      Math.floor(Math.random() * responses.default.length)
    ];
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current.focus();
      }, 300);
    }
  }, [isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getBotResponse(input);
      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 900);
  };

  const quickReplies = [
    "What are your skills?",
    "Tell me about your projects",
    "How much experience do you have?",
    "How can I contact you?",
    "Tell me about yourself",
  ];

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <>
      <motion.button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        💬
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window"
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
          >
            <div className="chatbot-header">
              <div className="chatbot-title">
                <div className="bot-avatar">🤖</div>
                <div>
                  <h3>Portfolio Assistant</h3>
                  <span className="status">Online</span>
                </div>
              </div>

              <button className="close-btn" onClick={() => setIsOpen(false)}>
                ✕
              </button>
            </div>

            <div className="chatbot-messages">
              {messages.map((message) => (
                <div key={message.id} className={`message ${message.sender}`}>
                  <div className="message-content">{message.text}</div>
                  <div className="message-time">
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="quick-replies-container">
              <div className="quick-replies">
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    className="quick-reply"
                    onClick={() => setInput(reply)}
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>

            <form className="chatbot-input" onSubmit={handleSend}>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="send-btn"
              >
                <span className="send-icon">➤</span>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
