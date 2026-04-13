'use client';

import { Card } from '@/components/ui/card';

interface PatientData {
  heartRate: number;
  systolicBP: number;
  diastolicBP: number;
  spO2: number;
  respiratoryRate: number;
  temperature: number;
}

interface VitalSignsDisplayProps {
  data: PatientData;
}

export default function VitalSignsDisplay({ data }: VitalSignsDisplayProps) {
  const vitalSigns = [
    {
      label: 'Heart Rate',
      value: Math.round(data.heartRate),
      unit: 'bpm',
      color: 'bg-emerald-500/20 border-emerald-500',
    },
    {
      label: 'Blood Pressure',
      value: `${Math.round(data.systolicBP)}/${Math.round(data.diastolicBP)}`,
      unit: 'mmHg',
      color: 'bg-amber-500/20 border-amber-500',
    },
    {
      label: 'SpO₂',
      value: Math.round(data.spO2),
      unit: '%',
      color: 'bg-emerald-500/20 border-emerald-500',
    },
    {
      label: 'Respiratory Rate',
      value: Math.round(data.respiratoryRate),
      unit: 'breaths/min',
      color: 'bg-emerald-500/20 border-emerald-500',
    },
  ];

  return (
    <Card className="bg-slate-700/30 backdrop-blur border-slate-600 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Live Vital Signs</h2>
      <div className="grid grid-cols-2 gap-3">
        {vitalSigns.map((sign) => (
          <div
            key={sign.label}
            className={`${sign.color} border-2 rounded-lg p-3 text-center transition-all duration-300`}
          >
            <p className="text-xs text-slate-300 mb-1">{sign.label}</p>
            <p className="text-2xl font-bold text-white">{sign.value}</p>
            <p className="text-xs text-slate-400">{sign.unit}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
