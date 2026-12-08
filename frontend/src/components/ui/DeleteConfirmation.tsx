import React from 'react';
import { Modal } from './Modal';
import { Button } from './Forms';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmationProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    message?: string;
    isLoading?: boolean;
}

export function DeleteConfirmation({
    isOpen,
    onClose,
    onConfirm,
    title = "Confirm Deletion",
    message = "Are you sure you want to delete this item? This action cannot be undone.",
    isLoading = false
}: DeleteConfirmationProps) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} width="sm">
            <div className="flex items-start mb-6">
                <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/50 sm:mx-0 sm:h-10 sm:w-10">
                    <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" aria-hidden="true" />
                </div>
                <div className="ml-4 mt-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {message}
                    </p>
                </div>
            </div>
            <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse border-t border-gray-200 dark:border-neutral-800 pt-4">
                <Button
                    variant="danger"
                    onClick={onConfirm}
                    disabled={isLoading}
                    className="w-full sm:w-auto sm:ml-3"
                >
                    {isLoading ? 'Deleting...' : 'Delete'}
                </Button>
                <Button
                    variant="secondary"
                    onClick={onClose}
                    disabled={isLoading}
                    className="mt-3 w-full sm:mt-0 sm:w-auto"
                >
                    Cancel
                </Button>
            </div>
        </Modal>
    );
}
