import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = [
      'Age', 'Gender', 'Respiratory_Rate', 'Body_Temperature', 'Oxygen_Saturation',
      'Systolic_Blood_Pressure', 'Diastolic_Blood_Pressure', 'Weight_kg', 'Height_m',
      'Derived_HRV', 'Derived_Pulse_Pressure', 'Derived_MAP'
    ];

    const missingFields = requiredFields.filter(field => !(field in body));
    if (missingFields.length > 0) {
      console.error('[v0] Missing fields:', missingFields);
      return NextResponse.json(
        { error: 'Missing required fields', missingFields },
        { status: 400 }
      );
    }

    // Call your Python backend or ML model service
    const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';
    
    const response = await fetch(`${BACKEND_URL}/api/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[v0] Backend error response:', errorText);
      throw new Error(`Backend returned ${response.status}: ${errorText.substring(0, 200)}`);
    }

    const prediction = await response.json();

    // Ensure response has the expected format
    if (prediction.probability === undefined || !prediction.risk) {
      console.error('[v0] Invalid prediction format:', prediction);
      throw new Error('Invalid prediction response format');
    }

    return NextResponse.json({
      risk: prediction.risk,
      probability: Number(prediction.probability) || 0,
    });
  } catch (error) {
    console.error('[v0] Prediction error:', error);
    return NextResponse.json(
      { error: 'Failed to process prediction', details: (error as Error).message },
      { status: 500 }
    );
  }
}
