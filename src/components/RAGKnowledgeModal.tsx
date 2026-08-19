import React, { useState, useEffect } from 'react';
import { 
  X, 
  BookOpen, 
  Search, 
  Sparkles, 
  Bot, 
  Send, 
  FileText, 
  ShieldCheck, 
  ExternalLink,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import { KnowledgeArticle } from '../types';

interface RAGKnowledgeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RAGKnowledgeModal: React.FC<RAGKnowledgeModalProps> = ({ isOpen, onClose }) => {
  const [articles, setArticles] = useState<KnowledgeArticle[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeArticle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // AI RAG Chat state
  const [ragQuery, setRagQuery] = useState('');
  const [ragAnswer, setRagAnswer] = useState<{
    answer: string;
    citations: { title: string; ref: string; category: string }[];
  } | null>(null);
  const [isRAGLoading, setIsRAGLoading] = useState(false);

  useEffect(() => {
    fetch('/api/v1/knowledge-base')
      .then(res => res.json())
      .then(data => {
        setArticles(data);
        if (data.length > 0) setSelectedArticle(data[0]);
      })
      .catch(console.error);
  }, []);

  if (!isOpen) return null;

  const handleAskRAG = async (customQuery?: string) => {
    const queryToSend = customQuery || ragQuery;
    if (!queryToSend.trim() || isRAGLoading) return;

    setIsRAGLoading(true);
    setRagAnswer(null);

    try {
      const res = await fetch('/api/v1/ai/rag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryToSend })
      });
      const data = await res.json();
      setRagAnswer(data);
    } catch (e) {
      setRagAnswer({
        answer: 'Failed to retrieve policy documents from vector index. Please try again.',
        citations: []
      });
    } finally {
      setIsRAGLoading(false);
    }
  };

  const filteredArticles = articles.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-5xl w-full h-[85vh] flex flex-col shadow-2xl text-slate-100 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  Fraud Policy, SOP & RAG Compliance Assistant
                </h3>
                <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-800">
                  Vector KB
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Ground investigator decisions with RBI Directives, PCI-DSS v4.0, and Internal Playbooks
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          
          {/* Left Column: AI RAG Query & Prompt Engine */}
          <div className="md:col-span-5 p-4 border-r border-slate-800 bg-slate-950/50 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Ask RAG Knowledge Assistant</span>
              </div>

              {/* Preset Sample Prompts */}
              <div className="space-y-1.5">
                <span className="text-[11px] text-slate-400 font-semibold">Common Policy Inquiries:</span>
                <div className="space-y-1.5">
                  {[
                    'What should I check when high-value tx from a new device is detected?',
                    'What are the RBI mandatory cooling-off period rules?',
                    'How to handle Account Takeover (ATO) red flags & session hijacking?',
                    'Money Mule in-and-out velocity thresholds'
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setRagQuery(preset);
                        handleAskRAG(preset);
                      }}
                      disabled={isRAGLoading}
                      className="w-full text-left p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 text-xs transition border border-slate-800/80 truncate block"
                    >
                      💡 {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* RAG Answer Display */}
              {ragAnswer && (
                <div className="p-3.5 rounded-xl bg-slate-900 border border-indigo-900/50 text-xs space-y-2.5 animate-in fade-in">
                  <div className="flex items-center space-x-1.5 text-cyan-400 font-bold text-[11px]">
                    <Bot className="w-3.5 h-3.5" />
                    <span>Synthesized Policy Guidance</span>
                  </div>
                  <div className="text-slate-200 text-[11px] leading-relaxed whitespace-pre-wrap">
                    {ragAnswer.answer}
                  </div>

                  {ragAnswer.citations.length > 0 && (
                    <div className="pt-2 border-t border-slate-800 space-y-1">
                      <span className="text-[10px] text-slate-500 uppercase font-bold block">
                        Referenced Compliance Directives:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {ragAnswer.citations.map((c, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 text-[10px] font-mono font-semibold border border-indigo-800/60"
                          >
                            {c.ref} ({c.title})
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {isRAGLoading && (
                <div className="flex items-center space-x-2 text-xs text-cyan-400 p-4 bg-slate-900 rounded-xl border border-slate-800 animate-pulse">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Searching vector index & synthesizing policy response with Gemini 3.7 Flash...</span>
                </div>
              )}
            </div>

            {/* Input form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskRAG();
              }}
              className="mt-4 pt-3 border-t border-slate-800 flex items-center space-x-2"
            >
              <input
                type="text"
                placeholder="Ask any policy or fraud investigation guideline..."
                value={ragQuery}
                onChange={(e) => setRagQuery(e.target.value)}
                disabled={isRAGLoading}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                disabled={isRAGLoading || !ragQuery.trim()}
                className="p-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-xl transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Column: Full Standard Operating Procedures Repository */}
          <div className="md:col-span-7 p-4 sm:p-5 flex flex-col justify-between overflow-y-auto bg-slate-900">
            <div className="space-y-4">
              
              {/* Article Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search articles by title, tag, or compliance standard..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Horizontal Document Switcher Chips */}
              <div className="flex gap-2 overflow-x-auto pb-1">
                {filteredArticles.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => setSelectedArticle(doc)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition border ${
                      selectedArticle?.id === doc.id
                        ? 'bg-cyan-950 border-cyan-500 text-cyan-300 shadow'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {doc.title}
                  </button>
                ))}
              </div>

              {/* Article Content Viewer */}
              {selectedArticle ? (
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <div>
                      <h4 className="text-sm font-bold text-white">{selectedArticle.title}</h4>
                      <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-0.5">
                        <span className="font-mono text-cyan-400 font-semibold">{selectedArticle.complianceRef}</span>
                        <span>• Category: {selectedArticle.category}</span>
                        <span>• Updated: {selectedArticle.lastUpdated}</span>
                      </div>
                    </div>
                  </div>

                  <div className="prose prose-invert prose-xs text-slate-200 max-h-80 overflow-y-auto leading-relaxed text-xs whitespace-pre-wrap font-sans">
                    {selectedArticle.content}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
                    {selectedArticle.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-slate-900 text-slate-400 text-[10px] font-mono border border-slate-800"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-slate-500 text-xs italic">Select an article above to inspect documentation.</p>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
