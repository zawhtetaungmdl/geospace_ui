'use client';

import React, { useState } from 'react';
import { Search, X, Upload, Plus, Pencil, Trash2, Filter, Package, ChevronRight, Calendar, User, Building } from 'lucide-react';
import ImageUpload from './ImageUpload';

export default function ParcelManagement() {
    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [selectedParcel, setSelectedParcel] = useState<any>(null);
    const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
    const [parcelForm, setParcelForm] = useState({
        name: '',
        date: '',
        roomNumber: '',
        parcelNumber: '',
        status: '',
        image: ''
    });

    const [parcelList, setParcelList] = useState([
        { resident: 'Robert Fox', room: '101', tracking: '1ZALAZA123456789', received: '2026-01-20', status: 'Received', building: 'Building A' },
        { resident: 'Sarah Wilson', room: '205', tracking: '2XBLBXB987654321', received: '2026-01-22', status: 'Received', building: 'Building B' },
        { resident: 'John Doe', room: '310', tracking: '3CCMCXC456123789', received: '2026-01-23', status: 'PICKUP', building: 'Building C' },
        { resident: 'Emily Davis', room: '402', tracking: '4DDMDXD321654987', received: '2026-01-25', status: 'Received', building: 'Building D' },
        { resident: 'Michael Brown', room: '105', tracking: '5EEME XE789456123', received: '2026-01-26', status: 'Received', building: 'Building A' },
    ]);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const [searchTerm, setSearchTerm] = useState('');
    const [filterDate, setFilterDate] = useState('');
    const [filterBuilding, setFilterBuilding] = useState('All Buildings');
    const [filterStatus, setFilterStatus] = useState('All Status');

    const filteredParcels = parcelList.filter(parcel => {
        const matchesSearch = parcel.resident.toLowerCase().includes(searchTerm.toLowerCase()) ||
            parcel.tracking.toLowerCase().includes(searchTerm.toLowerCase()) ||
            parcel.room.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesDate = !filterDate || parcel.received === filterDate;
        const matchesBuilding = filterBuilding === 'All Buildings' || parcel.building === filterBuilding;
        const matchesStatus = filterStatus === 'All Status' || parcel.status === filterStatus;

        return matchesSearch && matchesDate && matchesBuilding && matchesStatus;
    });

    const totalPages = Math.ceil(filteredParcels.length / itemsPerPage);
    const displayedParcels = filteredParcels.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handleImageUpload = (url: string) => {
        setParcelForm({ ...parcelForm, image: url });
    };

    const handleSave = () => {
        if (!parcelForm.name || !parcelForm.roomNumber || !parcelForm.parcelNumber) return;

        const newParcel = {
            resident: parcelForm.name,
            room: parcelForm.roomNumber,
            tracking: parcelForm.parcelNumber,
            received: parcelForm.date || new Date().toISOString().split('T')[0],
            status: parcelForm.status || 'Received',
            building: 'Building A' // Default building
        };

        setParcelList([newParcel, ...parcelList]);
        setShowModal(false);
        setParcelForm({
            name: '',
            date: '',
            roomNumber: '',
            parcelNumber: '',
            status: '',
            image: ''
        });
    };

    const handleEdit = (parcel: any, index: number) => {
        setSelectedParcel({ ...parcel, index });
        setShowEditModal(true);
    };

    const handleDelete = (index: number) => {
        setDeleteIndex(index);
        setShowDeleteConfirm(true);
    };

    const confirmDelete = () => {
        if (deleteIndex !== null) {
            const newList = [...parcelList];
            newList.splice(deleteIndex, 1);
            setParcelList(newList);
        }
        setShowDeleteConfirm(false);
        setDeleteIndex(null);
    };

    const saveEdit = () => {
        if (selectedParcel && selectedParcel.index !== undefined) {
            const newList = [...parcelList];
            const { index, ...rest } = selectedParcel;
            newList[index] = rest;
            setParcelList(newList);
        }
        setShowEditModal(false);
        setSelectedParcel(null);
    };

    const updateEditField = (field: string, value: string) => {
        if (selectedParcel) {
            setSelectedParcel({
                ...selectedParcel,
                [field]: value
            });
        }
    };



    return (
        <div className="space-y-6">
            {/* Header / Stats Overlay */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-xl font-bold text-slate-900">Parcel Tracking</h2>
                    <p className="text-sm text-slate-500">Monitor and manage all incoming resident deliveries</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-all flex items-center gap-2 shadow-sm hover:shadow-md active:scale-95"
                >
                    <Plus className="w-4 h-4" />
                    <span>Log New Parcel</span>
                </button>
            </div>

            {/* Filters Section */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Search */}
                    <div className="flex-1">
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Search Resident</label>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Start typing resident name..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                />
                            </div>

                        </div>
                    </div>

                    {/* Filter Group */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:w-3/5">
                        <div>
                            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Arrival Date</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="date"
                                    value={filterDate}
                                    onChange={(e) => setFilterDate(e.target.value)}
                                    className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Building</label>
                            <div className="relative">
                                <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <select
                                    value={filterBuilding}
                                    onChange={(e) => setFilterBuilding(e.target.value)}
                                    className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none appearance-none cursor-pointer"
                                >
                                    <option>All Buildings</option>
                                    <option>Building A</option>
                                    <option>Building B</option>
                                    <option>Building C</option>
                                </select>
                                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Status</label>
                            <div className="relative">
                                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <select
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className="w-full pl-10 pr-3 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none appearance-none cursor-pointer"
                                >
                                    <option>All Status</option>
                                    <option>Received</option>
                                    <option>PICKUP</option>
                                </select>
                                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Resident Details</th>
                                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Location</th>
                                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Tracking Number</th>
                                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Arrival Info</th>
                                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="py-4 px-6 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {displayedParcels.map((parcel, idx) => (
                                <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                                                {parcel.resident.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-slate-900">{parcel.resident}</div>
                                                <div className="text-xs text-slate-500">Regular Resident</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium text-slate-700">{parcel.building}</span>
                                            <span className="text-xs text-slate-500">Unit: {parcel.room}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2">
                                            <Package className="w-4 h-4 text-slate-400" />
                                            <span className="text-sm font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded uppercase">{parcel.tracking}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-slate-600 font-medium">
                                        {new Date(parcel.received).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${parcel.status === 'Received'
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : 'bg-orange-100 text-orange-700'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${parcel.status === 'Received' ? 'bg-emerald-500' : 'bg-orange-500'
                                                }`} />
                                            {parcel.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <div className="flex justify-end gap-1">
                                            <button
                                                onClick={() => handleEdit(parcel, idx)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(idx)}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-5 border-t border-slate-100 flex items-center justify-between bg-slate-50/30">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                        Showing <span className="text-slate-900">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-slate-900">{Math.min(currentPage * itemsPerPage, filteredParcels.length)}</span> of <span className="text-slate-900">{filteredParcels.length}</span> units
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-xl border transition-all ${currentPage === 1 ? 'text-slate-300 border-slate-100 cursor-not-allowed' : 'text-slate-700 bg-white border-slate-200 hover:border-blue-400 hover:text-blue-600'}`}
                        >
                            Prev
                        </button>
                        <div className="flex items-center gap-1">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => handlePageChange(i + 1)}
                                    className={`w-9 h-9 rounded-xl text-xs font-black transition-all ${currentPage === i + 1 ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-400 hover:bg-white hover:text-slate-900'}`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages || totalPages === 0}
                            className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-xl border transition-all ${currentPage === totalPages || totalPages === 0 ? 'text-slate-300 border-slate-100 cursor-not-allowed' : 'text-slate-700 bg-white border-slate-200 hover:border-blue-400 hover:text-blue-600'}`}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* Log New Parcel Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col animate-scale-in border border-slate-200">
                        {/* Modal Header */}
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">Log New Parcel</h2>
                                <p className="text-xs text-slate-500 mt-0.5">Enter details of the received package</p>
                            </div>
                            <button
                                onClick={() => setShowModal(false)}
                                className="p-2 hover:bg-slate-200 rounded-lg transition-colors bg-slate-100"
                            >
                                <X className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 space-y-5 overflow-y-auto">
                            {/* Resident Selection */}
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Resident Search</label>
                                <div className="relative">
                                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        value={parcelForm.name}
                                        onChange={(e) => setParcelForm({ ...parcelForm, name: e.target.value })}
                                        placeholder="Type resident name..."
                                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Arrival Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="date"
                                            value={parcelForm.date}
                                            onChange={(e) => setParcelForm({ ...parcelForm, date: e.target.value })}
                                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Room / Unit</label>
                                    <input
                                        type="text"
                                        value={parcelForm.roomNumber}
                                        onChange={(e) => setParcelForm({ ...parcelForm, roomNumber: e.target.value })}
                                        placeholder="e.g. 402"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Tracking ID</label>
                                    <input
                                        type="text"
                                        value={parcelForm.parcelNumber}
                                        onChange={(e) => setParcelForm({ ...parcelForm, parcelNumber: e.target.value })}
                                        placeholder="1Z XXXXX..."
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Initial Status</label>
                                    <select
                                        value={parcelForm.status}
                                        onChange={(e) => setParcelForm({ ...parcelForm, status: e.target.value })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="">Select Status</option>
                                        <option value="Received">Received</option>
                                        <option value="PICKUP">Pick up</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <ImageUpload
                                    label="Package Proof (Optional)"
                                    value={parcelForm.image}
                                    onChange={handleImageUpload}
                                    id="parcel-image-add"
                                />
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-6 border-t border-slate-100 flex gap-3 bg-slate-50/50">
                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 px-4 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all active:scale-[0.98]"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-[0.98]"
                            >
                                Confirm Log
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-scale-in">
                        <div className="p-6">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Confirm Delete</h3>
                            <p className="text-slate-600 text-sm mb-6">Are you sure you want to delete this parcel record? This action cannot be undone.</p>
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
            {showEditModal && selectedParcel && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl my-8 animate-scale-in">
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">Edit Parcel</h3>
                            <button onClick={() => setShowEditModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Resident Name</label>
                                    <input
                                        type="text"
                                        value={selectedParcel.resident}
                                        onChange={(e) => updateEditField('resident', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Room Number</label>
                                    <input
                                        type="text"
                                        value={selectedParcel.room}
                                        onChange={(e) => updateEditField('room', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Building</label>
                                    <input
                                        type="text"
                                        value={selectedParcel.building}
                                        onChange={(e) => updateEditField('building', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Tracking Number</label>
                                    <input
                                        type="text"
                                        value={selectedParcel.tracking}
                                        onChange={(e) => updateEditField('tracking', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Received Date</label>
                                    <input
                                        type="date"
                                        value={selectedParcel.received}
                                        onChange={(e) => updateEditField('received', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Status</label>
                                    <select
                                        value={selectedParcel.status}
                                        onChange={(e) => updateEditField('status', e.target.value)}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="Received">Received</option>
                                        <option value="PICKUP">PICKUP</option>
                                    </select>
                                </div>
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
