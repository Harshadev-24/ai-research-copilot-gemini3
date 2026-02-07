import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FileText, Code, MessageSquare, Database } from 'lucide-react';
import api from '../api/client';
import UploadPDF from '../components/UploadPDF';
import ExperimentPlan from '../components/ExperimentPlan';
import CodeViewer from '../components/CodeViewer';
import ChatPanel from '../components/ChatPanel';

export default function ProjectDetail() {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [activeTab, setActiveTab] = useState('context');

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const res = await api.get(`/projects/${id}`);
                setProject(res.data);
            } catch (err) {
                console.error("Failed to load project", err);
            }
        };
        fetchProject();
    }, [id]);

    if (!project) return <div className="p-8 text-center">Loading project workspace...</div>;

    const refreshProject = async () => {
        const res = await api.get(`/projects/${id}`);
        setProject(res.data);
    };

    const tabs = [
        { id: 'context', label: 'Context & Uploads', icon: Database },
        { id: 'plan', label: 'Experiment Plan', icon: FileText },
        { id: 'code', label: 'Code Generation', icon: Code },
        { id: 'chat', label: 'Refinement Chat', icon: MessageSquare },
    ];

    return (
        <div className="space-y-6">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
                    <p className="text-gray-500 text-sm">ID: {project.id}</p>
                </div>
            </header>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <nav className="flex space-x-8">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`
                  py-4 px-1 inline-flex items-center gap-2 border-b-2 font-medium text-sm transition-colors
                  ${activeTab === tab.id
                                        ? 'border-primary text-primary'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
                `}
                            >
                                <Icon size={18} />
                                {tab.label}
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 min-h-[500px] p-6">
                {activeTab === 'context' && (
                    <UploadPDF projectId={id} files={project.files} onUploadComplete={refreshProject} />
                )}
                {activeTab === 'plan' && (
                    <ExperimentPlan projectId={id} plan={project.experiment_plan} onPlanGenerated={refreshProject} />
                )}
                {activeTab === 'code' && (
                    <CodeViewer projectId={id} code={project.generated_code} plan={project.experiment_plan} onCodeGenerated={refreshProject} />
                )}
                {activeTab === 'chat' && (
                    <ChatPanel projectId={id} history={project.chat_history} />
                )}
            </div>
        </div>
    );
}