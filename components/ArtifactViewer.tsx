import React from 'react';
import { BuilderArtifact, ArtifactType } from '../types';
import { Terminal, FileCode, FileText, Download, Copy, AlertTriangle, CheckCircle } from 'lucide-react';

interface ArtifactViewerProps {
  artifact: BuilderArtifact;
}

export const ArtifactViewer: React.FC<ArtifactViewerProps> = ({ artifact }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(artifact.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getIcon = () => {
    switch (artifact.artifact_type) {
      case ArtifactType.CODE:
      case ArtifactType.CLI:
      case ArtifactType.REACT:
        return <FileCode className="w-5 h-5 text-emerald-400" />;
      case ArtifactType.DOCUMENT:
      case ArtifactType.ANALYSIS:
        return <FileText className="w-5 h-5 text-blue-400" />;
      default:
        return <Terminal className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-lg overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          {getIcon()}
          <div>
            <h3 className="text-sm font-bold text-slate-200 font-mono">{artifact.filename}</h3>
            <p className="text-xs text-slate-500 uppercase tracking-wider">{artifact.artifact_type}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={handleCopy}
            className="p-2 hover:bg-slate-800 rounded transition-colors text-slate-400 hover:text-white"
            title="Copy Content"
          >
            {copied ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto bg-slate-900 p-4">
        <pre className="font-mono text-sm text-slate-300 whitespace-pre-wrap">
          {artifact.content}
        </pre>
      </div>

      {/* Footer Info */}
      <div className="bg-slate-950 border-t border-slate-800 p-4 space-y-3">
        {/* Usage */}
        <div className="bg-slate-900 rounded p-3 border border-slate-800">
           <div className="flex items-center space-x-2 mb-2 text-xs font-semibold text-emerald-500 uppercase tracking-widest">
              <Terminal className="w-3 h-3" />
              <span>Usage Protocol</span>
           </div>
           <code className="block font-mono text-sm text-slate-300 break-all">
             {artifact.usage_instructions}
           </code>
        </div>

        {/* Limitations */}
        {artifact.limitations && artifact.limitations.length > 0 && (
          <div className="bg-amber-950/20 rounded p-3 border border-amber-900/30">
            <div className="flex items-center space-x-2 mb-2 text-xs font-semibold text-amber-500 uppercase tracking-widest">
              <AlertTriangle className="w-3 h-3" />
              <span>Known Limitations</span>
            </div>
            <ul className="list-disc list-inside space-y-1">
              {artifact.limitations.map((limit, idx) => (
                <li key={idx} className="text-xs text-amber-200/70 font-mono">{limit}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
