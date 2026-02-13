"use client";

import React from 'react';
import {
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    ZAxis,
    Tooltip,
    ResponsiveContainer,
    Cell,
    ReferenceArea
} from 'recharts';

interface CourseData {
    offering_id: number;
    course_code: string;
    title: string;
    professor_name: string;
    instructor_rating: number;
    workload: number;
    course_rating: number;
}

interface ScatterPlotProps {
    data: CourseData[];
}

const CourseScatterPlot: React.FC<ScatterPlotProps> = ({ data }) => {
    return (
        <div className="w-full h-[600px] glass-panel p-6">
            <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 40, left: 20 }}>
                    <XAxis
                        type="number"
                        dataKey="instructor_rating"
                        name="Instructor Rating"
                        unit=""
                        domain={[0, 100]}
                        label={{ value: 'Instructor Rating', position: 'bottom', fill: '#888' }}
                    />
                    <YAxis
                        type="number"
                        dataKey="workload"
                        name="Workload"
                        unit=""
                        domain={[0, 100]}
                        label={{ value: 'Workload Index', angle: -90, position: 'left', fill: '#888' }}
                    />
                    <ZAxis type="number" range={[64, 144]} />

                    {/* Quadrant Shading */}
                    <ReferenceArea x1={75} x2={100} y1={0} y2={50} fill="rgba(34, 197, 94, 0.1)" stroke="none" /> {/* Green Zone */}
                    <ReferenceArea x1={0} x2={50} y1={50} y2={100} fill="rgba(239, 68, 68, 0.1)" stroke="none" /> {/* Red Zone */}

                    <Tooltip
                        cursor={{ strokeDasharray: '3 3' }}
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                const item = payload[0].payload as CourseData;
                                return (
                                    <div className="glass-panel p-3 border-none shadow-xl">
                                        <p className="font-bold text-primary">{item.course_code}: {item.title}</p>
                                        <p className="text-sm text-gray-400">Prof: {item.professor_name}</p>
                                        <div className="mt-2 space-y-1">
                                            <p className="text-xs">Rating: <span className="text-green-400 font-mono">{item.instructor_rating?.toFixed(1)}</span></p>
                                            <p className="text-xs">Workload: <span className="text-amber-400 font-mono">{item.workload?.toFixed(1)}</span></p>
                                        </div>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />

                    <Scatter name="Courses" data={data}>
                        {data.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={entry.instructor_rating > 75 && entry.workload < 50 ? '#22c55e' : entry.instructor_rating < 50 && entry.workload > 50 ? '#ef4444' : '#4a90e2'}
                                className="hover:opacity-80 transition-opacity cursor-pointer"
                            />
                        ))}
                    </Scatter>
                </ScatterChart>
            </ResponsiveContainer>
        </div>
    );
};

export default CourseScatterPlot;
