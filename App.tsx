import React, { useState, useRef, useEffect } from 'react';
import { generatePrototype } from './services/geminiService';
import { BuilderArtifact, BuildPhase, Message, ArtifactType } from './types';
import { INITIAL_GREETING } from './constants';
import { ArtifactViewer } from './components/ArtifactViewer';
import { DecisionTree } from './components/DecisionTree';
import { TypingIndicator } from './components/TypingIndicator';
import { Send, Zap, Cpu, Terminal as TerminalIcon } from 'lucide-react';

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'assistant',
      content: INITIAL_GREETING,
      timestamp: Date.now()
    }
  ]);
  const [currentArtifact, setCurrentArtifact] = useState<BuilderArtifact | null>(null);
  const [phase, setPhase] = useState<BuildPhase>(BuildPhase.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || phase !== BuildPhase.IDLE) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setPhase(BuildPhase.COMPREHENSION);

    try {
      // Simulate rapid comprehension delay for UX
      setTimeout(() => setPhase(BuildPhase.SELECTION), 800);
      
      const artifact = await generatePrototype(userMsg.content);
      
      setPhase(BuildPhase.BUILDING);
      
      // Simulate build time slightly
      setTimeout(() => {
        const builderMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: artifact.phase_1_analysis,
          artifact: artifact,
          timestamp: Date.now()
        };
        
        setMessages(prev => [...prev, builderMsg]);
        setCurrentArtifact(artifact);
        setPhase(BuildPhase.COMPLETE);
        
        // Reset to IDLE after a moment so user can build again
        setTimeout(() => setPhase(BuildPhase.IDLE), 1000);
      }, 600);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'system',
        content: "Build Protocol Failure. Connection to core logic interrupted. Please retry.",
        timestamp: Date.now()
      }]);
      setPhase(BuildPhase.ERROR);
      setTimeout(() => setPhase(BuildPhase.IDLE), 2000);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      
      {/* Sidebar / Chat Interface */}
      <div className="w-full md:w-1/3 flex flex-col border-r border-slate-800 bg-slate-950/50 backdrop-blur-sm z-10">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <Zap className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-white">The Builder</h1>
              <p className="text-xs text-slate-500 font-mono">v0.1.0 // PROTOTYPE_ENGINE</p>
            </div>
          </div>
        </div>

        {/* Message History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
               <div className={`max-w-[90%] rounded-lg p-3 text-sm border 
                 ${msg.role === 'user' 
                   ? 'bg-slate-800 border-slate-700 text-slate-200' 
                   : 'bg-slate-900/50 border-slate-800 text-emerald-100/80 shadow-sm'
                 }`}
               >
                 {msg.role === 'assistant' && (
                   <div className="flex items-center space-x-2 mb-1 text-xs text-emerald-500 font-bold uppercase tracking-wider">
                     <TerminalIcon className="w-3 h-3" />
                     <span>Builder Core</span>
                   </div>
                 )}
                 {msg.role === 'system' && (
                   <div className="text-red-400 font-bold mb-1 text-xs">SYSTEM ALERT</div>
                 )}
                 <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
               </div>
               
               {msg.artifact && (
                 <div 
                   onClick={() => setCurrentArtifact(msg.artifact!)}
                   className="mt-2 cursor-pointer group flex items-center space-x-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded hover:border-emerald-500/50 transition-colors"
                 >
                   <Cpu className="w-3 h-3 text-slate-500 group-hover:text-emerald-500 transition-colors" />
                   <span className="text-xs font-mono text-slate-400 group-hover:text-emerald-400">
                     Generated: {msg.artifact.filename}
                   </span>
                 </div>
               )}
            </div>
          ))}
          {phase !== BuildPhase.IDLE && phase !== BuildPhase.COMPLETE && phase !== BuildPhase.ERROR && (
            <div className="flex items-start">
              <TypingIndicator />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Input crystallization..."
              className="w-full bg-slate-900 text-slate-100 placeholder-slate-600 text-sm rounded-md pl-4 pr-12 py-3 border border-slate-700 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all shadow-inner font-mono"
              disabled={phase !== BuildPhase.IDLE}
            />
            <button
              type="submit"
              disabled={!input.trim() || phase !== BuildPhase.IDLE}
              className="absolute right-2 top-2 p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <div className="mt-2 flex justify-between items-center text-[10px] text-slate-600 uppercase font-mono tracking-widest">
            <span>Status: {phase}</span>
            <span>Mode: RAPID_PROTO</span>
          </div>
        </div>
      </div>

      {/* Main Content / Artifact Viewer */}
      <div className="hidden md:flex flex-1 flex-col bg-slate-950 relative">
        <DecisionTree 
          phase={phase} 
          selectedType={currentArtifact?.artifact_type} 
        />
        
        <div className="flex-1 p-6 overflow-hidden flex flex-col items-center justify-center">
          {currentArtifact ? (
            <div className="w-full h-full max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-500">
               <ArtifactViewer artifact={currentArtifact} />
            </div>
          ) : (
            <div className="text-center space-y-4 opacity-30">
              <div className="w-24 h-24 bg-slate-800 rounded-full mx-auto flex items-center justify-center border border-slate-700">
                <Cpu className="w-10 h-10 text-slate-400" />
              </div>
              <h2 className="text-xl font-bold text-slate-400">No Artifact Generated</h2>
              <p className="max-w-md text-slate-500 text-sm">
                Provide a crystallization or concept to initiate the build protocol.
                The system will automatically determine the optimal artifact format.
              </p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default App;
