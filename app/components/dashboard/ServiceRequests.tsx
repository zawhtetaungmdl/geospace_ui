'use client';

import React, { useState } from 'react';
import { Plus, Search, Info, Clock, CheckCircle2, Wrench, Zap, Wind, Settings, Shield, X, Upload, ChevronDown, Trash2 } from 'lucide-react';
import ImageUpload from './ImageUpload';

interface ServiceRequest {
    id: string;
    unit: string;
    resident: string;
    category: string;
    categoryIcon: React.ReactNode;
    priority: 'High' | 'Medium' | 'Low';
    date: string;
    building: string;
    floor: string;
    status: 'New' | 'In Progress' | 'Resolved';
    requestImage?: string;
}

export default function ServiceRequests() {
    const [showNewRequestModal, setShowNewRequestModal] = useState(false);
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All Status');
    const [filterCategory, setFilterCategory] = useState('All Categories');
    const [filterBuilding, setFilterBuilding] = useState('All Buildings');
    const [filterFloor, setFilterFloor] = useState('All Floor');

    const [newRequestForm, setNewRequestForm] = useState({
        unit: '',
        resident: '',
        category: '',
        priority: 'Low' as ServiceRequest['priority'],
        description: '',
        image: ''
    });

    const [updateStatus, setUpdateStatus] = useState<ServiceRequest['status']>('New');
    const [updatePreviewUrl, setUpdatePreviewUrl] = useState<string>('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    const initialRequests: ServiceRequest[] = [
        { id: 'SR-001', unit: '101', resident: 'John Doe', category: 'Plumbing', categoryIcon: <Wrench className="w-4 h-4" />, priority: 'High', date: 'Jan 20, 2026', status: 'New', building: 'Building A', floor: '1st floor', requestImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400' },
        { id: 'SR-002', unit: '205', resident: 'Sarah Smith', category: 'Electrical', categoryIcon: <Zap className="w-4 h-4" />, priority: 'Medium', date: 'Jan 19, 2026', status: 'In Progress', building: 'Building A', floor: '1st floor', requestImage: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400' },
        { id: 'SR-003', unit: '304', resident: 'Mike Johnson', category: 'HVAC', categoryIcon: <Wind className="w-4 h-4" />, priority: 'High', date: 'Jan 18, 2026', status: 'In Progress', building: 'Building B', floor: '2nd floor' },
        { id: 'SR-004', unit: '102', resident: 'Emily Davis', category: 'General', categoryIcon: <Settings className="w-4 h-4" />, priority: 'Low', date: 'Jan 15, 2026', status: 'Resolved', building: 'Building B', floor: '2nd floor' },
        { id: 'SR-005', unit: '401', resident: 'Robert Wilson', category: 'Security', categoryIcon: <Shield className="w-4 h-4" />, priority: 'High', date: 'Jan 21, 2026', status: 'New', building: 'Building C', floor: '3rd floor' },
        { id: 'SR-006', unit: '203', resident: 'Lisa Brown', category: 'Plumbing', categoryIcon: <Wrench className="w-4 h-4" />, priority: 'Medium', date: 'Jan 14, 2026', status: 'Resolved', building: 'Building C', floor: '3rd floor' },
    ];

    const [requestList, setRequestList] = useState<ServiceRequest[]>(initialRequests);

    const filteredRequests = requestList.filter(request => {
        const matchesSearch = request.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.resident.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All Status' || request.status === filterStatus;
        const matchesCategory = filterCategory === 'All Categories' || request.category === filterCategory;
        const matchesBuilding = filterBuilding === 'All Buildings' || request.building === filterBuilding;
        const matchesFloor = filterFloor === 'All Floor' || request.floor === filterFloor;
        return matchesSearch && matchesStatus && matchesCategory && matchesBuilding && matchesFloor;
    });

    const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
    const displayedRequests = filteredRequests.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const stats = {
        new: requestList.filter(r => r.status === 'New').length,
        inProgress: requestList.filter(r => r.status === 'In Progress').length,
        resolved: requestList.filter(r => r.status === 'Resolved').length
    };

    const getPriorityStyle = (priority: string) => {
        switch (priority) {
            case 'High': return 'text-orange-500';
            case 'Medium': return 'text-yellow-500';
            case 'Low': return 'text-gray-400';
            default: return 'text-gray-400';
        }
    };

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'New': return 'bg-blue-50 text-blue-600';
            case 'In Progress': return 'bg-orange-50 text-orange-600';
            case 'Resolved': return 'bg-emerald-50 text-emerald-600';
            default: return 'bg-gray-50 text-gray-600';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'New': return <Info className="w-3 h-3" />;
            case 'In Progress': return <Clock className="w-3 h-3" />;
            case 'Resolved': return <CheckCircle2 className="w-3 h-3" />;
            default: return null;
        }
    };

    const handleUpdate = (request: ServiceRequest) => {
        setSelectedRequest(request);
        setUpdateStatus(request.status);
        setUpdatePreviewUrl(request.requestImage || `https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400&u=${request.id}`);
        setShowUpdateModal(true);
    };

    const handleCreateRequest = () => {
        const categories = {
            'Plumbing': <Wrench className="w-4 h-4" />,
            'Electrical': <Zap className="w-4 h-4" />,
            'HVAC': <Wind className="w-4 h-4" />,
            'General': <Settings className="w-4 h-4" />,
            'Security': <Shield className="w-4 h-4" />
        };

        const newReq: ServiceRequest = {
            id: `SR-00${requestList.length + 1}`,
            unit: newRequestForm.unit,
            resident: newRequestForm.resident,
            category: newRequestForm.category || 'General',
            categoryIcon: categories[newRequestForm.category as keyof typeof categories] || <Settings className="w-4 h-4" />,
            priority: newRequestForm.priority,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            status: 'New',
            building: 'Building A', // Default or could be added to form
            floor: '1st floor' // Default or could be added to form
        };

        setRequestList([newReq, ...requestList]);
        setShowNewRequestModal(false);
        setNewRequestForm({ unit: '', resident: '', category: '', priority: 'Low', description: '', image: '' });
    };

    const handleImageChange = (url: string) => {
        setNewRequestForm({ ...newRequestForm, image: url });
    };

    const handleUpdateImageChange = (url: string) => {
        setUpdatePreviewUrl(url);
    };

    const handleUpdateStatus = () => {
        if (!selectedRequest) return;

        const updatedList = requestList.map(req =>
            req.id === selectedRequest.id ? { ...req, status: updateStatus, requestImage: updatePreviewUrl } : req
        );

        setRequestList(updatedList);
        setShowUpdateModal(false);
        setSelectedRequest(null);
    };

    const handleDeleteRequest = () => {
        if (!selectedRequest) return;
        setRequestList(requestList.filter(req => req.id !== selectedRequest.id));
        setShowUpdateModal(false);
        setSelectedRequest(null);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Service Requests</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage maintenance and service requests</p>
                </div>
                <button
                    onClick={() => setShowNewRequestModal(true)}
                    className="px-5 py-2.5 bg-emerald-500 text-white rounded-lg font-medium text-sm hover:bg-emerald-600 transition-colors flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    <span>New Request</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Info className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">New Requests</p>
                        <p className="text-2xl font-bold text-slate-900">{stats.new}</p>
                    </div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <Clock className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">In Progress</p>
                        <p className="text-2xl font-bold text-slate-900">{stats.inProgress}</p>
                    </div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Resolved</p>
                        <p className="text-2xl font-bold text-slate-900">{stats.resolved}</p>
                    </div>
                </div>
            </div>

            {/* Main Card with Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                {/* Filters */}
                <div className="p-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by unit or resident..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="relative">
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="appearance-none px-4 py-2.5 pr-10 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            >
                                <option>All Status</option>
                                <option>New</option>
                                <option>In Progress</option>
                                <option>Resolved</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        </div>
                        <div className="relative">
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="appearance-none px-4 py-2.5 pr-10 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            >
                                <option>All Categories</option>
                                <option>Plumbing</option>
                                <option>Electrical</option>
                                <option>HVAC</option>
                                <option>General</option>
                                <option>Security</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        </div>
                        <div className="relative">
                            <select
                                value={filterBuilding}
                                onChange={(e) => setFilterBuilding(e.target.value)}
                                className="appearance-none px-4 py-2.5 pr-10 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            >
                                <option>All Buildings</option>
                                <option>Building A</option>
                                <option>Building B</option>
                                <option>Building C</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        </div>
                        <div className="relative">
                            <select
                                value={filterFloor}
                                onChange={(e) => setFilterFloor(e.target.value)}
                                className="appearance-none px-4 py-2.5 pr-10 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                            >
                                <option>All Floor</option>
                                <option>1st floor</option>
                                <option>2nd floor</option>
                                <option>3rd floor</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">ID</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Unit</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Resident</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Category</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Priority</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Date</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Status</th>
                                <th className="text-right py-4 px-5 text-xs font-medium text-slate-400 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {displayedRequests.map((request) => (
                                <tr key={request.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-5 text-sm text-blue-600 font-medium">{request.id}</td>
                                    <td className="py-4 px-5">
                                        <span className="px-2.5 py-1 bg-blue-600 text-white text-xs font-medium rounded">{request.unit}</span>
                                    </td>
                                    <td className="py-4 px-5 text-sm text-slate-900">{request.resident}</td>
                                    <td className="py-4 px-5">
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <span className="text-slate-400">{request.categoryIcon}</span>
                                            {request.category}
                                        </div>
                                    </td>
                                    <td className="py-4 px-5">
                                        <span className={`text-sm font-medium ${getPriorityStyle(request.priority)}`}>
                                            {request.priority}
                                        </span>
                                    </td>
                                    <td className="py-4 px-5 text-sm text-slate-600">{request.date}</td>
                                    <td className="py-4 px-5">
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full ${getStatusStyle(request.status)}`}>
                                            {getStatusIcon(request.status)}
                                            {request.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-5 text-right">
                                        <button
                                            onClick={() => handleUpdate(request)}
                                            className="px-4 py-1.5 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors"
                                        >
                                            Update
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-5 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
                    <p className="text-sm text-slate-500 font-medium">
                        Showing <span className="text-slate-900">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-slate-900">{Math.min(currentPage * itemsPerPage, filteredRequests.length)}</span> of <span className="text-slate-900">{filteredRequests.length}</span> requests
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`px-4 py-2 text-sm font-bold rounded-xl border transition-all ${currentPage === 1 ? 'text-slate-300 border-slate-100 cursor-not-allowed' : 'text-slate-600 bg-white border-slate-200 hover:border-blue-500 hover:text-blue-600 shadow-sm'}`}
                        >
                            Previous
                        </button>
                        <div className="flex items-center gap-1">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => handlePageChange(i + 1)}
                                    className={`w-10 h-10 rounded-xl text-sm font-black transition-all ${currentPage === i + 1 ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-white hover:text-slate-900'}`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className={`px-4 py-2 text-sm font-bold rounded-xl border transition-all ${currentPage === totalPages || totalPages === 0 ? 'text-slate-300 border-slate-100 cursor-not-allowed' : 'text-slate-600 bg-white border-slate-200 hover:border-blue-500 hover:text-blue-600 shadow-sm'}`}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* New Request Modal */}
            {showNewRequestModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-scale-in">
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">New Service Request</h3>
                            <button onClick={() => setShowNewRequestModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Unit</label>
                                    <input
                                        type="text"
                                        value={newRequestForm.unit}
                                        onChange={(e) => setNewRequestForm({ ...newRequestForm, unit: e.target.value })}
                                        placeholder="e.g., 101"
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Resident Name</label>
                                    <input
                                        type="text"
                                        value={newRequestForm.resident}
                                        onChange={(e) => setNewRequestForm({ ...newRequestForm, resident: e.target.value })}
                                        placeholder="Enter name"
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
                                    <select
                                        value={newRequestForm.category}
                                        onChange={(e) => setNewRequestForm({ ...newRequestForm, category: e.target.value })}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select category</option>
                                        <option>Plumbing</option>
                                        <option>Electrical</option>
                                        <option>HVAC</option>
                                        <option>General</option>
                                        <option>Security</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Priority</label>
                                    <select
                                        value={newRequestForm.priority}
                                        onChange={(e) => setNewRequestForm({ ...newRequestForm, priority: e.target.value as ServiceRequest['priority'] })}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="High">High</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Low">Low</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
                                <textarea
                                    rows={3}
                                    value={newRequestForm.description}
                                    onChange={(e) => setNewRequestForm({ ...newRequestForm, description: e.target.value })}
                                    placeholder="Describe the issue..."
                                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                />
                            </div>
                            <div>
                                <ImageUpload
                                    label="Image (Optional)"
                                    value={newRequestForm.image}
                                    onChange={handleImageChange}
                                    id="service-image-add"
                                />
                            </div>
                        </div>
                        <div className="p-5 border-t border-slate-200 flex gap-3">
                            <button onClick={() => setShowNewRequestModal(false)} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                                Cancel
                            </button>
                            <button onClick={handleCreateRequest} className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                Create Request
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Update Status Modal */}
            {showUpdateModal && selectedRequest && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm animate-scale-in">
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">Update Status</h3>
                            <button onClick={() => setShowUpdateModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div>
                                <ImageUpload
                                    label="Request Image"
                                    value={updatePreviewUrl}
                                    onChange={handleUpdateImageChange}
                                    id="service-image-update"
                                />
                            </div>
                            <div className="bg-slate-50 rounded-lg p-3">
                                <p className="text-sm text-slate-500">Request ID</p>
                                <p className="text-sm font-medium text-slate-900">{selectedRequest.id}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">New Status</label>
                                <select
                                    value={updateStatus}
                                    onChange={(e) => setUpdateStatus(e.target.value as ServiceRequest['status'])}
                                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option>New</option>
                                    <option>In Progress</option>
                                    <option>Resolved</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Notes (Optional)</label>
                                <textarea rows={3} placeholder="Add notes..." className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                            </div>
                        </div>
                        <div className="p-5 border-t border-slate-200 flex flex-col gap-3">
                            <div className="flex gap-3">
                                <button onClick={() => setShowUpdateModal(false)} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                                    Cancel
                                </button>
                                <button onClick={handleUpdateStatus} className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                    Update
                                </button>
                            </div>
                            <button
                                onClick={handleDeleteRequest}
                                className="w-full px-4 py-2.5 bg-rose-50 text-rose-600 rounded-lg text-sm font-bold hover:bg-rose-100 transition-colors flex items-center justify-center gap-2 border border-rose-100"
                            >
                                <Trash2 className="w-4 h-4" />
                                <span>Delete Request</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
