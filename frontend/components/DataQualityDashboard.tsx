import React from 'react';
import { Layout, CheckCircle2, AlertCircle, HelpCircle, Activity } from 'lucide-react';

const DataQualityDashboard = () => {
    const issues = [
        { type: 'low_response', message: 'DPI-501: Response rate < 20%', severity: 'critical' },
        { type: 'duplicate_prof', message: 'Prof "David Eaves" and "Eaves, David" resolved', severity: 'info' },
        { type: 'missing_eval', message: 'ML-202: 2023 Fall missing evaluations', severity: 'warning' },
        { type: 'parse_error', message: 'Row 452 in raw_extract.xlsx skip (invalid year)', severity: 'warning' },
    ];

    return (
        <div className="glass-panel p-6 space-y-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Activity className="text-primary" />
                    <h2 className="text-xl font-bold">Data Health Index</h2>
                </div>
                <div className="text-2xl font-mono text-green-400">94.2%</div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-[#1e1e1e] p-4 rounded-lg border border-gray-800">
                    <p className="text-[10px] text-gray-500 uppercase mb-1">Total Records</p>
                    <p className="text-2xl font-bold">1,248</p>
                </div>
                <div className="bg-[#1e1e1e] p-4 rounded-lg border border-gray-800">
                    <p className="text-[10px] text-gray-500 uppercase mb-1">Resolved Entities</p>
                    <p className="text-2xl font-bold">98%</p>
                </div>
                <div className="bg-[#1e1e1e] p-4 rounded-lg border border-gray-800">
                    <p className="text-[10px] text-gray-500 uppercase mb-1">Active Issues</p>
                    <p className="text-2xl font-bold text-amber-500">4</p>
                </div>
            </div>

            <div className="space-y-3">
                {issues.map((issue, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-[#111111] border border-gray-800 hover:border-gray-700 transition-colors">
                        <div className="flex items-center gap-3">
                            {issue.severity === 'critical' ? <AlertCircle className="text-red-500" size={18} /> :
                                issue.severity === 'warning' ? <HelpCircle className="text-amber-500" size={18} /> :
                                    <CheckCircle2 className="text-blue-500" size={18} />}
                            <span className="text-sm text-gray-300">{issue.message}</span>
                        </div>
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${issue.severity === 'critical' ? 'bg-red-500/10 text-red-500' :
                                issue.severity === 'warning' ? 'bg-amber-500/10 text-amber-500' :
                                    'bg-blue-500/10 text-blue-500'
                            }`}>
                            {issue.severity}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DataQualityDashboard;
