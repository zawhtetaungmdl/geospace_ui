'use client';

import React, { useState } from 'react';
import { ArrowLeft, Upload, Trash2, Edit2, X, Calendar } from 'lucide-react';
import ImageUpload from './dashboard/ImageUpload';

interface ServiceRequest {
    id: string;
    customerName: string;
    date: string;
    issue: string;
    roomNo: string;
    property: string;
    contactNo: string;
    description: string;
    image?: string;
}

interface PublicServiceRequestProps {
    onBack: () => void;
}

export default function PublicServiceRequest({ onBack }: PublicServiceRequestProps) {
    const [requests, setRequests] = useState<ServiceRequest[]>([]);
    const [showForm, setShowForm] = useState(true);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        customerName: '',
        date: '',
        issue: '',
        roomNo: '',
        property: '',
        contactNo: '',
        description: '',
        image: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newRequest: ServiceRequest = {
            id: `SR-${String(requests.length + 1).padStart(3, '0')}`,
            ...formData
        };
        setRequests([...requests, newRequest]);
        // Clear form
        setFormData({
            customerName: '',
            date: '',
            issue: '',
            roomNo: '',
            property: '',
            contactNo: '',
            description: '',
            image: ''
        });
        setShowForm(false);
    };

    const handleDelete = (id: string) => {
        setDeleteId(id);
        setShowDeleteConfirm(true);
    };

    const confirmDelete = () => {
        if (deleteId) {
            setRequests(requests.filter(req => req.id !== deleteId));
            setShowDeleteConfirm(false);
            setDeleteId(null);
        }
    };

    const handleEdit = (request: ServiceRequest) => {
        setSelectedRequest(request);
        setShowEditModal(true);
    };

    const saveEdit = () => {
        if (selectedRequest) {
            setRequests(requests.map(req =>
                req.id === selectedRequest.id ? selectedRequest : req
            ));
            setShowEditModal(false);
            setSelectedRequest(null);
        }
    };

    const updateEditField = (field: keyof ServiceRequest, value: string) => {
        if (selectedRequest) {
            setSelectedRequest({
                ...selectedRequest,
                [field]: value
            });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Top Navigation Bar */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={onBack}
                                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5 text-slate-600" />
                            </button>
                            <div>
                                <h1 className="text-2xl font-black tracking-tight text-slate-900">Service Requests</h1>
                                <p className="text-sm text-slate-500 mt-0.5">Submit and manage your service requests</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setShowForm(!showForm)}
                                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
                            >
                                {showForm ? 'View Requests' : 'New Request'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-8 py-8">
                {/* Form Section */}
                {showForm && (
                    <div className="bg-white rounded-xl border border-slate-200 p-8 mb-8 animate-fade-in">
                        <h2 className="text-xl font-bold text-slate-900 mb-6">Submit New Request</h2>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Customer Name</label>
                                    <input
                                        type="text"
                                        name="customerName"
                                        value={formData.customerName}
                                        onChange={handleInputChange}
                                        placeholder="Enter your name"
                                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Room No</label>
                                    <input
                                        type="text"
                                        name="roomNo"
                                        value={formData.roomNo}
                                        onChange={handleInputChange}
                                        placeholder="e.g., 101"
                                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Property</label>
                                    <input
                                        type="text"
                                        name="property"
                                        value={formData.property}
                                        onChange={handleInputChange}
                                        placeholder="Property name"
                                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Contact No</label>
                                    <input
                                        type="tel"
                                        name="contactNo"
                                        value={formData.contactNo}
                                        onChange={handleInputChange}
                                        placeholder="Phone number"
                                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Issue</label>
                                    <input
                                        type="text"
                                        name="issue"
                                        value={formData.issue}
                                        onChange={handleInputChange}
                                        placeholder="Brief issue description"
                                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows={4}
                                    placeholder="Detailed description of the issue..."
                                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                                    required
                                />
                            </div>

                            <div>
                                <ImageUpload
                                    label="Upload Image (Optional)"
                                    value={formData.image}
                                    onChange={(val) => setFormData(prev => ({ ...prev, image: val }))}
                                    id="public-request-image"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
                            >
                                Request Now
                            </button>
                        </form>
                    </div>
                )}

                {/* Requests Display */}
                {!showForm && requests.length > 0 && (
                    <div className="space-y-6 animate-fade-in">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-900">Your Requests ({requests.length})</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {requests.map((request) => (
                                <div key={request.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
                                    {request.image && (
                                        <div className="h-48 w-full relative group">
                                            <img
                                                src={request.image}
                                                alt="Request attachment"
                                                className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                        </div>
                                    )}
                                    <div className="p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{request.id}</span>
                                                <h3 className="text-lg font-bold text-slate-900 mt-1">{request.customerName}</h3>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(request)}
                                                    className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                                                >
                                                    <Edit2 className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(request.id)}
                                                    className="p-2 hover:bg-rose-50 rounded-lg transition-colors group"
                                                >
                                                    <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-rose-600" />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2 text-sm">
                                                <span className="text-slate-500">Room:</span>
                                                <span className="px-2.5 py-1 bg-blue-600 text-white text-xs font-medium rounded">{request.roomNo}</span>
                                            </div>
                                            <div className="text-sm">
                                                <span className="text-slate-500">Property:</span>
                                                <span className="text-slate-900 font-medium ml-2">{request.property}</span>
                                            </div>
                                            <div className="text-sm">
                                                <span className="text-slate-500">Issue:</span>
                                                <span className="text-slate-900 font-medium ml-2">{request.issue}</span>
                                            </div>
                                            <div className="text-sm">
                                                <span className="text-slate-500">Contact:</span>
                                                <span className="text-slate-900 font-medium ml-2">{request.contactNo}</span>
                                            </div>
                                            <div className="text-sm">
                                                <span className="text-slate-500">Date:</span>
                                                <span className="text-slate-900 font-medium ml-2">{request.date}</span>
                                            </div>
                                            <div className="pt-3 border-t border-slate-100">
                                                <p className="text-sm text-slate-600 line-clamp-3">{request.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {!showForm && requests.length === 0 && (
                    <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                        <p className="text-slate-500">No requests yet. Click "New Request" to submit one.</p>
                    </div>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-scale-in">
                        <div className="p-6">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Confirm Delete</h3>
                            <p className="text-slate-600 text-sm mb-6">Are you sure you want to delete this service request? This action cannot be undone.</p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowDeleteConfirm(false)}
                                    className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    className="flex-1 px-4 py-2.5 bg-rose-600 text-white rounded-lg text-sm font-medium hover:bg-rose-700 transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {showEditModal && selectedRequest && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl my-8 animate-scale-in">
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">Edit Request</h3>
                            <button onClick={() => setShowEditModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Customer Name</label>
                                    <input
                                        type="text"
                                        value={selectedRequest.customerName}
                                        onChange={(e) => updateEditField('customerName', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Date</label>
                                    <input
                                        type="date"
                                        value={selectedRequest.date}
                                        onChange={(e) => updateEditField('date', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Room No</label>
                                    <input
                                        type="text"
                                        value={selectedRequest.roomNo}
                                        onChange={(e) => updateEditField('roomNo', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Property</label>
                                    <input
                                        type="text"
                                        value={selectedRequest.property}
                                        onChange={(e) => updateEditField('property', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Contact No</label>
                                    <input
                                        type="tel"
                                        value={selectedRequest.contactNo}
                                        onChange={(e) => updateEditField('contactNo', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Issue</label>
                                    <input
                                        type="text"
                                        value={selectedRequest.issue}
                                        onChange={(e) => updateEditField('issue', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
                                <textarea
                                    rows={4}
                                    value={selectedRequest.description}
                                    onChange={(e) => updateEditField('description', e.target.value)}
                                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                />
                            </div>
                        </div>
                        <div className="p-5 border-t border-slate-200 flex gap-3">
                            <button
                                onClick={() => setShowEditModal(false)}
                                className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={saveEdit}
                                className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
