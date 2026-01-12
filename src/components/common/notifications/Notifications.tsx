'use client';
import React from 'react';

interface Notification {
    id: number;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'success';
    time: string;
    isRead: boolean;
}

interface NotificationsDropdownProps {
    isOpen: boolean;
    onClose: () => void;
    notifications?: Notification[];
}

const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({
    isOpen,
    onClose,
}) => {
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay con opacidad */}
            <div
                // className="fixed inset-0 bg-[#547AD1] bg-opacity-30 z-40 transition-opacity duration-500"
                className="fixed inset-0 z-40 transition-transform duration-1000"
                onClick={onClose}
            />

            {/* Dropdown de notificaciones */}
            <div className="fixed top-[73px] right-4 left-4 sm:left-auto sm:right-4 sm:w-96 bg-white rounded-lg shadow-lg z-50 border border-gray-200 animate-in slide-in-from-top-2 duration-300">
                {/* Header */}
                <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-800">Notificaciones</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 focus:outline-none"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>
        </>
    );
};

export default NotificationsDropdown;