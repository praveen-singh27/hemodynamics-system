'use client';

import { Card } from '@/components/ui/card';
import { TrendingDown, CheckCircle, AlertCircle } from 'lucide-react';

interface RiskResult {
  risk: string;
  probability: number;
}

interface PredictiveInsightsProps {
  result: RiskResult;
}

export default function PredictiveInsights({ result }: PredictiveInsightsProps) {
  const insights: Array<{
    icon: React.ReactNode;
    text: string;
    type: 'positive' | 'warning' | 'neutral';
  }> = [];

  // Generate insights based on risk
  if (result.probability > 0.7) {
    insights.push({
      icon: <TrendingDown className="w-4 h-4" />,
      text: 'High Risk: Immediate intervention recommended',
      type: 'warning',
    });
  } else if (result.probability < 0.3) {
    insights.push({
      icon: <CheckCircle className="w-4 h-4" />,
      text: 'Stable Condition Predicted',
      type: 'positive',
    });
  } else {
    insights.push({
      icon: <AlertCircle className="w-4 h-4" />,
      text: 'Moderate Risk: Monitor Vital Signs Closely',
      type: 'neutral',
    });
  }

  if (result.risk === 'High Risk') {
    insights.push({
      icon: <AlertCircle className="w-4 h-4" />,
      text: 'Patient requires close clinical monitoring',
      type: 'warning',
    });
  } else if (result.risk === 'Low Risk') {
    insights.push({
      icon: <CheckCircle className="w-4 h-4" />,
      text: 'Patient status appears stable',
      type: 'positive',
    });
  }

  return (
    <Card className="bg-slate-700/30 backdrop-blur border-slate-600 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Predictive Insights</h2>
      <div className="space-y-3">
        {insights.map((insight, idx) => {
          let bgColor = 'bg-slate-600/20';
          let textColor = 'text-slate-300';
          let iconColor = 'text-slate-400';

          if (insight.type === 'warning') {
            bgColor = 'bg-red-900/20';
            textColor = 'text-red-300';
            iconColor = 'text-red-400';
          } else if (insight.type === 'positive') {
            bgColor = 'bg-emerald-900/20';
            textColor = 'text-emerald-300';
            iconColor = 'text-emerald-400';
          }

          return (
            <div key={idx} className={`flex items-start gap-3 p-3 rounded-lg ${bgColor}`}>
              <div className={`${iconColor} mt-0.5 flex-shrink-0`}>{insight.icon}</div>
              <span className={`text-sm font-medium ${textColor}`}>{insight.text}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
