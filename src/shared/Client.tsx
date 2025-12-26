"use client";

import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import Form from '@/shared/form';

export default function ClientForm() {
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsFormOpen(true)}
                className="flex items-center gap-3 bg-black text-white px-10 py-5 rounded-full font-bold hover:bg-red-800 transition-all group cursor-pointer"
            >
                APPLY FOR FRANCHISE
                <ChevronRight className="group-hover:translate-x-2 transition-transform" />
            </button>

            {/* The Modal */}
            {isFormOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
                        onClick={() => setIsFormOpen(false)}
                    />

                    {/* Form Container */}
                    <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-in zoom-in-95 duration-300">
                        {/* Close Button */}
                        <button
                            onClick={() => setIsFormOpen(false)}
                            className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
                        >
                            <X className="w-6 h-6 text-gray-900 cursor-pointer" />
                        </button>

                        <div className="p-8 md:p-12">
                            <Form />
                        </div>
                    </div>

                    {/* Styles specific to modal animation */}
                    <style jsx>{`
            .animate-in {
              animation-duration: 300ms;
              animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
              animation-fill-mode: forwards;
            }
            .fade-in { animation-name: fadeIn; }
            .zoom-in-95 { animation-name: zoomIn; }
            
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes zoomIn {
              from { transform: scale(0.95); opacity: 0; }
              to { transform: scale(1); opacity: 1; }
            }
          `}</style>
                </div>
            )}
        </>
    );
}