import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    width?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Modal({ isOpen, onClose, title, children, width = 'md' }: ModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const widthClasses = {
        sm: 'sm:max-w-sm',
        md: 'sm:max-w-md',
        lg: 'sm:max-w-lg',
        xl: 'sm:max-w-xl',
    };

    return (
        <div
            data-lenis-prevent
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0 overscroll-contain"
        >
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
                aria-hidden="true"
            />
            <div className={`relative w-full ${widthClasses[width]} transform overflow-hidden rounded-lg bg-white dark:bg-neutral-900 shadow-xl transition-all`}>
                <div className="flex items-center justify-between border-b border-gray-200 dark:border-neutral-800 px-4 py-3 sm:px-6">
                    <h3 className="text-lg font-semibold leading-6 text-gray-900 dark:text-white">
                        {title}
                    </h3>
                    <button
                        type="button"
                        className="rounded-md bg-white dark:bg-neutral-900 text-gray-400 hover:text-gray-500 dark:hover:text-gray-200 focus:outline-none"
                        onClick={onClose}
                    >
                        <span className="sr-only">Close</span>
                        <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>
                <div className="px-4 py-5 sm:p-6 max-h-[80vh] overflow-y-auto overscroll-contain">
                    {children}
                </div>
            </div>
        </div>
    );
}
