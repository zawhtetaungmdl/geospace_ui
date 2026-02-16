'use client';

import React, { useState } from 'react';
import { Search, Plus, Upload, X } from 'lucide-react';
import ImageUpload from './ImageUpload';

type ModalType = 'new-payment' | 'confirm-payment' | 'delete-payment' | 'edit-payment' | null;
type PaymentStatus = 'Settled' | 'Overdue';

interface Payment {
    id: number;
    unit: string;
    resident: string;
    type: string;
    dueDate: string;
    amount: string;
    building: string;
    floor: string;
    status: PaymentStatus;
    daysInfo?: string;
    proofImage?: string;
}

export default function Payment() {
    const [activeModal, setActiveModal] = useState<ModalType>(null);
    const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All Status');
    const [filterBuilding, setFilterBuilding] = useState('All Buildings');
    const [filterFloor, setFilterFloor] = useState('All Floor');

    const [newPaymentForm, setNewPaymentForm] = useState({
        unitResident: '',
        type: 'Room Fee',
        dueDate: '2023-10-27',
        amount: '',
        status: 'Settled' as PaymentStatus,
        building: 'Building A',
        floor: '1st floor',
        proofImage: ''
    });

    const [editForm, setEditForm] = useState({
        amount: '',
        status: 'Settled' as PaymentStatus,
        dueDate: ''
    });

    // Sample payment data
    const payments: Payment[] = [
        { id: 101, unit: '00101', resident: 'John Doe', type: 'Room Fee', dueDate: 'Oct 25, 2023', amount: '$4500.00', status: 'Settled', building: 'Building A', floor: '1st floor', proofImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=500' },
        { id: 103, unit: '00103', resident: 'Sarah Smith', type: 'Room Fee', dueDate: 'Oct 26, 2023', amount: '$320.00', status: 'Overdue', daysInfo: '365 days late', building: 'Building A', floor: '1st floor' },
        { id: 104, unit: '00104', resident: 'Mike Johnson', type: 'Room Fee', dueDate: 'Oct 29, 2023', amount: '$4500.00', status: 'Overdue', daysInfo: '730 days late', building: 'Building B', floor: '2nd floor' },
        { id: 105, unit: '00105', resident: 'Emily Davis', type: 'Room Fee', dueDate: 'Oct 27, 2023', amount: '$1250.00', status: 'Settled', building: 'Building B', floor: '2nd floor', proofImage: 'https://images.unsplash.com/photo-1554224155-1697233f81e1?q=80&w=500' },
        { id: 106, unit: '00106', resident: 'Robert Wilson', type: 'Room Fee', dueDate: 'Nov 1, 2023', amount: '$10000.00', status: 'Overdue', daysInfo: '337 days late', building: 'Building C', floor: '3rd floor' },
    ];

    const [paymentList, setPaymentList] = useState<Payment[]>(payments);

    const filteredPayments = paymentList.filter(payment => {
        const matchesSearch = payment.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
            payment.resident.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All Status' || payment.status === filterStatus;
        const matchesBuilding = filterBuilding === 'All Buildings' || payment.building === filterBuilding;
        const matchesFloor = filterFloor === 'All Floor' || payment.floor === filterFloor;
        return matchesSearch && matchesStatus && matchesBuilding && matchesFloor;
    });



    const closeModal = () => {
        setActiveModal(null);
        setSelectedPayment(null);
    };

    const handleAddPayment = () => {
        const [unit, resident] = newPaymentForm.unitResident.split(' - ');
        const newPayment: Payment = {
            id: paymentList.length + 101,
            unit: unit || 'Unknown',
            resident: resident || 'Unknown',
            type: newPaymentForm.type,
            dueDate: new Date(newPaymentForm.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            amount: `$ ${newPaymentForm.amount}`,
            status: newPaymentForm.status,
            building: newPaymentForm.building,
            floor: newPaymentForm.floor,
            proofImage: newPaymentForm.proofImage
        };

        setPaymentList([...paymentList, newPayment]);
        closeModal();
    };

    const handleConfirmPaymentAction = () => {
        if (!selectedPayment) return;
        setPaymentList(paymentList.map(p =>
            p.id === selectedPayment.id ? { ...p, status: 'Settled' as PaymentStatus, daysInfo: undefined } : p
        ));
        closeModal();
    };

    const handleDeletePaymentAction = () => {
        if (!selectedPayment) return;
        setPaymentList(paymentList.filter(p => p.id !== selectedPayment.id));
        closeModal();
    };

    const handleEdit = (payment: Payment) => {
        setSelectedPayment(payment);

        let dateValue = '';
        try {
            const date = new Date(payment.dueDate);
            if (!isNaN(date.getTime())) {
                dateValue = date.toISOString().split('T')[0];
            }
        } catch (e) {
            dateValue = payment.dueDate;
        }

        setEditForm({
            amount: payment.amount.replace('$ ', '').replace('$', ''),
            status: payment.status,
            dueDate: dateValue
        });
        setActiveModal('edit-payment');
    };

    const handleUpdatePayment = () => {
        if (!selectedPayment) return;

        const formattedDate = editForm.dueDate.includes('-')
            ? new Date(editForm.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
            : editForm.dueDate;

        setPaymentList(paymentList.map(p =>
            p.id === selectedPayment.id
                ? { ...p, amount: `$ ${editForm.amount}`, status: editForm.status, dueDate: formattedDate }
                : p
        ));
        closeModal();
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Payment</h1>
                    <p className="text-slate-500 mt-1 text-sm">Manage resident payments and billing</p>
                </div>
                <button
                    onClick={() => setActiveModal('new-payment')}
                    className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    <span>New Payment</span>
                </button>
            </div>

            {/* Main Card */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                {/* Search and Filters */}
                <div className="p-4 border-b border-slate-100">
                    <div className="flex flex-col md:flex-row gap-3">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search unit or resident..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        >
                            <option>All Status</option>
                            <option>Settled</option>
                            <option>Overdue</option>
                        </select>
                        <select
                            value={filterBuilding}
                            onChange={(e) => setFilterBuilding(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        >
                            <option>All Buildings</option>
                            <option>Building A</option>
                            <option>Building B</option>
                            <option>Building C</option>
                        </select>
                        <select
                            value={filterFloor}
                            onChange={(e) => setFilterFloor(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                        >
                            <option>All Floor</option>
                            <option>1st floor</option>
                            <option>2nd floor</option>
                            <option>3rd floor</option>
                        </select>
                    </div>
                </div>

                {/* Payment Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wide">Unit</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wide">Resident</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wide">Type</th>
                                <th className="text-left py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wide">Due Date</th>
                                <th className="text-right py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wide">Amount</th>
                                <th className="text-center py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wide">Status</th>
                                <th className="text-center py-4 px-5 text-xs font-medium text-slate-500 uppercase tracking-wide">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredPayments.map((payment) => (
                                <tr key={payment.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-5">
                                        <span className="inline-block px-2.5 py-1 bg-blue-600 text-white rounded text-xs font-medium">
                                            {payment.unit}
                                        </span>
                                    </td>
                                    <td className="py-4 px-5">
                                        <p className="text-sm font-medium text-slate-900">{payment.resident}</p>
                                    </td>
                                    <td className="py-4 px-5">
                                        <span className="text-sm text-slate-600">{payment.type}</span>
                                    </td>
                                    <td className="py-4 px-5">
                                        <div>
                                            <p className="text-sm text-slate-900">{payment.dueDate}</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-5 text-right">
                                        <span className="text-sm font-semibold text-slate-900">{payment.amount}</span>
                                    </td>
                                    <td className="py-4 px-5 text-center">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${payment.status === 'Settled'
                                            ? 'bg-emerald-50 text-emerald-600'
                                            : 'bg-red-50 text-red-600'
                                            }`}>
                                            {payment.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-5">
                                        <div className="flex items-center justify-center">
                                            <button
                                                onClick={() => handleEdit(payment)}
                                                className="px-4 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-200 transition-colors border border-slate-200"
                                            >
                                                Manage
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* New Payment Modal */}
            {activeModal === 'new-payment' && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-scale-in">
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">New Payment</h3>
                            <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Unit / Resident</label>
                                <input
                                    type="text"
                                    value={newPaymentForm.unitResident}
                                    onChange={(e) => setNewPaymentForm({ ...newPaymentForm, unitResident: e.target.value })}
                                    placeholder="e.g., 101 - John Doe"
                                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Select a payment type</label>
                                <select
                                    value={newPaymentForm.type}
                                    onChange={(e) => setNewPaymentForm({ ...newPaymentForm, type: e.target.value })}
                                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option>Room Fee</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Due Date</label>
                                    <input
                                        type="date"
                                        value={newPaymentForm.dueDate}
                                        onChange={(e) => setNewPaymentForm({ ...newPaymentForm, dueDate: e.target.value })}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Amount</label>
                                    <input
                                        type="text"
                                        placeholder="$ 0.00"
                                        value={newPaymentForm.amount}
                                        onChange={(e) => setNewPaymentForm({ ...newPaymentForm, amount: e.target.value })}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Status</label>
                                <select
                                    value={newPaymentForm.status}
                                    onChange={(e) => setNewPaymentForm({ ...newPaymentForm, status: e.target.value as PaymentStatus })}
                                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="Settled">Settled</option>
                                    <option value="Overdue">Overdue</option>
                                </select>
                            </div>
                            <div>
                                <ImageUpload
                                    label="Proof Upload"
                                    value={newPaymentForm.proofImage}
                                    onChange={(val) => setNewPaymentForm({ ...newPaymentForm, proofImage: val })}
                                    id="payment-proof-add"
                                />
                            </div>
                        </div>
                        <div className="p-5 border-t border-slate-200 flex gap-3">
                            <button onClick={closeModal} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                                Cancel
                            </button>
                            <button onClick={handleAddPayment} className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                Add Payment
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Confirm Payment Modal */}
            {activeModal === 'confirm-payment' && selectedPayment && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm animate-scale-in">
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">Confirm Payment</h3>
                            <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-5">
                            <p className="text-sm text-slate-600 mb-5">Please review the payment details before confirming:</p>
                            <div className="space-y-3 bg-slate-50 rounded-lg p-4 mb-5">
                                <div className="flex justify-between">
                                    <span className="text-sm text-slate-500">Unit / Resident:</span>
                                    <span className="text-sm font-medium text-slate-900">{selectedPayment.unit} / {selectedPayment.resident}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-slate-500">Type:</span>
                                    <span className="text-sm font-medium text-slate-900">{selectedPayment.type}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-slate-500">Payment Method:</span>
                                    <span className="text-sm font-medium text-slate-900">Credit Card</span>
                                </div>
                                <div className="flex justify-between pt-3 border-t border-slate-200">
                                    <span className="text-sm font-medium text-slate-900">Total Amount:</span>
                                    <span className="text-lg font-bold text-blue-600">{selectedPayment.amount}</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-5 border-t border-slate-200 flex gap-3">
                            <button onClick={closeModal} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                                Cancel
                            </button>
                            <button onClick={handleConfirmPaymentAction} className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                Confirm Payment
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Payment Modal */}
            {activeModal === 'delete-payment' && selectedPayment && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm animate-scale-in">
                        <div className="p-5 border-b border-slate-200">
                            <h3 className="text-lg font-semibold text-slate-900">Delete Payment</h3>
                        </div>
                        <div className="p-5">
                            <p className="text-sm text-slate-600 mb-2">Are you sure you want to delete this payment?</p>
                            <p className="text-sm text-slate-900 font-medium">This action cannot be undone.</p>
                        </div>
                        <div className="p-5 border-t border-slate-200 flex gap-3">
                            <button onClick={closeModal} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                                Cancel
                            </button>
                            <button onClick={handleDeletePaymentAction} className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors">
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* Edit Payment Modal */}
            {activeModal === 'edit-payment' && selectedPayment && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-scale-in">
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">Manage Payment</h3>
                            <button onClick={closeModal} className="text-slate-400 hover:text-slate-600">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div className="bg-slate-50 rounded-lg p-3 mb-2">
                                <p className="text-xs text-slate-500 uppercase font-semibold">Resident info</p>
                                <p className="text-sm font-medium text-slate-900">{selectedPayment.unit} - {selectedPayment.resident}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Amount</label>
                                    <input
                                        type="text"
                                        value={editForm.amount}
                                        onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="relative">
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Status</label>
                                    <select
                                        value={editForm.status}
                                        onChange={(e) => setEditForm({ ...editForm, status: e.target.value as PaymentStatus })}
                                        className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="Settled">Settled</option>
                                        <option value="Overdue">Overdue</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Due Date</label>
                                <input
                                    type="date"
                                    value={editForm.dueDate}
                                    onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
                                    className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            {selectedPayment.proofImage && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Payment Receipt</label>
                                    <div className="relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                                        <img
                                            src={selectedPayment.proofImage}
                                            alt="Payment Receipt"
                                            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <button
                                                onClick={() => window.open(selectedPayment.proofImage, '_blank')}
                                                className="px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-lg text-xs font-bold border border-white/30 hover:bg-white/30 transition-all"
                                            >
                                                View Full Image
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {!selectedPayment.proofImage && (
                                <div className="p-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 text-center">
                                    <p className="text-xs text-slate-400 font-medium italic">No receipt image attached</p>
                                </div>
                            )}
                        </div>
                        <div className="p-5 border-t border-slate-200 flex flex-col gap-3">
                            <div className="flex gap-3">
                                <button onClick={closeModal} className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                                    Cancel
                                </button>
                                <button onClick={handleUpdatePayment} className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                    Save Changes
                                </button>
                            </div>
                            <button
                                onClick={() => setActiveModal('delete-payment')}
                                className="w-full px-4 py-2.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-lg text-sm font-semibold hover:bg-rose-100 transition-colors"
                            >
                                Delete Payment Record
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
