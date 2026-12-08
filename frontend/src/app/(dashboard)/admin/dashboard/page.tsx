"use client";

import React, { useState } from 'react';
import { Table } from '@/components/ui/Table';
import { Input, Select, Button } from '@/components/ui/Forms';
import { Search } from '@/components/ui/Search';
import { Filters } from '@/components/ui/Filters';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Pagination } from '@/components/ui/Pagination';
import { DeleteConfirmation } from '@/components/ui/DeleteConfirmation';
import { Modal } from '@/components/ui/Modal';

export default function DashboardDemo() {
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');

    const demoData = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'success' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Customer', status: 'warning' },
        { id: 3, name: 'Bob Jones', email: 'bob@example.com', role: 'Customer', status: 'error' },
    ];

    const columns = [
        { key: 'name', header: 'Name' },
        { key: 'email', header: 'Email' },
        { key: 'role', header: 'Role' },
        {
            key: 'status',
            header: 'Status',
            render: (item: any) => <StatusBadge status={item.status} label={item.status.toUpperCase()} />
        },
        {
            key: 'actions',
            header: 'Actions',
            render: (item: any) => (
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => setModalOpen(true)}>Edit</Button>
                    <Button variant="danger" onClick={() => setDeleteOpen(true)}>Delete</Button>
                </div>
            )
        }
    ];

    return (
        <div className="admin-page space-y-6">
            <div className="admin-page-header">
                <div>
                    <h1 className="admin-page-title">Dashboard</h1>
                    <p className="admin-page-subtitle">Overview and component library demo.</p>
                </div>
                <Button variant="primary" onClick={() => setModalOpen(true)}>Add New</Button>
            </div>

            <Filters>
                <Search onSearch={setSearchQuery} placeholder="Search anything..." />
                <Select
                    label=""
                    options={[
                        { value: 'all', label: 'All Roles' },
                        { value: 'admin', label: 'Admin' },
                        { value: 'customer', label: 'Customer' },
                    ]}
                    className="w-48"
                />
            </Filters>

            {searchQuery && (
                <p className="text-sm text-[var(--color-gray-600)] mb-2">Showing results for: <span className="font-medium text-[var(--color-gray-900)]">{searchQuery}</span></p>
            )}

            <Table
                data={demoData}
                columns={columns}
                keyExtractor={(item) => item.id}
            />

            <Pagination
                currentPage={page}
                totalPages={5}
                onPageChange={setPage}
            />

            <DeleteConfirmation
                isOpen={deleteOpen}
                onClose={() => setDeleteOpen(false)}
                onConfirm={() => {
                    setTimeout(() => setDeleteOpen(false), 500);
                }}
                message="Are you sure you want to delete this user?"
            />

            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Create New User"
            >
                <div className="space-y-4 pt-2">
                    <Input label="Full Name" placeholder="e.g. John Doe" />
                    <Input label="Email address" type="email" placeholder="john@example.com" />
                    <Select
                        label="Role"
                        options={[
                            { value: 'customer', label: 'Customer' },
                            { value: 'admin', label: 'Admin' },
                        ]}
                    />
                    <div className="flex justify-end gap-2 pt-4">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button variant="primary" onClick={() => setModalOpen(false)}>Save Changes</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
