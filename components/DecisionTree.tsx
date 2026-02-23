import React from 'react';
import { BuildPhase, ArtifactType } from '../types';
import { GitBranch, Code, FileText, Terminal, Activity } from 'lucide-react';

interface DecisionTreeProps {
  phase: BuildPhase;
  selectedType?: ArtifactType;
}

export const DecisionTree: React.FC<DecisionTreeProps> = ({ phase, selectedType }) => {
  const isSelected = (type: ArtifactType) => selectedType === type;
  const isProcessing = phase === BuildPhase.COMPREHENSION || phase === BuildPhase.SELECTION;

  const TypeNode = ({ type, icon: Icon, label }: { type: ArtifactType, icon: any, label: string }) => (
    <div className={`flex items-center space-x-2 p-2 rounded border transition-all duration-300
      ${isSelected(type) 
        ? 'bg-emerald-950/50 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]' 
        : 'bg-slate-900 border-slate-800 text-slate-600 opacity-50'}`}
    >
      <Icon className="w-4 h-4" />
      <span className="text-xs font-mono font-bold">{label}</span>
    </div>
  );

  return (
    <div className="p-4 bg-slate-950 border-b border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs uppercase tracking-widest text-slate-500 font-bold flex items-center gap-2">
            <GitBranch className="w-4 h-4" />
            Decision Logic
        </h2>
        {isProcessing && (
           <span className="flex items-center gap-2 text-xs text-blue-400 animate-pulse font-mono">
             <Activity className="w-3 h-3" />
             ANALYZING CRYSTALLIZATION
           </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <TypeNode type={ArtifactType.CODE} icon={Code} label="ALGORITHMIC (CODE)" />
        <TypeNode type={ArtifactType.DOCUMENT} icon={FileText} label="PROCESS (DOC)" />
        <TypeNode type={ArtifactType.CLI} icon={Terminal} label="INTERACTIVE (CLI)" />
        <TypeNode type={ArtifactType.REACT} icon={Activity} label="VISUAL (REACT)" />
      </div>
    </div>
  );
};
