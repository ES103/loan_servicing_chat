import React, { useState, useEffect } from 'react';
import ChatInterface from './components/ChatInterface';
import CompliancePanel from './components/CompliancePanel';
import Dashboard from './components/Dashboard';
import { Message, AnalysisMetadata, ViewMode } from './types';
import { geminiService } from './services/geminiService';
import { LayoutDashboard, MessageSquareText, FileText, Settings, Bot } from 'lucide-react';

const INITIAL_METADATA: AnalysisMetadata = {
  tone: 'neutral',
  stage: 'identification',
  risk_score: 50,
  ptp_confidence: 50,
  compliance: {
    mini_miranda: false,
    rtp_status: 'unverified',
    no_threats: true,
    disclosures_given: false,
    recording_disclosure: false,
  }
};

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('agent');
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentMetadata, setCurrentMetadata] = useState<AnalysisMetadata>(INITIAL_METADATA);
  const [isThinking, setIsThinking] = useState(false);

  // Initialize the chat on mount
  useEffect(() => {
    startNewChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startNewChat = async () => {
    geminiService.reset();
    setMessages([]);
    setCurrentMetadata(INITIAL_METADATA);
    setIsThinking(true);
    
    // Initial AI greeting
    try {
      const response = await geminiService.sendMessage("Begin the call. Ring ring.");
      const aiMsg: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: response.response_text,
        timestamp: new Date(),
        metadata: response.metadata
      };
      setMessages([aiMsg]);
      setCurrentMetadata(response.metadata);
    } catch (error) {
      console.error("Failed to start chat", error);
    } finally {
      setIsThinking(false);
    }
  };

  const handleSendMessage = async (text: string) => {
    // Add user message immediately
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsThinking(true);

    try {
      // Get AI response
      const response = await geminiService.sendMessage(text);
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.response_text,
        timestamp: new Date(),
        metadata: response.metadata
      };

      setMessages(prev => [...prev, aiMsg]);
      setCurrentMetadata(response.metadata);
    } catch (error) {
      console.error("Error sending message", error);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">ClearRoad AI</span>
          </div>
          <p className="text-xs text-slate-400">Enterprise Collections Agent</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setViewMode('agent')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'agent' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <MessageSquareText className="w-5 h-5" />
            Active Agent
          </button>
          
          <button 
            onClick={() => setViewMode('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Manager Dashboard
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
            <div className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white cursor-pointer transition-colors rounded-lg hover:bg-slate-800">
                <Settings className="w-5 h-5" />
                <span className="text-sm font-medium">System Settings</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white cursor-pointer transition-colors rounded-lg hover:bg-slate-800">
                <FileText className="w-5 h-5" />
                <span className="text-sm font-medium">Logs & Audits</span>
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {viewMode === 'agent' ? (
          <div className="flex-1 p-6 h-full flex gap-6 overflow-hidden">
            {/* Left: Chat Interface */}
            <div className="flex-[2] h-full min-w-0">
              <ChatInterface 
                messages={messages} 
                isThinking={isThinking}
                onSendMessage={handleSendMessage}
                onReset={startNewChat}
              />
            </div>
            
            {/* Right: Compliance Panel */}
            <div className="flex-1 h-full min-w-[320px] max-w-[400px]">
              <CompliancePanel 
                metadata={currentMetadata} 
                isLoading={isThinking} 
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 h-full overflow-hidden">
            <Dashboard />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;