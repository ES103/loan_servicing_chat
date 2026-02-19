import React, { useRef, useEffect } from 'react';
import { Message } from '../types';
import { Phone, Mic, User, Bot, Send } from 'lucide-react';
import { QUICK_REPLIES } from '../constants';

interface ChatInterfaceProps {
  messages: Message[];
  isThinking: boolean;
  onSendMessage: (msg: string) => void;
  onReset: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isThinking, onSendMessage, onReset }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [inputText, setInputText] = React.useState("");

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isThinking) return;
    onSendMessage(inputText);
    setInputText("");
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden relative">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-800">Live Call Simulation</h2>
            <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-xs text-slate-500">Connected: +1 (555) 012-3456</span>
            </div>
          </div>
        </div>
        <button 
            onClick={onReset}
            className="text-xs font-medium text-slate-500 hover:text-indigo-600 px-3 py-1.5 border border-slate-200 rounded-md hover:bg-slate-100 transition-colors"
        >
            Reset Call
        </button>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-slate-50/50">
        {messages.length === 0 && (
            <div className="text-center mt-20 opacity-40">
                <Bot className="w-16 h-16 mx-auto mb-4 text-slate-400" />
                <p>Call initiated. Agent is connecting...</p>
            </div>
        )}
        
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-1 shadow-sm ${
                msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-600 border border-slate-200'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              
              <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
              }`}>
                {msg.content}
                <div className={`text-[10px] mt-2 opacity-60 ${msg.role === 'user' ? 'text-indigo-100' : 'text-slate-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </div>
              </div>
            </div>
          </div>
        ))}

        {isThinking && (
          <div className="flex justify-start">
            <div className="flex max-w-[80%] flex-row gap-3">
              <div className="w-8 h-8 rounded-full bg-white text-indigo-600 border border-slate-200 flex items-center justify-center mt-1">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl rounded-tl-none bg-white border border-slate-200 shadow-sm flex items-center gap-2">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-200">
        
        {/* Quick Replies */}
        <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-hide">
            {QUICK_REPLIES.map((reply, i) => (
                <button 
                    key={i}
                    onClick={() => onSendMessage(reply)}
                    disabled={isThinking}
                    className="whitespace-nowrap px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs rounded-full border border-slate-200 transition-colors disabled:opacity-50"
                >
                    {reply}
                </button>
            ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <Mic className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isThinking}
            placeholder="Type a response (or use quick replies)..."
            className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isThinking}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
