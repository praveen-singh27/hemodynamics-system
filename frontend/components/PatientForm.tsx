'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';

interface PatientData {
  patientId: string;
  age: number;
  gender: string;
  respiratoryRate: number;
  temperature: number;
  spO2: number;
  systolicBP: number;
  diastolicBP: number;
  weight: number;
  height: number;
  derived_HRV: number;
  derived_PulsePressure: number;
  derived_MAP: number;
  heartRate: number;
}

interface PatientFormProps {
  onSubmit: (data: PatientData) => void;
  loading?: boolean;
}

const defaultValues: PatientData = {
  patientId: 'P10234',
  age: 65,
  gender: 'Male',
  respiratoryRate: 18,
  temperature: 37.0,
  spO2: 95,
  systolicBP: 132,
  diastolicBP: 78,
  weight: 70,
  height: 1.75,
  derived_HRV: 50,
  derived_PulsePressure: 54,
  derived_MAP: 96,
  heartRate: 85,
};

export default function PatientForm({ onSubmit, loading = false }: PatientFormProps) {
  const [formData, setFormData] = useState<PatientData>(defaultValues);

  const handleChange = (field: keyof PatientData, value: string) => {
    if (field === 'gender' || field === 'patientId') {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: parseFloat(value) || 0,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const fields: Array<{
    label: string;
    key: keyof PatientData;
    unit: string;
    type?: 'number' | 'text' | 'select';
    options?: string[];
  }> = [
    { label: 'Patient ID', key: 'patientId', unit: '', type: 'text' },
    { label: 'Age', key: 'age', unit: 'years' },
    { label: 'Gender', key: 'gender', unit: '', type: 'select', options: ['Male', 'Female'] },
    { label: 'Respiratory Rate', key: 'respiratoryRate', unit: 'breaths/min' },
    { label: 'Temperature', key: 'temperature', unit: '°C' },
    { label: 'SpO₂', key: 'spO2', unit: '%' },
    { label: 'Systolic BP', key: 'systolicBP', unit: 'mmHg' },
    { label: 'Diastolic BP', key: 'diastolicBP', unit: 'mmHg' },
    { label: 'Weight', key: 'weight', unit: 'kg' },
    { label: 'Height', key: 'height', unit: 'm' },
    { label: 'Derived HRV', key: 'derived_HRV', unit: '' },
    { label: 'Pulse Pressure', key: 'derived_PulsePressure', unit: 'mmHg' },
    { label: 'MAP', key: 'derived_MAP', unit: 'mmHg' },
  ];

  return (
    <Card className="bg-slate-700/30 backdrop-blur border-slate-600 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Patient Data</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                {field.label}
              </label>
              <div className="flex items-center gap-1">
                {field.type === 'select' ? (
                  <select
                    value={formData[field.key] as string}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className="flex-1 h-8 bg-slate-600/50 border border-slate-500 text-white text-sm px-2 rounded"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <Input
                    type={field.type || 'number'}
                    step="0.1"
                    value={formData[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className="flex-1 h-8 bg-slate-600/50 border-slate-500 text-white text-sm"
                  />
                )}
                {field.unit && (
                  <span className="text-xs text-slate-400 w-12 text-right">{field.unit}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full mt-6 bg-cyan-600 hover:bg-cyan-700 disabled:bg-cyan-600/50 text-white font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {loading && <Spinner className="w-4 h-4" />}
          {loading ? 'Predicting...' : 'Predict Risk'}
        </Button>
      </form>
    </Card>
  );
}
