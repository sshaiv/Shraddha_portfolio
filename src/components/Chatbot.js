// src/components/Chatbot.js
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';


const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hello! I'm your portfolio assistant. How can I help you today? 🤖",
            sender: 'bot',
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // AI Responses based on keywords
    const getBotResponse = (userMessage) => {
        const message = userMessage.toLowerCase();

        // Define responses based on keywords
        const responses = {
            greetings: [
                "Hello there! 👋 How can I assist you today?",
                "Hi! Nice to meet you! 😊",
                "Hey! I'm here to help you explore this portfolio."
            ],
            skills: [
                "I specialize in React, Node.js, JavaScript, TypeScript, and modern web technologies. Check the Skills section for details!",
                "My technical skills include frontend development with React, backend with Node.js, and various databases and tools.",
                "I have expertise in full-stack web development, UI/UX design, and cloud technologies."
            ],
            projects: [
                "I've worked on various projects including e-commerce platforms, task management apps, and AI tools. Check the Projects section!",
                "You can view my recent projects in the Projects section. They include full-stack applications and modern web solutions.",
                "My projects showcase my skills in React, Node.js, and other technologies. Take a look at the Projects section!"
            ],
            experience: [
                "I have 3+ years of experience in web development with roles ranging from Frontend to Full Stack Developer.",
                "My experience includes working with startups and tech companies, building scalable web applications.",
                "Check out my Experience section to see my professional journey and accomplishments."
            ],
            contact: [
                "You can contact me through the contact form on this page or via email at hello@example.com.",
                "Feel free to reach out through the Contact section. I'm always open to new opportunities!",
                "You can connect with me through LinkedIn or email. Check the Contact section for details."
            ],
            about: [
                "I'm a passionate developer who loves creating beautiful, functional web experiences.",
                "I enjoy solving complex problems and building innovative solutions. Learn more in the About section.",
                "I believe in writing clean code and creating intuitive user experiences."
            ],
            default: [
                "That's interesting! Could you tell me more about what you're looking for?",
                "I can help you learn more about my skills, projects, or experience. What would you like to know?",
                "Feel free to ask about specific skills or projects you're interested in!",
                "I'm here to help! You can ask about my work, skills, or how to contact me."
            ]
        };

        // Check for keywords
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            return responses.greetings[Math.floor(Math.random() * responses.greetings.length)];
        }
        if (message.includes('skill') || message.includes('tech') || message.includes('language')) {
            return responses.skills[Math.floor(Math.random() * responses.skills.length)];
        }
        if (message.includes('project') || message.includes('work') || message.includes('portfolio')) {
            return responses.projects[Math.floor(Math.random() * responses.projects.length)];
        }
        if (message.includes('experience') || message.includes('job') || message.includes('work history')) {
            return responses.experience[Math.floor(Math.random() * responses.experience.length)];
        }
        if (message.includes('contact') || message.includes('email') || message.includes('reach')) {
            return responses.contact[Math.floor(Math.random() * responses.contact.length)];
        }
        if (message.includes('about') || message.includes('who are you')) {
            return responses.about[Math.floor(Math.random() * responses.about.length)];
        }
        if (message.includes('hire') || message.includes('job opportunity') || message.includes('work with')) {
            return "I'm currently open to new opportunities! You can contact me through the form above or email me at hello@example.com.";
        }
        if (message.includes('thanks') || message.includes('thank you')) {
            return "You're welcome! 😊 Let me know if you need anything else.";
        }
        if (message.includes('bye') || message.includes('goodbye')) {
            return "Goodbye! Feel free to come back anytime if you have more questions. 👋";
        }

        return responses.default[Math.floor(Math.random() * responses.default.length)];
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

        // Add user message
        const userMessage = {
            id: messages.length + 1,
            text: input,
            sender: 'user',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate bot typing delay
        setTimeout(() => {
            const botResponse = getBotResponse(input);
            const botMessage = {
                id: messages.length + 2,
                text: botResponse,
                sender: 'bot',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1000 + Math.random() * 500); // Random delay for natural feel
    };

    const handleQuickReply = (reply) => {
        setInput(reply);
        setTimeout(() => {
            const fakeEvent = { preventDefault: () => { } };
            handleSend(fakeEvent);
        }, 100);
    };

    const quickReplies = [
        "What are your skills?",
        "Show me your projects",
        "Tell me about your experience",
        "How can I contact you?",
        "Tell me about yourself"
    ];

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <>
            {/* Chatbot Toggle Button */}
            <motion.button
                className="chatbot-toggle"
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Open chatbot"
            >
                <span className="chat-icon">💬</span>
                {!isOpen && messages.length <= 1 && (
                    <span className="notification-dot"></span>
                )}
            </motion.button>

            {/* Chatbot Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="chatbot-window"
                        initial={{ opacity: 0, scale: 0.8, y: 100 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 100 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    >
                        <div className="chatbot-header">
                            <div className="chatbot-avatar">
                                <div className="avatar-image">🤖</div>
                            </div>
                            <div className="chatbot-info">
                                <h3>Portfolio Assistant</h3>
                                <p className="chatbot-status">
                                    <span className="status-dot online"></span>
                                    Online • Ready to help
                                </p>
                            </div>
                            <button
                                className="close-btn"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close chatbot"
                            >
                                ×
                            </button>
                        </div>

                        <div className="chatbot-messages">
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    className={`message ${message.sender}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="message-content">
                                        {message.text}
                                    </div>
                                    <div className="message-time">
                                        {formatTime(message.timestamp)}
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="message bot">
                                    <div className="typing-indicator">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="quick-replies">
                            {quickReplies.map((reply, index) => (
                                <motion.button
                                    key={index}
                                    className="quick-reply"
                                    onClick={() => handleQuickReply(reply)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {reply}
                                </motion.button>
                            ))}
                        </div>

                        <form className="chatbot-input" onSubmit={handleSend}>
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your message here..."
                                aria-label="Chat message input"
                            />
                            <motion.button
                                type="submit"
                                className="send-btn"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                disabled={!input.trim()}
                                aria-label="Send message"
                            >
                                <span className="send-icon">↑</span>
                            </motion.button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Chatbot;