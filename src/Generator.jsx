import { useState, useEffect, useRef } from 'react';

export default function Generator() {
    const [isOpen, setIsOpen] = useState(true);
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const handleAskQuestion = async () => {
        if (!question.trim()) return;

        const userMessage = question;
        setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
        setQuestion("");
        setLoading(true);

        try {
            const response = await fetch('https://inngest-project.vercel.app/user/ask', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ user_question: userMessage }),
            });

            const data = await response.json();

            if (response.ok) {
                setMessages(prev => [...prev, { type: 'ai', text: data.answer }]);
            } else {
                setMessages(prev => [...prev, {
                    type: 'ai',
                    text: "Error: " + (data.detail || "The AI could not process this request.")
                }]);
            }
        } catch (error) {
            console.error("Query failed:", error);
            setMessages(prev => [...prev, {
                type: 'ai',
                text: "Failed to connect to the server. Please try again later."
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleAskQuestion();
        }
    };

    const handleCopy = async (text, index) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
            {/* Modal Overlay */}
            {(
                <div
                    className="fixed inset-0 bg-white bg-opacity-40 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 z-50"
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className="bg-white rounded-none sm:rounded-2xl shadow-2xl w-full h-full sm:h-auto sm:max-w-4xl flex flex-col sm:max-h-[90vh] border border-indigo-100"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-3 sm:px-6 py-4 sm:py-5 border-b border-indigo-100 bg-gradient-to-r from-indigo-500 to-purple-600 flex-shrink-0">
                            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                                <svg
                                    width="28"
                                    height="28"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="flex-shrink-0"
                                >
                                    <circle cx="12" cy="12" r="3" stroke="white" strokeWidth="2" />
                                    <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                <h2 className="text-lg sm:text-2xl font-bold text-white truncate">Generator AI Monitor</h2>
                            </div>
                            <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                                <button className="p-1.5 sm:p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="sm:w-5 sm:h-5">
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                </button>
                                <button
                                    onClick={() => {
                                        setMessages([]);
                                        setQuestion("");
                                    }}
                                    className="p-1.5 sm:p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
                                    title="Clear chat"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="sm:w-5 sm:h-5">
                                        <path d="M3 6h18M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Chat Messages Area */}
                        <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-3 sm:space-y-4 bg-gradient-to-b from-gray-50 to-white">
                            {messages.length === 0 ? (
                                <div className="text-center text-gray-400 py-8 sm:py-12">
                                    <div className="mb-4">
                                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" className="mx-auto">
                                            <circle cx="12" cy="12" r="3" stroke="#6366f1" strokeWidth="2" />
                                            <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </div>
                                    <p className="text-xs sm:text-base px-4 text-gray-500">Ask about generator status, fuel levels, or performance</p>
                                </div>
                            ) : (
                                messages.map((msg, idx) => (
                                    <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[90%] sm:max-w-[85%] md:max-w-[75%] ${msg.type === 'user' ? 'order-2' : 'order-1'}`}>
                                            {/* Message Header */}
                                            <div className={`flex items-center gap-1.5 sm:gap-2 mb-1.5 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={msg.type === 'user' ? '#6366f1' : '#8b5cf6'} strokeWidth="2" className="sm:w-4 sm:h-4">
                                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                                </svg>
                                                <span className="text-xs font-semibold text-gray-600">
                                                    {msg.type === 'user' ? 'You' : 'AI Monitor'}
                                                </span>
                                            </div>
                                            {/* Message Content */}
                                            <div className={`p-3 sm:p-4 rounded-2xl relative group shadow-sm ${msg.type === 'user'
                                                ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white'
                                                : 'bg-white border border-gray-200 text-gray-800'
                                                }`}>
                                                <p className="text-xs sm:text-base whitespace-pre-wrap leading-relaxed break-words">{msg.text}</p>

                                                {/* Copy Button - Only show for AI messages */}
                                                {msg.type === 'ai' && (
                                                    <button
                                                        onClick={() => handleCopy(msg.text, idx)}
                                                        className="absolute top-2 right-2 p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                                                        title="Copy to clipboard"
                                                    >
                                                        {copiedIndex === idx ? (
                                                            <div className="flex items-center gap-1">
                                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                                                                    <polyline points="20 6 9 17 4 12"></polyline>
                                                                </svg>
                                                                <span className="text-xs text-green-600 font-medium">Copied!</span>
                                                            </div>
                                                        ) : (
                                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
                                                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                                            </svg>
                                                        )}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="max-w-[90%] sm:max-w-[75%]">
                                        <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" className="sm:w-4 sm:h-4">
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>
                                            <span className="text-xs font-semibold text-gray-600">AI Monitor</span>
                                        </div>
                                        <div className="bg-white border border-gray-200 p-3 sm:p-4 rounded-2xl shadow-sm">
                                            <div className="flex gap-1.5">
                                                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
                                                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                                <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-3 sm:p-6 border-t border-gray-200 bg-white flex-shrink-0">
                            <div className="flex items-end gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-indigo-300 rounded-xl bg-gray-50 focus-within:border-indigo-500 transition-colors shadow-sm">
                                <input
                                    type="text"
                                    placeholder="Ask about generator status..."
                                    value={question}
                                    onChange={(e) => setQuestion(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    disabled={loading}
                                    className="flex-1 outline-none text-gray-900 placeholder-gray-400 text-xs sm:text-base bg-transparent min-w-0"
                                />
                                <button
                                    onClick={handleAskQuestion}
                                    disabled={loading || !question.trim()}
                                    className="flex-shrink-0 p-2 sm:p-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="sm:w-5 sm:h-5">
                                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="px-3 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-gray-50 to-indigo-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 rounded-b-none sm:rounded-b-2xl flex-shrink-0">
                            <div className="flex items-center gap-2 sm:gap-2.5 text-xs text-gray-600">
                                <span className="text-[10px] sm:text-xs font-medium">Powered by</span>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="sm:w-5 sm:h-5">
                                    <circle cx="12" cy="12" r="3" stroke="#6366f1" strokeWidth="2" />
                                    <path d="M12 2v4m0 12v4" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                <span className="font-bold text-indigo-600">ODEPEN</span>
                            </div>
                            <div className="flex items-center gap-2 sm:gap-3">
                                <span className="text-[10px] sm:text-xs text-gray-500 font-medium">Real-time Monitoring</span>
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-sm"></div>
                                    <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-sm"></div>
                                    <div className="w-2 h-2 bg-red-400 rounded-full shadow-sm"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}