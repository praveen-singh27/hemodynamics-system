'use client';

import { Card } from '@/components/ui/card';
import { AlertCircle, AlertTriangle } from 'lucide-react';

interface PatientData {
  age: number;
  systolicBP: number;
  diastolicBP: number;
  heartRate: number;
  respiratoryRate: number;
  temperature: number;
  spO2: number;
}

interface AlertsWarningsProps {
  data: PatientData;
}

export default function AlertsWarnings({ data }: AlertsWarningsProps) {
  const alerts: Array<{
    type: 'warning' | 'critical';
    message: string;
  }> = [];

  // Check various conditions
  if (data.systolicBP < 90 || data.systolicBP > 160) {
    alerts.push({
      type: 'critical',
      message: 'Abnormal Blood Pressure Detected',
    });
  }

  if (data.heartRate > 110 || data.heartRate < 50) {
    alerts.push({
      type: 'critical',
      message: 'Abnormal Heart Rate Alert',
    });
  }

  if (data.spO2 < 90) {
    alerts.push({
      type: 'critical',
      message: 'Low Oxygen Saturation',
    });
  }

  if (data.respiratoryRate > 25 || data.respiratoryRate < 12) {
    alerts.push({
      type: 'warning',
      message: 'Abnormal Respiratory Rate',
    });
  }

  if (data.temperature > 38.5 || data.temperature < 36) {
    alerts.push({
      type: 'warning',
      message: 'Abnormal Temperature',
    });
  }

  if (alerts.length === 0) {
    alerts.push({
      type: 'warning',
      message: 'No Critical Alerts',
    });
  }

  return (
    <Card className="bg-slate-700/30 backdrop-blur border-slate-600 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Alerts & Warnings</h2>
      <div className="space-y-3">
        {alerts.map((alert, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 p-3 rounded-lg border ${
              alert.type === 'critical'
                ? 'bg-red-900/20 border-red-500/50'
                : 'bg-amber-900/20 border-amber-500/50'
            }`}
          >
            {alert.type === 'critical' ? (
              <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
            )}
            <span
              className={`text-sm font-medium ${
                alert.type === 'critical' ? 'text-red-300' : 'text-amber-300'
              }`}
            >
              {alert.message}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
