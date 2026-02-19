export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: AnalysisMetadata;
}

export interface AnalysisMetadata {
  tone: 'empathetic' | 'neutral' | 'firm' | 'urgent';
  compliance: {
    mini_miranda: boolean;
    rtp_status: 'unverified' | 'verified' | 'revoked';
    no_threats: boolean;
    disclosures_given: boolean;
    recording_disclosure: boolean;
  };
  stage: 'identification' | 'verification' | 'reason_gathering' | 'negotiation' | 'hardship' | 'closing';
  risk_score: number; // 0-100 (Higher is riskier)
  ptp_confidence: number; // 0-100 (Higher is better - likelihood of payment)
}

export interface DashboardMetric {
  label: string;
  value: string;
  change?: string;
  trend: 'up' | 'down' | 'neutral';
}

export type ViewMode = 'agent' | 'dashboard';