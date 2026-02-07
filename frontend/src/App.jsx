import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Beaker } from 'lucide-react';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
                {/* Navigation Bar */}
                <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex">
                                <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
                                    <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition">
                                        <Beaker className="h-6 w-6 text-primary" />
                                    </div>
                                    <span className="font-bold text-xl tracking-tight">Gemini Research Lab</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/project/:id" element={<ProjectDetail />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;