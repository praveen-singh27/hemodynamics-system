'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface VitalSign {
  time: string;
  spO2: number;
  heartRate: number;
  systolicBP: number;
  respiratoryRate: number;
}

interface VitalSignsChartProps {
  data: VitalSign[];
}

export default function VitalSignsChart({ data }: VitalSignsChartProps) {
  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis
            dataKey="time"
            stroke="#94a3b8"
            style={{ fontSize: '12px' }}
          />
          <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #475569',
              borderRadius: '8px',
            }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="spO2"
            stroke="#10b981"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
            name="SpO₂ (%)"
          />
          <Line
            type="monotone"
            dataKey="heartRate"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
            name="Heart Rate (bpm)"
          />
          <Line
            type="monotone"
            dataKey="systolicBP"
            stroke="#06b6d4"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
            name="Systolic BP (mmHg)"
          />
          <Line
            type="monotone"
            dataKey="respiratoryRate"
            stroke="#ec4899"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
            name="RR (breaths/min)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
