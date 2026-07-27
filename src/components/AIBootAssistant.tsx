import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  Bot,
  User,
  Loader2,
  Terminal,
  HelpCircle,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';

export const AIBootAssistant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: "Hello! I am your AI Boot & iVentoy Kernel Specialist powered by Gemini 2.5 Flash. Ask me anything about VHD/VHDX native booting, Ventoy hook mechanics, PXE TFTP packet tuning, or unattended OS installation scripts!",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sampleQuestions = [
    'How does VentoyVHD vdiskchain hook into Windows bootmgr to boot dynamic VHDs?',
    'Why does my PXE client fail during TFTP download on 10GbE networks, and how do I fix TFTP block size?',
    'How can I configure Ubuntu autoinstall user-data to format secondary NVMe drives?',
    'What is the difference between iVentoy Internal DHCP and Dual-Homed ProxyDHCP mode?',
  ];

  const handleSend = async (questionText?: string) => {
    const query = questionText || prompt;
    if (!query.trim() || loading) return;

    const userMsg = { role: 'user' as const, text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!questionText) setPrompt('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai-diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          systemContext:
            'iVentoy and Ventoy reverse-engineered architecture, VHD/VHDX booting, PXE server configuration, unattended setup',
        }),
      });

      const data = await res.json();
      if (data.answer) {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.answer }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: `Error: ${data.error || 'Failed to get AI diagnosis response.'}`,
          },
        ]);
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Server connection failure: ${err.message}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Server-Side Gemini AI Diagnostics Engine</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            iVentoy AI Boot Advisor
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Get instant solutions for low-level kernel panic issues, VHD sector alignment errors, and PXE bootloader parameter tuning.
          </p>
        </div>
      </div>

      {/* Suggested Questions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {sampleQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl text-left text-xs text-slate-300 transition-all flex items-start space-x-2 group"
          >
            <Lightbulb className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
            <span>{q}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4 min-h-[420px] max-h-[550px] overflow-y-auto flex flex-col">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start space-x-3 text-xs leading-relaxed ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 border border-cyan-500/30">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`p-4 rounded-2xl max-w-2xl whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-xs text-cyan-400">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Gemini AI analyzing kernel logs & PXE parameters...</span>
          </div>
        )}
      </div>

      {/* Input Field */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center space-x-3 bg-slate-900 border border-slate-800 rounded-2xl p-2 shadow-xl"
      >
        <input
          type="text"
          placeholder="Ask AI about VHD/VHDX booting, Ventoy hooks, or PXE configuration..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={loading}
          className="flex-1 bg-transparent border-none px-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
        />

        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold disabled:opacity-50 transition-all flex items-center space-x-2"
        >
          <span>Ask Advisor</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
