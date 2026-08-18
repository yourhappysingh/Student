import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bot, Send, X, Sparkles, ExternalLink, RefreshCw, 
  HelpCircle, UserCheck, ShieldAlert 
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: { name: string; url: string }[];
}

export const AIStudentBuddyModal: React.FC = () => {
  const { 
    isAIAssistantOpen, setIsAIAssistantOpen, aiInitialPrompt, 
    studentProfile, currentUser 
  } = useApp();

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: `Namaste ${studentProfile.fullName.split(' ')[0]}! 👋 I am **UK Student Buddy**, your 24/7 AI guide from India to the UK.\n\nWhether you need help with **CAS documents**, the **28-day financial rule**, finding **Indian student housing in Manchester/London**, or **20-hour part-time visa rules**, I am here for you!\n\n*How can I assist your UK journey today?*`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sources: [
        { name: 'GOV.UK Student Visa Guidance', url: 'https://www.gov.uk/student-visa' },
        { name: 'UKCISA Student Advice', url: 'https://www.ukcisa.org.uk' }
      ]
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  useEffect(() => {
    if (aiInitialPrompt && isAIAssistantOpen) {
      handleSend(aiInitialPrompt);
    }
  }, [aiInitialPrompt, isAIAssistantOpen]);

  const quickPrompts = [
    'How does the 28-day funds rule work for visa?',
    'What documents are needed for CAS letter?',
    'What is the living cost in Manchester vs London?',
    'Can I work 20 hours per week in term time?',
    'Mera offer conditional hai, what are the next steps?'
  ];

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-6).map(m => ({ role: m.role, content: m.content })),
          studentContext: {
            name: studentProfile.fullName,
            indianCity: studentProfile.indianCity,
            targetUniversity: studentProfile.targetUniversity,
            targetCourse: studentProfile.targetCourse,
            currentStage: studentProfile.currentStage,
            fundingSource: studentProfile.fundingSource,
            budgetRange: studentProfile.budgetRange,
            englishScore: `${studentProfile.englishTest} ${studentProfile.overallScore || ''}`
          }
        })
      });

      const data = await res.json();

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Here is what you need to know about your UK journey.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: data.officialSources || [
          { name: 'GOV.UK Student Visa Guidance', url: 'https://www.gov.uk/student-visa' }
        ]
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `I'm currently operating in offline mode. For official guidance on "${text}", please consult **GOV.UK** or ask your designated advisor Dr. Neha Verma.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: [{ name: 'GOV.UK Official Portal', url: 'https://www.gov.uk/student-visa' }]
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  if (!isAIAssistantOpen) return null;

  return (
    <div 
      id="ai-student-buddy-backdrop"
      className="fixed inset-0 bg-[#2D2926]/40 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6"
      onClick={() => setIsAIAssistantOpen(false)}
    >
      <div 
        id="ai-student-buddy-window"
        className="bg-[#F9F8F4] rounded-3xl shadow-2xl w-full max-w-2xl h-[85vh] max-h-[700px] border border-[#E5E2D9] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-[#F1EFE7] border-b border-[#E5E2D9] text-[#2D2926] flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#4A6741] flex items-center justify-center text-white shadow-2xs">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-[#2D2926] text-base">UK Student Buddy</h3>
                <span className="px-2 py-0.5 rounded-full bg-[#E9F0E6] border border-[#CDE0C8] text-[#4A6741] text-[10px] font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Powered by Gemini
                </span>
              </div>
              <p className="text-xs text-[#706C61]">Your AI Concierge from India se UK tak</p>
            </div>
          </div>

          <button
            onClick={() => setIsAIAssistantOpen(false)}
            className="p-2 hover:bg-[#E5E2D9] rounded-full text-[#706C61] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Disclaimer Bar */}
        <div className="bg-[#FAF9F6] border-b border-[#E5E2D9] px-4 py-2 text-[11px] text-[#706C61] flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#D97706] shrink-0" />
          <span>Educational guidance only. Always verify critical immigration details on GOV.UK.</span>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F9F8F4]">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-[#E9F0E6] border border-[#CDE0C8] flex items-center justify-center text-[#4A6741] shrink-0 mt-1 shadow-2xs">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] rounded-2xl p-4 shadow-2xs ${
                m.role === 'user'
                  ? 'bg-[#4A6741] text-white rounded-tr-xs'
                  : 'bg-white border border-[#E5E2D9] text-[#2D2926] rounded-tl-xs'
              }`}>
                <div className="text-sm whitespace-pre-wrap leading-relaxed space-y-2">
                  {m.content.split('\n\n').map((paragraph, i) => (
                    <p key={i}>
                      {paragraph.split('**').map((part, index) => 
                        index % 2 === 1 ? <strong key={index} className="font-semibold">{part}</strong> : part
                      )}
                    </p>
                  ))}
                </div>

                {m.sources && m.sources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-[#E5E2D9] flex flex-wrap gap-2 text-xs">
                    <span className="text-[11px] text-[#8C867A] font-medium">Verified Sources:</span>
                    {m.sources.map((s, idx) => (
                      <a
                        key={idx}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#4A6741] hover:text-[#3D5535] underline font-medium text-[11px]"
                      >
                        {s.name} <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    ))}
                  </div>
                )}

                <div className={`text-[10px] mt-1.5 text-right ${m.role === 'user' ? 'text-[#E9F0E6]' : 'text-[#8C867A]'}`}>
                  {m.timestamp}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-[#706C61] text-xs">
              <div className="w-8 h-8 rounded-full bg-[#E9F0E6] border border-[#CDE0C8] flex items-center justify-center text-[#4A6741]">
                <Bot className="w-4 h-4 animate-bounce" />
              </div>
              <div className="bg-white border border-[#E5E2D9] p-3 rounded-2xl rounded-tl-xs flex items-center gap-2 text-[#2D2926]">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#4A6741]" />
                <span>UK Student Buddy is thinking...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompt chips */}
        <div className="px-4 py-2.5 bg-[#F1EFE7] border-t border-[#E5E2D9] flex gap-1.5 overflow-x-auto text-xs no-scrollbar">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              className="px-3 py-1 rounded-full bg-white hover:bg-[#E9F0E6] hover:text-[#4A6741] text-[#706C61] whitespace-nowrap transition-colors border border-[#E5E2D9] shrink-0 font-medium text-[11px]"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#F1EFE7] border-t border-[#E5E2D9] flex items-center gap-2">
          <input
            id="ai-chat-input"
            type="text"
            placeholder="Ask about visas, CAS letter, funds in INR, jobs, NHS..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={loading}
            className="flex-1 px-4 py-2.5 bg-white border border-[#E5E2D9] rounded-full text-sm text-[#2D2926] placeholder:text-[#8C867A] focus:outline-hidden focus:ring-2 focus:ring-[#4A6741]"
          />
          <button
            id="ai-chat-send-btn"
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="px-4 py-2.5 rounded-full bg-[#4A6741] hover:bg-[#3D5535] disabled:opacity-50 text-white font-medium text-sm flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
