import React from 'react';
import { AnalysisMetadata } from '../types';
import { CheckCircle, AlertCircle, ShieldCheck, Activity, BrainCircuit, TrendingUp, XCircle, Circle } from 'lucide-react';

interface CompliancePanelProps {
  metadata?: AnalysisMetadata;
  isLoading: boolean;
}

const CompliancePanel: React.FC<CompliancePanelProps> = ({ metadata, isLoading }) => {
  if (!metadata) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 h-full flex flex-col items-center justify-center text-slate-400">
        <ShieldCheck className="w-12 h-12 mb-4 opacity-50" />
        <p>Waiting for active call session...</p>
      </div>
    );
  }

  const ComplianceItem = ({ label, active, type = "success" }: { label: string; active: boolean; type?: "success" | "warning" }) => (
    <div className={`flex items-center justify-between p-3 rounded-md mb-2 transition-all ${active ? 'bg-slate-50 border border-slate-200' : 'opacity-50'}`}>
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {active ? (
        type === "success" ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <AlertCircle className="w-5 h-5 text-amber-500" />
      ) : (
        <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
      )}
    </div>
  );

  const RtpStatusItem = ({ status }: { status: 'unverified' | 'verified' | 'revoked' }) => {
    let icon = <Circle className="w-5 h-5 text-slate-300" />;
    let textStyle = "text-slate-700";
    let containerStyle = "opacity-80";

    if (status === 'verified') {
        icon = <CheckCircle className="w-5 h-5 text-emerald-500" />;
        containerStyle = "bg-emerald-50 border border-emerald-100";
    } else if (status === 'revoked') {
        icon = <XCircle className="w-5 h-5 text-red-500" />;
        containerStyle = "bg-red-50 border border-red-100";
        textStyle = "text-red-700 font-semibold";
    }

    return (
        <div className={`flex items-center justify-between p-3 rounded-md mb-2 transition-all ${containerStyle}`}>
            <span className={`text-sm font-medium ${textStyle}`}>Right Party Verification</span>
            {icon}
        </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 h-full overflow-hidden flex flex-col">
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
        <h2 className="font-semibold text-slate-800 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          Compliance Engine
        </h2>
        {isLoading && <Activity className="w-4 h-4 text-indigo-500 animate-pulse" />}
      </div>

      <div className="p-4 overflow-y-auto space-y-6">
        {/* FDCPA Checklist */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">FDCPA Real-time Checks</h3>
          <ComplianceItem label="Mini-Miranda Delivered" active={metadata.compliance.mini_miranda} />
          <ComplianceItem label="Recording Disclosure" active={metadata.compliance.recording_disclosure} />
          <RtpStatusItem status={metadata.compliance.rtp_status} />
          <ComplianceItem label="Prohibited Language Check" active={metadata.compliance.no_threats} />
        </div>

        {/* AI Analysis */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1">
             <BrainCircuit className="w-3 h-3" /> Agent Intelligence
          </h3>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
              <span className="text-xs text-slate-500 block mb-1">Detected Tone</span>
              <span className={`text-sm font-bold capitalize ${
                metadata.tone === 'empathetic' ? 'text-emerald-600' : 
                metadata.tone === 'firm' ? 'text-blue-600' : 'text-slate-700'
              }`}>
                {metadata.tone}
              </span>
            </div>
             <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
              <span className="text-xs text-slate-500 block mb-1">Risk Score</span>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${metadata.risk_score > 70 ? 'text-red-600' : 'text-slate-700'}`}>
                    {metadata.risk_score}
                </span>
                <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                        className={`h-full rounded-full ${metadata.risk_score > 70 ? 'bg-red-500' : 'bg-amber-400'}`} 
                        style={{ width: `${metadata.risk_score}%` }}
                    />
                </div>
              </div>
            </div>
          </div>

          {/* PTP Confidence Metric */}
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-4">
             <div className="flex justify-between items-center mb-2">
                 <span className="text-xs text-slate-500 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> PTP Confidence
                 </span>
                 <span className="text-xs font-bold text-indigo-600">{metadata.ptp_confidence}%</span>
             </div>
             <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${metadata.ptp_confidence}%` }}
                />
             </div>
             <p className="text-[10px] text-slate-400 mt-1 text-right">Probability of successful collection</p>
          </div>

          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
             <span className="text-xs text-slate-500 block mb-1">Conversation Stage</span>
             <span className="text-sm font-semibold text-slate-800 capitalize block">
                {metadata.stage.replace('_', ' ')}
             </span>
             {/* Progress bar for stage */}
             <div className="flex mt-2 gap-1 h-1">
                {['identification', 'verification', 'reason_gathering', 'negotiation', 'closing'].map((s, i) => {
                    const stages = ['identification', 'verification', 'reason_gathering', 'negotiation', 'hardship', 'closing'];
                    const currentIndex = stages.indexOf(metadata.stage);
                    const thisIndex = stages.indexOf(s === 'negotiation' && metadata.stage === 'hardship' ? 'hardship' : s);
                    
                    return (
                        <div key={s} className={`flex-1 rounded-full ${thisIndex <= currentIndex ? 'bg-indigo-500' : 'bg-slate-200'}`} />
                    )
                })}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompliancePanel;