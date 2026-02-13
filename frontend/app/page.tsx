"use client";

import React, { useEffect, useState } from 'react';
import CourseScatterPlot from '../components/CourseScatterPlot';
import { Search, Filter, Database, Share2, BarChart3 } from 'lucide-react';

export default function Dashboard() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In a real scenario, this fetches from the FastAPI backend
        // For now, we'll provide some mock data that matches the schema
        const mockData = [
            { offering_id: 1, course_code: 'DPI-101', title: 'Data Science for Public Policy', professor_name: 'David Eaves', instructor_rating: 92, workload: 45, course_rating: 88 },
            { offering_id: 2, course_code: 'ML-202', title: 'Machine Learning for Social Impact', professor_name: 'Milind Tambe', instructor_rating: 85, workload: 70, course_rating: 82 },
            { offering_id: 3, course_code: 'GOV-50', title: 'Introduction to Political Science', professor_name: 'Maya Sen', instructor_rating: 45, workload: 80, course_rating: 50 },
            { offering_id: 4, course_code: 'ECON-10', title: 'Economics for Leaders', professor_name: 'Jason Furman', instructor_rating: 78, workload: 30, course_rating: 85 },
            { offering_id: 5, course_code: 'DEV-101', title: 'Development Economics', professor_name: 'Dani Rodrik', instructor_rating: 65, workload: 60, course_rating: 70 },
        ];
        setData(mockData);
        setLoading(false);
    }, []);

    return (
        <main className="min-h-screen p-8 bg-[#0a0a0a]">
            {/* Header */}
            <header className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
                        HKS <span className="text-primary italic">Course Analytics</span>
                    </h1>
                    <p className="text-gray-400">Decision support for Kennedy School course selection.</p>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 px-4 py-2 glass-panel hover:bg-white/5 transition-colors">
                        <Share2 size={16} /> Export
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 harvard-gradient text-white rounded-lg shadow-lg hover:opacity-90 transition-opacity">
                        <Database size={16} /> Load Data
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-8">
                {/* Sidebar */}
                <aside className="col-span-3 space-y-6">
                    <div className="glass-panel p-6 space-y-6">
                        <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Search</label>
                            <div className="relative">
                                <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
                                <input
                                    type="text"
                                    placeholder="Course or professor..."
                                    className="w-full bg-[#1e1e1e] border border-gray-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary transition-colors"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Concentration</label>
                            <select className="w-full bg-[#1e1e1e] border border-gray-800 rounded-lg py-2 px-3 text-sm focus:outline-none">
                                <option>All Concentrations</option>
                                <option>International & Global Affairs</option>
                                <option>Political & Economic Development</option>
                                <option>Social & Urban Policy</option>
                            </select>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="accent-primary" id="stem" />
                                <label htmlFor="stem" className="text-sm text-gray-400">STEM Eligible Only</label>
                            </div>
                            <div className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="accent-primary" id="bidding" />
                                <label htmlFor="bidding" className="text-sm text-gray-400">Went to Bidding</label>
                            </div>
                        </div>

                        <hr className="border-gray-800" />

                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-xs text-gray-500">Min Instructor Rating</span>
                                    <span className="text-xs text-primary font-mono">0</span>
                                </div>
                                <input type="range" className="w-full accent-primary h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer" />
                            </div>

                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-xs text-gray-500">Max Workload</span>
                                    <span className="text-xs text-primary font-mono">100</span>
                                </div>
                                <input type="range" className="w-full accent-primary h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer" />
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel p-6">
                        <div className="flex items-center gap-2 text-primary mb-4">
                            <BarChart3 size={20} />
                            <h3 className="font-semibold">Quick Stats</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#1e1e1e] p-3 rounded-lg border border-gray-800">
                                <p className="text-[10px] text-gray-500 uppercase">Avg Rating</p>
                                <p className="text-lg font-bold text-green-400">78.4</p>
                            </div>
                            <div className="bg-[#1e1e1e] p-3 rounded-lg border border-gray-800">
                                <p className="text-[10px] text-gray-500 uppercase">Avg Work</p>
                                <p className="text-lg font-bold text-amber-400">52.1</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Visualization Area */}
                <section className="col-span-9 space-y-8">
                    <div className="flex items-center justify-between">
                        <div className="flex gap-4">
                            <button className="px-4 py-1 text-xs font-medium rounded-full bg-primary text-white">Scatter View</button>
                            <button className="px-4 py-1 text-xs font-medium rounded-full bg-transparent text-gray-400 border border-gray-800 hover:border-gray-600">Table View</button>
                        </div>
                        <div className="flex gap-2 items-center text-xs text-gray-500">
                            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500"></div> Value Zone
                            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500 ml-4"></div> Red Zone
                        </div>
                    </div>

                    <CourseScatterPlot data={data} />

                    <div className="glass-panel p-6 border-l-4 border-l-primary">
                        <h4 className="text-sm font-bold text-white mb-2 uppercase tracking-widest">Architectural Note</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            This system uses a DuckDB analytical layer for O(1) aggregation performance.
                            The scatter plot above is dynamically shaded based on computed Instructor Rating Index and Workload Index.
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}
