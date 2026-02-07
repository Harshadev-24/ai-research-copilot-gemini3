import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FolderOpen, ArrowRight } from 'lucide-react';
import api from '../api/client';

export default function Home() {
    const [projects, setProjects] = useState([]);
    const [newProjectName, setNewProjectName] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await api.get('/projects');
            setProjects(res.data);
        } catch (err) {
            console.error("Failed to fetch projects", err);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!newProjectName.trim()) return;

        setLoading(true);
        try {
            const res = await api.post('/projects', { name: newProjectName });
            navigate(`/project/${res.data.id}`);
        } catch (err) {
            alert("Error creating project");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="text-center space-y-4 py-12">
                <h1 className="text-4xl font-extrabold text-gray-900">AI-Powered Research Copilot</h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Upload your papers, generate experiment plans, and write code automatically using Gemini 3.
                </p>
            </div>

            {/* Create Project Section */}
            <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <form onSubmit={handleCreate} className="flex gap-2">
                    <input
                        type="text"
                        placeholder="New Project Name (e.g., Cancer Genomics)"
                        className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                        value={newProjectName}
                        onChange={(e) => setNewProjectName(e.target.value)}
                    />
                    <button
                        disabled={loading}
                        className="bg-primary hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 disabled:opacity-50"
                    >
                        {loading ? 'Creating...' : <><Plus size={18} /> Create</>}
                    </button>
                </form>
            </div>

            {/* Project List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p) => (
                    <div
                        key={p.id}
                        onClick={() => navigate(`/project/${p.id}`)}
                        className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="bg-blue-50 p-3 rounded-lg text-blue-600">
                                <FolderOpen size={24} />
                            </div>
                            <ArrowRight className="text-gray-300 group-hover:text-primary transition" />
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 mb-1">{p.name}</h3>
                        <p className="text-sm text-gray-500">Created: {new Date(p.created_at).toLocaleDateString()}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}