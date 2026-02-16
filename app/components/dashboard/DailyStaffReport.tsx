'use client';

import React, { useState, useMemo } from 'react';
import { Wrench, Calendar, ChevronRight, CheckCircle2, Plus, AlertCircle } from 'lucide-react';

interface DailyStaffReportProps {
    onShowAll?: () => void;
}

export default function DailyStaffReport({ onShowAll }: DailyStaffReportProps) {
    const [statusFilter, setStatusFilter] = useState('All');
    const [dateFilter, setDateFilter] = useState('');

    const reports = [
        {
            id: '#1024',
            date: 'Oct 26, 2025',
            issues: ['Leaky faucet', 'Main door lock'],
            description: 'Both issues were addressed. Replaced the washer in the faucet and tightened the screws on the door lock. Tested both and they are working correctly.',
            status: 'COMPLETED',
            image: '/images/faucet.png'
        },
        {
            id: '#1023',
            date: 'Oct 25, 2025',
            issues: ['Hallway Light flickering', 'HVAC Filter'],
            description: 'Replaced LED bulb in the North hallway. Checked HVAC filter on the 4th floor, unit is running efficiently after cleanup.',
            status: 'PENDING',
            image: '/images/light.png'
        },
        {
            id: '#1022',
            date: 'Oct 24, 2025',
            issues: ['Pool gate latch repair'],
            description: 'Secured the pool area gate latch which was not catching properly. Safety hazard resolved.',
            status: 'COMPLETED',
            image: '/images/gate.png'
        }
    ];

    const filteredReports = useMemo(() => {
        return reports.filter(report => {
            const statusMatch = statusFilter === 'All' || report.status === statusFilter.toUpperCase();

            let dateMatch = true;
            if (dateFilter) {
                const reportDate = new Date(report.date);
                if (!isNaN(reportDate.getTime())) {
                    const year = reportDate.getFullYear();
                    const month = String(reportDate.getMonth() + 1).padStart(2, '0');
                    const day = String(reportDate.getDate()).padStart(2, '0');
                    const reportFormattedDate = `${year}-${month}-${day}`;
                    dateMatch = reportFormattedDate === dateFilter;
                }
            }

            return statusMatch && dateMatch;
        });
    }, [statusFilter, dateFilter]);

    return (
        <div className="space-y-6">
            {/* Header / Filters */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex flex-wrap gap-3">
                    <div className="relative group">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <CheckCircle2 className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                        </div>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="pl-10 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none cursor-pointer hover:border-slate-300 transition-all"
                        >
                            <option value="All">All Status</option>
                            <option value="Completed">Completed</option>
                            <option value="Pending">Pending</option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <ChevronRight className="w-4 h-4 text-slate-400 rotate-90" />
                        </div>
                    </div>

                    <div className="relative group">
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                            <Calendar className="w-4 h-4 text-slate-400 group-hover:text-amber-500 transition-colors" />
                        </div>
                        <input
                            type="date"
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer hover:border-slate-300 transition-all"
                        />
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Log Activity</span>
                    </button>
                    {onShowAll && (
                        <button
                            onClick={onShowAll}
                            className="px-6 py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-semibold hover:bg-emerald-600 transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center gap-2"
                        >
                            <span>Historical Data</span>
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Report Cards */}
            <div className="grid grid-cols-1 gap-4">
                {filteredReports.length > 0 ? (
                    filteredReports.map((report, idx) => (
                        <div
                            key={idx}
                            className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300"
                        >
                            <div className="flex flex-col md:flex-row gap-6">
                                {/* Photo Container */}
                                <div className="relative flex-shrink-0">
                                    <div className="w-full md:w-32 h-44 md:h-32 rounded-xl overflow-hidden border border-slate-100 shadow-inner bg-slate-50">
                                        <img
                                            src={report.image}
                                            alt={report.issues[0]}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="absolute -top-2 -left-2 bg-white p-1.5 rounded-lg shadow-sm border border-slate-100">
                                        <Wrench className="w-4 h-4 text-blue-500" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0 flex flex-col justify-between">
                                    <div>
                                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                                            <div className="flex items-center gap-3">
                                                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                                                    Report {report.id}
                                                </span>
                                                <div className="flex items-center text-slate-400 text-sm">
                                                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                                                    <span>{report.date}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${report.status === 'COMPLETED'
                                                    ? 'bg-emerald-100 text-emerald-700'
                                                    : 'bg-orange-100 text-orange-700'
                                                    }`}>
                                                    {report.status === 'COMPLETED' ? (
                                                        <CheckCircle2 className="w-3 h-3 mr-1.5 text-emerald-500" />
                                                    ) : (
                                                        <AlertCircle className="w-3 h-3 mr-1.5 text-orange-500" />
                                                    )}
                                                    {report.status}
                                                </span>
                                            </div>
                                        </div>

                                        <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                                            {report.issues.join(' & ')}
                                        </h4>
                                        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 md:line-clamp-3">
                                            {report.description}
                                        </p>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <div className="flex -space-x-2">
                                            {[1, 2].map((_, i) => (
                                                <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                                                    {i === 0 ? 'JD' : 'SS'}
                                                </div>
                                            ))}
                                            <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                                                +1
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Calendar className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">No reports found</h3>
                        <p className="text-sm text-slate-500">Try adjusting your filters to find what you're looking for.</p>
                        <button
                            onClick={() => { setStatusFilter('All'); setDateFilter(''); }}
                            className="mt-6 text-sm font-bold text-blue-600 hover:text-blue-700"
                        >
                            Reset filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
