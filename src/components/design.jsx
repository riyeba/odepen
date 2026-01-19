import { useState } from 'react';

export default function AskAIButton() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
            {/* Ask AI Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-3 px-6 py-3 bg-white border-2 border-blue-500 rounded-full shadow-sm hover:shadow-md transition-shadow"
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M5 12L9 8L5 4M11 12L15 8L11 4"
                        stroke="#3B82F6"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                <span className="text-gray-900 font-medium text-lg">Ask AI</span>
            </button>

            {/* Modal Overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start sm:items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mt-4 sm:mt-0 animate-in fade-in duration-200">
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-200">
                            <div className="flex items-center gap-3">
                                <svg
                                    width="28"
                                    height="28"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="flex-shrink-0"
                                >
                                    <path
                                        d="M5 12L9 8L5 4M11 12L15 8L11 4"
                                        stroke="#3B82F6"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">Ask LlamaIndex</h2>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 6h18M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Input Area */}
                        <div className="p-4 sm:p-6">
                            <div className="flex items-center gap-3 px-4 py-3 border-2 border-blue-500 rounded-lg bg-white">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 text-gray-400">
                                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Ask LlamaIndex a question..."
                                    className="flex-1 outline-none text-gray-600 placeholder-gray-400 text-sm sm:text-base"
                                />
                                <button className="p-2 bg-blue-400 rounded-full hover:bg-blue-500 transition-colors flex-shrink-0">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="px-4 sm:px-6 py-3 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 rounded-b-lg">
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                                <span>Powered by</span>
                                <svg width="60" height="16" viewBox="0 0 100 24" fill="none">
                                    <path d="M5 12L9 8L5 4M11 12L15 8L11 4" stroke="currentColor" strokeWidth="2" />
                                    <text x="20" y="16" fill="currentColor" fontSize="12" fontWeight="600">RunLLM</text>
                                </svg>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xs sm:text-sm text-gray-500">reCAPTCHA</span>
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}