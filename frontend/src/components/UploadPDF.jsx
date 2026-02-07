import React, { useState } from 'react';
import { UploadCloud, File, CheckCircle } from 'lucide-react';
import api from '../api/client';

export default function UploadPDF({ projectId, files, onUploadComplete }) {
    const [uploading, setUploading] = useState(false);

    const handleFileChange = async (e) => {
        if (!e.target.files.length) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', e.target.files[0]);
        formData.append('project_id', projectId);

        try {
            await api.post('/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            onUploadComplete();
        } catch (err) {
            alert("Failed to upload file.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-primary transition-colors bg-gray-50">
                <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-semibold text-gray-900">Upload Research Papers (PDF)</h3>
                <p className="mt-1 text-sm text-gray-500">Or drag and drop</p>
                <div className="mt-6">
                    <label className="cursor-pointer bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
                        <span>Select File</span>
                        <input type="file" className="hidden" accept=".pdf,.csv,.txt" onChange={handleFileChange} disabled={uploading} />
                    </label>
                </div>
                {uploading && <p className="mt-2 text-sm text-primary animate-pulse">Processing file with Gemini...</p>}
            </div>

            <div>
                <h4 className="font-semibold text-gray-900 mb-4">Project Context Files</h4>
                {files && files.length > 0 ? (
                    <ul className="divide-y divide-gray-100">
                        {files.map((file, idx) => (
                            <li key={idx} className="py-3 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <File className="text-gray-400" size={20} />
                                    <span className="text-sm font-medium text-gray-700">{file.filename}</span>
                                </div>
                                <div className="flex items-center gap-2 text-green-600 text-xs bg-green-50 px-2 py-1 rounded-full">
                                    <CheckCircle size={12} />
                                    Processed
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500 text-sm italic">No files uploaded yet.</p>
                )}
            </div>
        </div>
    );
}