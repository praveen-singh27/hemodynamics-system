'use client';

import { useState, useEffect } from 'react';
import PatientForm from '@/components/PatientForm';
import VitalSignsDisplay from '@/components/VitalSignsDisplay';
import RiskAssessmentCard from '@/components/RiskAssessmentCard';
import VitalSignsChart from '@/components/VitalSignsChart';
import AlertsWarnings from '@/components/AlertsWarnings';
import PredictiveInsights from '@/components/PredictiveInsights';
import ClinicalRecommendations from '@/components/ClinicalRecommendations';
import { Card } from '@/components/ui/card';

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
  heartRate: number; // For vital signs display
}

interface VitalSign {
  time: string;
  spO2: number;
  heartRate: number;
  systolicBP: number;
  respiratoryRate: number;
}

interface RiskResult {
  risk: string;
  probability: number;
}

interface AlertState {
  alerts: string[];
  loading: boolean;
  error: string | null;
}

export default function Home() {
  const [patientData, setPatientData] = useState<PatientData | null>(null);
  const [riskResult, setRiskResult] = useState<RiskResult | null>(null);
  const [vitalSignsHistory, setVitalSignsHistory] = useState<VitalSign[]>([]);
  const [alertState, setAlertState] = useState<AlertState>({
    alerts: [],
    loading: false,
    error: null,
  });

  // Simulate live vital signs updates
  useEffect(() => {
    if (!patientData) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });

      setVitalSignsHistory((prev) => {
        const newEntry: VitalSign = {
          time: timeStr,
          spO2: Math.max(85, Math.min(100, patientData.spO2 + (Math.random() - 0.5) * 4)),
          heartRate: Math.max(50, Math.min(120, patientData.heartRate + (Math.random() - 0.5) * 6)),
          systolicBP: Math.max(90, Math.min(160, patientData.systolicBP + (Math.random() - 0.5) * 8)),
          respiratoryRate: Math.max(12, Math.min(30, patientData.respiratoryRate + (Math.random() - 0.5) * 2)),
        };

        const updated = [...prev, newEntry];
        return updated.slice(-60); // Keep last 60 data points
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [patientData]);

  const handlePredictRisk = async (data: PatientData) => {
    setPatientData(data);
    setAlertState({ alerts: [], loading: true, error: null });

    try {
      // Map frontend field names to backend snake_case format
      const payload = {
        Age: Number(data.age) || 0,
        Gender: data.gender,
        Respiratory_Rate: Number(data.respiratoryRate) || 0,
        Body_Temperature: Number(data.temperature) || 0,
        Oxygen_Saturation: Number(data.spO2) || 0,
        Systolic_Blood_Pressure: Number(data.systolicBP) || 0,
        Diastolic_Blood_Pressure: Number(data.diastolicBP) || 0,
        Weight_kg: Number(data.weight) || 0,
        Height_m: Number(data.height) || 0,
        Derived_HRV: Number(data.derived_HRV) || 0,
        Derived_Pulse_Pressure: Number(data.derived_PulsePressure) || 0,
        Derived_MAP: Number(data.derived_MAP) || 0,
      };

      // Call the API endpoint
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server error: ${response.status}`);
      }

      const result = await response.json();

      // Ensure valid numeric probability
      const probability = Number(result.probability) || 0;

      setRiskResult({
        risk: result.risk || 'Unknown',
        probability: Math.max(0, Math.min(1, probability)), // Clamp between 0 and 1
      });

      setAlertState({ alerts: [], loading: false, error: null });
    } catch (error) {
      const errorMessage = (error as Error).message || 'Failed to process prediction';
      setAlertState({ 
        alerts: [], 
        loading: false, 
        error: errorMessage 
      });
      console.error('[v0] Prediction error:', error);
    }

    // Initialize vital signs history
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    setVitalSignsHistory([
      {
        time: timeStr,
        spO2: data.spO2,
        heartRate: Math.random() * 40 + 60, // Simulated
        systolicBP: data.systolicBP,
        respiratoryRate: data.respiratoryRate,
      },
    ]);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Clinical Risk Predictor
          </h1>
          {patientData && (
            <div className="bg-slate-700/50 backdrop-blur border border-slate-600 rounded-lg px-4 py-2 text-sm text-slate-200">
              <span className="text-slate-400">Patient ID:</span> {Math.random().toString(36).substr(2, 5).toUpperCase()}
            </div>
          )}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Column - Form */}
          <div className="lg:col-span-1">
            <PatientForm onSubmit={handlePredictRisk} />
          </div>

          {/* Middle Column - Vital Signs & Risk */}
          <div className="lg:col-span-1 space-y-6">
            {patientData && (
              <>
                <VitalSignsDisplay data={patientData} />
                {riskResult && <RiskAssessmentCard result={riskResult} />}
              </>
            )}
          </div>

          {/* Right Column - Alerts & Insights */}
          <div className="lg:col-span-1 space-y-6">
            {patientData && (
              <>
                <AlertsWarnings data={patientData} />
                {riskResult && <PredictiveInsights result={riskResult} />}
              </>
            )}
          </div>
        </div>

        {/* Chart Section */}
        {vitalSignsHistory.length > 1 && (
          <Card className="mb-6 bg-slate-700/30 backdrop-blur border-slate-600 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Vital Signs Trends</h2>
            <VitalSignsChart data={vitalSignsHistory} />
          </Card>
        )}

        {/* Clinical Recommendations */}
        {riskResult && (
          <Card className="bg-slate-700/30 backdrop-blur border-slate-600 p-6">
            <ClinicalRecommendations result={riskResult} />
          </Card>
        )}
      </div>
    </main>
  );
}
