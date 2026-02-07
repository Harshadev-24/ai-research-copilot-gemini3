import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Send, Bot, User } from 'lucide-react';
import api from '../api/client';

export default function ChatPanel({ projectId, history = [] }) {
    const [messages, setMessages] = useState(history);
    const [input, setInput] = useState('');
    const [sending, setSending] = useState(false);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setSending(true);

        try {
            const res = await api.post('/chat', {
                project_id: projectId,
                message: input
            });
            const botMsg = { role: 'model', content: res.data.response };
            setMessages(prev => [...prev, botMsg]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'model', content: 'Error: Could not reach Gemini.' }]);
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="flex flex-col h-[600px]">
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
                {messages.length === 0 && (
                    <div className="text-center text-gray-400 mt-20">
                        Ask Gemini to refine your plan or explain specific lines of code.
                    </div>
                )}
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`
              w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
              ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-green-600 text-white'}
            `}>
                            {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                        </div>
                        <div className={`
              max-w-[80%] rounded-lg p-3 text-sm
              ${msg.role === 'user'
                                ? 'bg-primary text-white'
                                : 'bg-gray-100 text-gray-800'}
            `}>
                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                        </div>
                    </div>
                ))}
                {sending && <div className="text-xs text-gray-400 animate-pulse">Gemini is thinking...</div>}
            </div>

            <form onSubmit={handleSend} className="relative">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a question about your experiment..."
                    className="w-full pr-12 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm"
                    disabled={sending}
                />
                <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    className="absolute right-2 top-2 p-1.5 bg-primary text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 transition"
                >
                    <Send size={18} />
                </button>
            </form>
        </div>
    );
}