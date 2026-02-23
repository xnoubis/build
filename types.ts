export enum ArtifactType {
  CODE = 'CODE',
  DOCUMENT = 'DOCUMENT',
  CLI = 'CLI',
  REACT = 'REACT',
  ANALYSIS = 'ANALYSIS'
}

export interface BuilderArtifact {
  phase_1_analysis: string;
  artifact_type: ArtifactType;
  filename: string;
  content: string;
  usage_instructions: string;
  limitations: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  artifact?: BuilderArtifact;
  timestamp: number;
}

export enum BuildPhase {
  IDLE = 'IDLE',
  COMPREHENSION = 'COMPREHENSION',
  SELECTION = 'SELECTION',
  BUILDING = 'BUILDING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}