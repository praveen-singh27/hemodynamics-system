'use client';

import { Card } from '@/components/ui/card';
import { Droplet, Heart, Eye } from 'lucide-react';

interface RiskResult {
  risk: string;
  probability: number;
}

interface ClinicalRecommendationsProps {
  result: RiskResult;
}

export default function ClinicalRecommendations({ result }: ClinicalRecommendationsProps) {
  const recommendations: Array<{
    icon: React.ReactNode;
    title: string;
    action: string;
  }> = [];

  // Generate recommendations based on risk
  if (result.probability > 0.6) {
    recommendations.push({
      icon: <Droplet className="w-5 h-5" />,
      title: 'Increase IV Fluids',
      action: 'Consider fluid bolus therapy',
    });

    recommendations.push({
      icon: <Heart className="w-5 h-5" />,
      title: 'Administer Vasopressors',
      action: 'Consider vasopressor support if hypotensive',
    });
  } else {
    recommendations.push({
      icon: <Droplet className="w-5 h-5" />,
      title: 'Maintain Fluid Balance',
      action: 'Continue current IV therapy',
    });
  }

  if (result.probability > 0.7) {
    recommendations.push({
      icon: <Eye className="w-5 h-5" />,
      title: 'Monitor Vital Signs Closely',
      action: 'Increase monitoring frequency to every 15 minutes',
    });
  } else {
    recommendations.push({
      icon: <Eye className="w-5 h-5" />,
      title: 'Monitor Vital Signs Closely',
      action: 'Continue standard monitoring protocol',
    });
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-white mb-4">Clinical Recommendations</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((rec, idx) => (
          <Card
            key={idx}
            className="bg-cyan-900/20 backdrop-blur border-cyan-600 p-4 hover:bg-cyan-900/30 transition-all"
          >
            <div className="flex items-start gap-3 mb-2">
              <div className="text-cyan-400 flex-shrink-0 mt-0.5">{rec.icon}</div>
              <h3 className="font-semibold text-white text-sm">{rec.title}</h3>
            </div>
            <p className="text-xs text-slate-300">{rec.action}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
