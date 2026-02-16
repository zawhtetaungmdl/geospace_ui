'use client';

import React, { useState, useMemo } from 'react';
import { ChevronRight, FileText, Calendar, User, ArrowLeft, CheckCircle2, Search, X, Plus, AlertCircle } from 'lucide-react';

interface AllStaffReportsProps {
    onBack?: () => void;
}

interface Report {
    id: string;
    date: string;
    staff: string;
    issues: string[];
    status: string;
    description: string;
}

export default function AllStaffReports({ onBack }: AllStaffReportsProps) {
    const [statusFilter, setStatusFilter] = useState('All');
    const [dateFilter, setDateFilter] = useState('');
    const [selectedReport, setSelectedReport] = useState<Report | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'view' | 'edit'>('view');

    const [reports, setReports] = useState<Report[]>([
        {
            id: '#1023',
            date: 'Oct 25, 2025',
            staff: 'John Doe',
            issues: ['Broken light', 'AC Filter'],
            status: 'Completed',
            description: 'Replaced bulb and cleaned filters.'
        },
        {
            id: '#1022',
            date: 'Oct 24, 2025',
            staff: 'Robert Fox',
            issues: ['Wall crack', 'Paint chip'],
            status: 'Completed',
            description: 'Filled cracks and touched up paint.'
        },
        {
            id: '#1021',
            date: 'Oct 23, 2025',
            staff: 'Cody Fisher',
            issues: ['Drain blockage'],
            status: 'Completed',
            description: 'Unclogged kitchen drain.'
        },
        {
            id: '#1020',
            date: 'Oct 22, 2025',
            staff: 'Jane Cooper',
            issues: ['Window latch'],
            status: 'Completed',
            description: 'Replaced broken window latch.'
        },
        {
            id: '#1019',
            date: 'Oct 21, 2025',
            staff: 'Robert Fox',
            issues: ['Elevator sensor'],
            status: 'Pending',
            description: 'Waiting for parts for the elevator sensor repair.'
        }
    ]);

    const handleAction = (report: Report, mode: 'view' | 'edit') => {
        setSelectedReport(report);
        setModalMode(mode);
        setIsModalOpen(true);
    };

    const handleSave = () => {
        if (selectedReport) {
            setReports(prev => prev.map(r => r.id === selectedReport.id ? selectedReport : r));
            setIsModalOpen(false);
        }
    };

    const filteredReports = useMemo(() => {
        return reports.filter(report => {
            const statusMatch = statusFilter === 'All' || report.status === statusFilter;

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
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <h2 className="text-xl font-black text-slate-900">Historical Staff Reports</h2>
                    </div>
                    <p className="text-sm text-slate-500 font-medium">Detailed archive of all maintenance activities and reports</p>
                </div>

                <div className="flex items-center gap-3">
                    {onBack && (
                        <button
                            onClick={onBack}
                            className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 text-xs font-black uppercase tracking-widest rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm active:scale-95"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back to Overview</span>
                        </button>
                    )}
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="relative group">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <CheckCircle2 className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-black text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none cursor-pointer hover:border-slate-300 transition-all uppercase tracking-widest"
                    >
                        <option value="All">All Status</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 rotate-90" />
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
                        className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-black text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer hover:border-slate-300 transition-all uppercase tracking-widest"
                    />
                </div>

                {(statusFilter !== 'All' || dateFilter !== '') && (
                    <button
                        onClick={() => { setStatusFilter('All'); setDateFilter(''); }}
                        className="text-xs font-bold text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-1.5"
                    >
                        <X className="w-3.5 h-3.5" />
                        Clear Filters
                    </button>
                )}
            </div>

            {/* Table Container */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    {filteredReports.length > 0 ? (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50 border-b border-slate-100">
                                    <th className="px-6 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">Report Reference</th>
                                    <th className="px-6 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">Activity Date</th>
                                    <th className="px-6 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">Assigned Staff</th>
                                    <th className="px-6 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">Tasks / Issues</th>
                                    <th className="px-6 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">Final Status</th>
                                    <th className="px-6 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredReports.map((report) => (
                                    <tr key={report.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
                                                    <FileText className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" />
                                                </div>
                                                <div>
                                                    <span className="text-sm font-black text-slate-900">{report.id}</span>
                                                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Maintenance</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center text-slate-600 text-sm font-semibold">
                                                <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                                                {report.date}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2">
                                                <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-600 border border-slate-200 uppercase">
                                                    {report.staff.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <span className="text-sm font-bold text-slate-700">{report.staff}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex flex-wrap gap-1.5">
                                                {report.issues.map((issue, i) => (
                                                    <span key={i} className="px-2 py-0.5 bg-slate-100/80 text-slate-500 text-[10px] font-black rounded-lg border border-slate-200 uppercase tracking-tight">
                                                        {issue}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`inline-flex items-center px-3 py-1 text-[10px] font-black rounded-xl border uppercase tracking-widest ${report.status === 'Completed'
                                                ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                                : 'bg-orange-50 text-orange-700 border-orange-100'
                                                }`}>
                                                {report.status === 'Completed' ? (
                                                    <CheckCircle2 className="w-3 h-3 mr-1.5 text-emerald-500" />
                                                ) : (
                                                    <AlertCircle className="w-3 h-3 mr-1.5 text-orange-500" />
                                                )}
                                                {report.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleAction(report, 'edit')}
                                                    className="px-3 py-1.5 bg-slate-50 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleAction(report, 'view')}
                                                    className="px-3 py-1.5 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-blue-100 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300"
                                                >
                                                    View
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="p-20 text-center">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="w-8 h-8 text-slate-200" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-1">No matching reports</h3>
                            <p className="text-sm text-slate-500 max-w-xs mx-auto">We couldn't find any reports matching your current filter criteria.</p>
                            <button
                                onClick={() => { setStatusFilter('All'); setDateFilter(''); }}
                                className="mt-6 px-6 py-2 bg-slate-900 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-95"
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* View/Edit Modal */}
            {isModalOpen && selectedReport && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
                    <div className="relative bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden animate-scale-in">
                        {/* Modal Header */}
                        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                            <div>
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                                    {modalMode === 'edit' ? 'Edit Report' : 'Report Details'}
                                </h3>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Reference: {selectedReport.id}</p>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-2 hover:bg-white rounded-xl transition-colors group"
                            >
                                <X className="w-5 h-5 text-slate-400 group-hover:text-rose-500" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <Calendar className="w-3 h-3" /> Date
                                    </label>
                                    <input
                                        type="text"
                                        disabled={modalMode === 'view'}
                                        value={selectedReport.date}
                                        onChange={(e) => setSelectedReport({ ...selectedReport, date: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all disabled:opacity-75 disabled:cursor-not-allowed"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <User className="w-3 h-3" /> Staff
                                    </label>
                                    <input
                                        type="text"
                                        disabled={modalMode === 'view'}
                                        value={selectedReport.staff}
                                        onChange={(e) => setSelectedReport({ ...selectedReport, staff: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all disabled:opacity-75 disabled:cursor-not-allowed"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <CheckCircle2 className="w-3 h-3" /> Final Status
                                </label>
                                <select
                                    disabled={modalMode === 'view'}
                                    value={selectedReport.status}
                                    onChange={(e) => setSelectedReport({ ...selectedReport, status: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all disabled:opacity-75 disabled:cursor-not-allowed appearance-none cursor-pointer"
                                >
                                    <option value="Completed">Completed</option>
                                    <option value="Pending">Pending</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <FileText className="w-3 h-3" /> tasks / issues
                                </label>
                                <input
                                    type="text"
                                    disabled={modalMode === 'view'}
                                    value={selectedReport.issues.join(', ')}
                                    onChange={(e) => setSelectedReport({ ...selectedReport, issues: e.target.value.split(',').map(s => s.trim()) })}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all disabled:opacity-75 disabled:cursor-not-allowed"
                                    placeholder="Use comma to separate issues"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    Description
                                </label>
                                <textarea
                                    disabled={modalMode === 'view'}
                                    rows={4}
                                    value={selectedReport.description}
                                    onChange={(e) => setSelectedReport({ ...selectedReport, description: e.target.value })}
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all disabled:opacity-75 disabled:cursor-not-allowed resize-none"
                                />
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-end gap-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-6 py-2.5 text-xs font-black text-slate-500 uppercase tracking-widest hover:text-slate-700 transition-colors"
                            >
                                {modalMode === 'view' ? 'Close' : 'Cancel'}
                            </button>
                            {modalMode === 'edit' && (
                                <button
                                    onClick={handleSave}
                                    className="px-8 py-2.5 bg-blue-600 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95 flex items-center gap-2"
                                >
                                    Save Changes
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
