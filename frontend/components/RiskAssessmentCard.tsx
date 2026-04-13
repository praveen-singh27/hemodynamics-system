'use client';

import { Card } from '@/components/ui/card';

interface RiskResult {
  risk: string;
  probability: number;
}

interface RiskAssessmentCardProps {
  result: RiskResult;
}

export default function RiskAssessmentCard({ result }: RiskAssessmentCardProps) {
  // Safely handle probability: ensure it's a valid number between 0 and 1
  const probability = isNaN(result.probability) || result.probability === undefined ? 0 : Math.max(0, Math.min(1, result.probability));
  const riskPercentage = Math.round(probability * 100);
  
  let backgroundColor = 'bg-emerald-900/30 border-emerald-600';
  let progressColor = 'bg-emerald-500';
  let textColor = 'text-emerald-400';

  if (result.risk === 'High Risk') {
    backgroundColor = 'bg-red-900/30 border-red-600';
    progressColor = 'bg-red-500';
    textColor = 'text-red-400';
  } else if (result.risk === 'Medium Risk') {
    backgroundColor = 'bg-amber-900/30 border-amber-600';
    progressColor = 'bg-amber-500';
    textColor = 'text-amber-400';
  }

  return (
    <Card className={`${backgroundColor} border-2 backdrop-blur p-6`}>
      <h2 className="text-lg font-semibold text-white mb-4">Risk Assessment</h2>

      <div className="text-center mb-4">
        <div className={`text-4xl font-bold ${textColor} mb-2`}>{riskPercentage}%</div>
        <div className="text-sm font-medium text-slate-300">{result.risk}</div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-slate-700/50 rounded-full h-3 mb-4 overflow-hidden">
        <div
          className={`${progressColor} h-full transition-all duration-500`}
          style={{ width: `${riskPercentage}%` }}
        ></div>
      </div>
    </Card>
  );
}
