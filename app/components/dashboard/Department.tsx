'use client';

import React, { useState } from 'react';
import {
    Users,
    Search,
    Plus,
    Pencil,
    Trash2,
    X,
    Upload,
    Calendar,
    Mail,
    Phone,
    IdCard,
    UserCircle2
} from 'lucide-react';
import ImageUpload from './ImageUpload';

interface StaffMember {
    id: string;
    name: string;
    role: string;
    phoneNo: string;
    nationalId: string;
    gmail: string;
    avatarUrl?: string;
}

type ModalType = 'add' | 'edit' | null;

export default function Department() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeModal, setActiveModal] = useState<ModalType>(null);
    const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    const [staffForm, setStaffForm] = useState({
        name: '',
        phoneNo: '',
        nationalId: '',
        staffId: '',
        role: '',
        gmail: '',
        salary: '',
        image: null as File | null,
        previewUrl: ''
    });

    const [staffMembers, setStaffMembers] = useState<StaffMember[]>([
        { id: 'ST 006', name: 'Jane Cooper', role: 'Staff Manager', phoneNo: '081222656', nationalId: 'MJ15645465', gmail: 'abcdefi@gmail.com', avatarUrl: 'https://i.pravatar.cc/150?u=ST006' },
        { id: 'ST 007', name: 'Robert Fox', role: 'Technician', phoneNo: '081222657', nationalId: 'MJ15645466', gmail: 'robert@gmail.com', avatarUrl: 'https://i.pravatar.cc/150?u=ST007' },
        { id: 'ST 008', name: 'Cody Fisher', role: 'Security Guard', phoneNo: '081222658', nationalId: 'MJ15645467', gmail: 'cody@gmail.com', avatarUrl: 'https://i.pravatar.cc/150?u=ST008' },
        { id: 'ST 009', name: 'Esther Howard', role: 'Staff Manager', phoneNo: '081222659', nationalId: 'MJ15645468', gmail: 'esther@gmail.com', avatarUrl: 'https://i.pravatar.cc/150?u=ST009' },
        { id: 'ST 010', name: 'Jenny Wilson', role: 'Supervisor', phoneNo: '081222660', nationalId: 'MJ15645469', gmail: 'jenny@gmail.com', avatarUrl: 'https://i.pravatar.cc/150?u=ST010' },
    ]);

    const filteredStaff = staffMembers.filter(staff =>
        staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        staff.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalPages = Math.ceil(filteredStaff.length / itemsPerPage);
    const displayedStaff = filteredStaff.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handleImageUpload = (url: string) => {
        setStaffForm({ ...staffForm, previewUrl: url });
    };

    const openModal = (type: ModalType, staff?: StaffMember) => {
        setActiveModal(type);
        if (staff && type === 'edit') {
            setSelectedStaff(staff);
            setStaffForm({
                name: staff.name,
                phoneNo: staff.phoneNo,
                nationalId: staff.nationalId,
                staffId: staff.id,
                role: staff.role,
                gmail: staff.gmail,
                salary: '',
                image: null,
                previewUrl: staff.avatarUrl || `https://i.pravatar.cc/150?u=${staff.id}`
            });
        } else if (type === 'add') {
            setStaffForm({
                name: '',
                phoneNo: '',
                nationalId: '',
                staffId: '',
                role: '',
                gmail: '',
                salary: '',
                image: null,
                previewUrl: ''
            });
        }
    };

    const closeModal = () => {
        setActiveModal(null);
        setSelectedStaff(null);
        setStaffForm({ name: '', phoneNo: '', nationalId: '', staffId: '', role: '', gmail: '', salary: '', image: null, previewUrl: '' });
    };

    const handleSaveStaff = () => {
        if (!staffForm.name || !staffForm.staffId) return;

        const newStaff: StaffMember = {
            id: staffForm.staffId,
            name: staffForm.name,
            role: staffForm.role || 'Staff',
            phoneNo: staffForm.phoneNo,
            nationalId: staffForm.nationalId,
            gmail: staffForm.gmail,
            avatarUrl: staffForm.previewUrl
        };

        setStaffMembers([...staffMembers, newStaff]);
        closeModal();
    };

    const handleUpdateStaff = () => {
        if (!selectedStaff || !staffForm.name) return;

        const updatedMembers = staffMembers.map(staff => {
            if (staff.id === selectedStaff.id) {
                return {
                    ...staff,
                    id: staffForm.staffId,
                    name: staffForm.name,
                    role: staffForm.role,
                    phoneNo: staffForm.phoneNo,
                    nationalId: staffForm.nationalId,
                    gmail: staffForm.gmail,
                    avatarUrl: staffForm.previewUrl
                };
            }
            return staff;
        });

        setStaffMembers(updatedMembers);
        closeModal();
    };

    const handleDeleteClick = (staffId: string) => {
        setDeleteId(staffId);
        setShowDeleteConfirm(true);
    };

    const confirmDelete = () => {
        if (deleteId) {
            setStaffMembers(staffMembers.filter(s => s.id !== deleteId));
        }
        setShowDeleteConfirm(false);
        setDeleteId(null);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Department</h1>
                <p className="text-slate-500 text-sm mt-1">Manage your staff members and team</p>
            </div>

            {/* Main Card */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                {/* Title Section */}
                <div className="p-5 border-b border-slate-100">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900">All Staff Member List</h2>
                            <p className="text-sm text-slate-500">Manage your team members</p>
                        </div>
                    </div>

                    {/* Search and Actions */}
                    <div className="flex items-center gap-3">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by name"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <button
                            onClick={() => openModal('add')}
                            className="px-5 py-2.5 bg-slate-800 text-white rounded-lg font-medium text-sm hover:bg-slate-700 transition-colors flex items-center gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Add Staff</span>
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Staff ID</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Name</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Role</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Phone No</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">National ID</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-400 uppercase">Gmail</th>
                                <th className="text-right py-4 px-5 text-xs font-medium text-slate-400 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {displayedStaff.map((staff, index) => (
                                <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-5 text-sm text-slate-600">{staff.id}</td>
                                    <td className="py-4 px-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-100">
                                                <img
                                                    src={staff.avatarUrl || `https://i.pravatar.cc/150?u=${staff.id}`}
                                                    alt={staff.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <span className="text-sm font-medium text-slate-900">{staff.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-5 text-sm text-slate-600">{staff.role}</td>
                                    <td className="py-4 px-5 text-sm text-slate-600">{staff.phoneNo}</td>
                                    <td className="py-4 px-5 text-sm text-slate-600">{staff.nationalId}</td>
                                    <td className="py-4 px-5 text-sm text-slate-600">{staff.gmail}</td>
                                    <td className="py-4 px-5">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => openModal('edit', staff)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(staff.id)}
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
                <div className="p-5 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-sm text-slate-500 font-medium">
                        Showing <span className="text-slate-900">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-slate-900">{Math.min(currentPage * itemsPerPage, filteredStaff.length)}</span> of <span className="text-slate-900">{filteredStaff.length}</span> staff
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

            {/* Add New Staff Modal */}
            {activeModal === 'add' && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-scale-in">
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">Add New Staff Member</h3>
                            <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div className="flex justify-center pb-4">
                                <ImageUpload
                                    value={staffForm.previewUrl}
                                    onChange={handleImageUpload}
                                    id="staff-image-add"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Staff Name</label>
                                <input type="text" value={staffForm.name} onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })} placeholder="Enter name" className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone No</label>
                                    <input type="text" value={staffForm.phoneNo} onChange={(e) => setStaffForm({ ...staffForm, phoneNo: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">National ID</label>
                                    <input type="text" value={staffForm.nationalId} onChange={(e) => setStaffForm({ ...staffForm, nationalId: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Staff ID</label>
                                    <input type="text" value={staffForm.staffId} onChange={(e) => setStaffForm({ ...staffForm, staffId: e.target.value })} placeholder="e.g., ST 006" className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
                                    <select value={staffForm.role} onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                        <option value="">Select role</option>
                                        <option>Staff Manager</option>
                                        <option>Technician</option>
                                        <option>Security Guard</option>
                                        <option>Supervisor</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Gmail</label>
                                <input type="email" value={staffForm.gmail} onChange={(e) => setStaffForm({ ...staffForm, gmail: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                        </div>
                        <div className="p-5 border-t border-slate-200 flex gap-3">
                            <button onClick={closeModal} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                                Cancel
                            </button>
                            <button onClick={handleSaveStaff} className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                Add Staff
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Staff Modal */}
            {activeModal === 'edit' && selectedStaff && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-scale-in">
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">Edit Staff Member</h3>
                            <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div className="flex justify-center pb-4">
                                <ImageUpload
                                    value={staffForm.previewUrl}
                                    onChange={handleImageUpload}
                                    id="staff-image-edit"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Staff Name</label>
                                <input type="text" value={staffForm.name} onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone No</label>
                                    <input type="text" value={staffForm.phoneNo} onChange={(e) => setStaffForm({ ...staffForm, phoneNo: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">National ID</label>
                                    <input type="text" value={staffForm.nationalId} onChange={(e) => setStaffForm({ ...staffForm, nationalId: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Staff ID</label>
                                    <input type="text" value={staffForm.staffId} onChange={(e) => setStaffForm({ ...staffForm, staffId: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
                                    <select value={staffForm.role} onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                        <option value="">Select role</option>
                                        <option>Staff Manager</option>
                                        <option>Technician</option>
                                        <option>Security Guard</option>
                                        <option>Supervisor</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Gmail</label>
                                <input type="email" value={staffForm.gmail} onChange={(e) => setStaffForm({ ...staffForm, gmail: e.target.value })} className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                        </div>
                        <div className="p-5 border-t border-slate-200 flex gap-3">
                            <button onClick={closeModal} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                                Cancel
                            </button>
                            <button onClick={handleUpdateStaff} className="flex-1 px-4 py-2.5 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors">
                                Save Changes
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
                            <p className="text-slate-600 text-sm mb-6">Are you sure you want to delete this staff member? This action cannot be undone.</p>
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
        </div>
    );
}
