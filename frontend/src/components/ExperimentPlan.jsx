import React, { useState } from 'react';
import { Sparkles, Play } from 'lucide-react';
import api from '../api/client';

export default function ExperimentPlan({ projectId, plan, onPlanGenerated }) {
    const [generating, setGenerating] = useState(false);

    const generatePlan = async () => {
        setGenerating(true);
        try {
            await api.post(`/generate/plan/${projectId}`);
            onPlanGenerated();
        } catch (err) {
            alert("Failed to generate plan");
        } finally {
            setGenerating(false);
        }
    };

    if (!plan) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-center">
                <Sparkles className="h-12 w-12 text-yellow-500 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No Experiment Plan Yet</h3>
                <p className="text-gray-500 mb-6 max-w-sm">Use Gemini to analyze your uploaded context and generate a structured research plan.</p>
                <button
                    onClick={generatePlan}
                    disabled={generating}
                    className="bg-primary hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 disabled:opacity-50"
                >
                    {generating ? 'Analyzing Context...' : 'Generate Plan with Gemini'}
                </button>
            </div>
        );
    }

    // Parse JSON if it's stored as string, otherwise use directly
    const planData = typeof plan === 'string' ? JSON.parse(plan) : plan;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">{planData.title}</h2>
                <button onClick={generatePlan} className="text-sm text-primary hover:underline">Regenerate</button>
            </div>

            <p className="text-gray-700 bg-blue-50 p-4 rounded-lg">{planData.hypothesis}</p>

            <div className="grid gap-6">
                {planData.steps?.map((step, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-5 hover:border-primary/50 transition">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">Step {index + 1}</span>
                            <h3 className="font-semibold text-gray-900">{step.name}</h3>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{step.description}</p>
                        <div className="bg-gray-50 p-3 rounded text-xs font-mono text-gray-600">
                            <strong>Variables:</strong> {step.variables?.join(', ') || 'None'}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}