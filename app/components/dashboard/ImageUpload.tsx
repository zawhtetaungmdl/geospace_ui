'use client';

import { Upload, X, Edit2, Trash2 } from 'lucide-react';
import { useRef } from 'react';

interface ImageUploadProps {
    value?: string;
    onChange: (value: string) => void;
    label?: string;
    className?: string;
    id?: string;
}

export default function ImageUpload({ value, onChange, label, className = "", id = "image-upload" }: ImageUploadProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onChange(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className={`space-y-3 ${className}`}>
            {label && <label className="block text-sm font-semibold text-slate-700">{label}</label>}

            <div className="flex flex-wrap gap-4 items-start">
                {/* Upload Trigger - Hidden when image exists on mobile, but let's keep it consistent */}
                <div
                    onClick={handleClick}
                    className={`relative w-28 h-28 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-all bg-slate-50/30 overflow-hidden ${value ? 'hidden sm:flex' : 'flex'}`}
                >
                    <Upload className="w-5 h-5 text-slate-400" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center px-2">Upload</span>
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                </div>

                {/* Preview Card */}
                {value && (
                    <div className="relative w-28 h-28 rounded-xl group border border-slate-200 bg-white p-1 shadow-sm overflow-hidden animate-scale-in">
                        <div className="w-full h-full rounded-lg overflow-hidden relative">
                            <img
                                src={value}
                                alt="Preview"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleClick}
                                    className="p-1.5 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/30 transition-colors shadow-lg"
                                    title="Change"
                                >
                                    <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => onChange('')}
                                    className="p-1.5 bg-rose-500/80 backdrop-blur-md rounded-lg text-white hover:bg-rose-600 transition-colors shadow-lg"
                                    title="Remove"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
