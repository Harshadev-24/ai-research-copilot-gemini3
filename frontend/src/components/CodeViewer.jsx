import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Code, Copy, Check } from 'lucide-react';
import api from '../api/client';

export default function CodeViewer({ projectId, code, plan, onCodeGenerated }) {
    const [generating, setGenerating] = useState(false);
    const [copied, setCopied] = useState(false);

    const generateCode = async () => {
        if (!plan) return alert("Please generate a plan first!");
        setGenerating(true);
        try {
            await api.post(`/generate/code/${projectId}`);
            onCodeGenerated();
        } catch (err) {
            alert("Failed to generate code");
        } finally {
            setGenerating(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!code) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-center">
                <Code className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">No Code Generated</h3>
                <p className="text-gray-500 mb-6">Convert your experiment plan into executable Python code.</p>
                <button
                    onClick={generateCode}
                    disabled={generating}
                    className="bg-secondary hover:bg-gray-900 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50"
                >
                    {generating ? 'Coding...' : 'Generate Python Code'}
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center bg-gray-900 text-white p-3 rounded-t-lg">
                <span className="text-sm font-mono text-gray-300">experiment.py</span>
                <div className="flex gap-3">
                    <button onClick={generateCode} className="text-xs hover:text-white text-gray-400">Regenerate</button>
                    <button onClick={copyToClipboard} className="flex items-center gap-1 text-xs hover:text-white text-gray-400">
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? 'Copied' : 'Copy'}
                    </button>
                </div>
            </div>
            <div className="rounded-b-lg overflow-hidden border border-gray-200 border-t-0 mt-0">
                <SyntaxHighlighter
                    language="python"
                    style={vscDarkPlus}
                    customStyle={{ margin: 0, borderRadius: '0 0 0.5rem 0.5rem' }}
                    showLineNumbers={true}
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    );
}