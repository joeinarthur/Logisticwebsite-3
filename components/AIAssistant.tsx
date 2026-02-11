
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Namaste! I am Corex-Bot. How can I assist you with Corex Transport Group\'s 2026 operations?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are Corex-Bot, the official industrial assistant for Corex Transport Group. We are a heavy-duty logistics company based in Rajasthan, India, launching in 2026. Your tone is professional, high-tech, and efficient. You represent Rajasthan's industrial future. Keep answers short and bold. User says: ${userMsg}`,
      });
      
      const botText = response.text || "Connection lost. Please re-initiate uplink.";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Error connecting to Corex Neural Link. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {isOpen ? (
        <div className="w-[380px] h-[550px] bg-[#1a1a1a] border border-white/10 rounded-[2rem] flex flex-col overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
          <div className="bg-lime-300 p-6 flex items-center justify-between text-black">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                <Sparkles className="text-lime-300 w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-lg uppercase tracking-tight">COREX-BOT</h3>
                <p className="text-xs font-bold opacity-60 uppercase">Operations AI</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 p-2 rounded-full">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl flex gap-3 ${
                  m.role === 'user' 
                    ? 'bg-white/10 text-white rounded-tr-none' 
                    : 'bg-white/5 text-white/80 rounded-tl-none'
                }`}>
                  <div className="shrink-0 pt-1">
                    {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-lime-300" />}
                  </div>
                  <p className="text-sm leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 rounded-2xl animate-pulse flex gap-2">
                  <div className="w-2 h-2 bg-lime-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-lime-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-lime-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-white/5 bg-[#151515]">
            <div className="flex gap-2 relative">
              <input 
                type="text" 
                placeholder="Ask about 2026 scheduling..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 pr-12 text-sm focus:outline-none focus:border-lime-300 transition-all"
              />
              <button 
                onClick={handleSend}
                className="absolute right-2 top-2 bottom-2 bg-lime-300 text-black p-2 rounded-lg hover:bg-lime-400 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-lime-300 text-black p-5 rounded-full shadow-2xl hover:scale-110 transition-transform neon-glow group"
        >
          <MessageSquare className="w-8 h-8 group-hover:rotate-12 transition-transform" />
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
