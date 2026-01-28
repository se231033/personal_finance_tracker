'use client';

import React, { useState } from 'react';
import { TransactionList } from '@/components/features/TransactionList';
import { AddTransactionModal } from '@/components/features/AddTransactionModal';
import { Button } from '@/components/ui/Button';
import { Plus, Search, Download, Filter, TrendingUp, TrendingDown } from 'lucide-react';
import { useTransactions } from '@/context/TransactionContext';
import { useToast } from '@/components/ui/Toast/Toast';
import clsx from 'clsx';

export default function TransactionsPage() {
    const { transactions } = useTransactions();
    const { showToast } = useToast();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');

    const handleExport = () => {
        try {
            const csvContent = [
                ['Date', 'Title', 'Category', 'Type', 'Amount'].join(','),
                ...transactions.map(t => [
                    t.date,
                    `"${t.title}"`,
                    t.category,
                    t.type,
                    t.amount
                ].join(','))
            ].join('\\n');

            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            showToast('CSV exported successfully!', 'success');
        } catch (error) {
            showToast('Failed to export CSV.', 'error');
        }
    };

    const categories = ['All', ...new Set(transactions.map(t => t.category))];

    const filteredTransactions = transactions.filter(t => {
        const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
            t.category.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = filterCategory === 'All' || t.category === filterCategory;
        const matchesType = filterType === 'all' || t.type === filterType;
        return matchesSearch && matchesCategory && matchesType;
    });

    const totalIncome = filteredTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = filteredTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

    return (
        <div className="container" style={{ padding: '0 0 2rem 0' }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '2.5rem'
            }} className="animate-in">
                <div>
                    <h2 className="text-hero" style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
                        Transaction Ledger
                    </h2>
                    <p style={{ color: '#525252', fontWeight: 600, fontSize: '0.9375rem' }}>
                        Search, filter and manage your complete financial history.
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Button variant="secondary" onClick={handleExport} className="shimmer">
                        <Download size={18} />
                        Export CSV
                    </Button>
                    <Button onClick={() => setIsModalOpen(true)} className="emerald-glow">
                        <Plus size={20} />
                        Add Transaction
                    </Button>
                </div>
            </div>

            {/* Stats Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                marginBottom: '2rem'
            }} className="animate-in">
                <div className="tilt-card holographic" style={{
                    padding: '1.5rem',
                    background: 'var(--glass-thick)',
                    border: '1px solid var(--glass-green-border)',
                    borderRadius: 'var(--radius-lg)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            padding: '0.75rem',
                            background: 'rgba(34, 197, 94, 0.1)',
                            borderRadius: '12px',
                            color: 'var(--primary)'
                        }} className="pulse">
                            <Filter size={20} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>TOTAL RECORDS</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff' }} className="float">
                                {filteredTransactions.length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="tilt-card holographic neon-border" style={{
                    padding: '1.5rem',
                    background: 'var(--glass-thick)',
                    border: '1px solid var(--glass-green-border)',
                    borderRadius: 'var(--radius-lg)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            padding: '0.75rem',
                            background: 'rgba(34, 197, 94, 0.1)',
                            borderRadius: '12px',
                            color: 'var(--primary)'
                        }} className="pulse emerald-glow">
                            <TrendingUp size={20} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>TOTAL INCOME</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--primary)' }}>
                                +Rs {totalIncome.toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="tilt-card holographic" style={{
                    padding: '1.5rem',
                    background: 'var(--glass-thick)',
                    border: '1px solid var(--glass-green-border)',
                    borderRadius: 'var(--radius-lg)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                            padding: '0.75rem',
                            background: 'rgba(239, 68, 68, 0.1)',
                            borderRadius: '12px',
                            color: 'var(--danger)'
                        }} className="pulse">
                            <TrendingDown size={20} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>TOTAL EXPENSE</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--danger)' }}>
                                -Rs {totalExpense.toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="tilt-card shimmer" style={{
                padding: '2rem',
                background: 'var(--glass-thick)',
                border: '1px solid var(--glass-green-border)',
                borderRadius: 'var(--radius-lg)',
                marginBottom: '2rem'
            }}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ position: 'relative' }}>
                        <Search style={{
                            position: 'absolute',
                            left: '1rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--primary)'
                        }} size={18} className="emerald-glow" />
                        <input
                            style={{
                                width: '100%',
                                padding: '0.875rem 1rem 0.875rem 3rem',
                                background: 'rgba(0, 0, 0, 0.5)',
                                border: '1px solid var(--glass-green-border)',
                                borderRadius: '12px',
                                color: '#fff',
                                fontSize: '0.9375rem',
                                fontWeight: 600
                            }}
                            placeholder="Search by title or category..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#525252', marginBottom: '0.75rem', letterSpacing: '0.1em' }}>
                        FILTER BY TYPE
                    </p>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        {(['all', 'income', 'expense'] as const).map(type => (
                            <button
                                key={type}
                                onClick={() => setFilterType(type)}
                                style={{
                                    padding: '0.625rem 1.25rem',
                                    background: filterType === type ? 'rgba(34, 197, 94, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                                    border: filterType === type ? '1px solid var(--primary)' : '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: filterType === type ? 'var(--primary)' : '#525252',
                                    fontSize: '0.8125rem',
                                    fontWeight: 800,
                                    cursor: 'pointer',
                                    letterSpacing: '0.05em',
                                    transition: 'all 0.3s ease'
                                }}
                                className={filterType === type ? 'emerald-glow' : ''}
                            >
                                {type.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#525252', marginBottom: '0.75rem', letterSpacing: '0.1em' }}>
                        FILTER BY CATEGORY
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilterCategory(cat)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    background: filterCategory === cat ? 'rgba(34, 197, 94, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                                    border: filterCategory === cat ? '1px solid var(--primary)' : '1px solid var(--border)',
                                    borderRadius: '8px',
                                    color: filterCategory === cat ? 'var(--primary)' : '#525252',
                                    fontSize: '0.75rem',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                className={filterCategory === cat ? 'pulse' : ''}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Transaction List */}
            <div className="animate-in">
                <TransactionList transactionsOverride={filteredTransactions} />
            </div>

            <AddTransactionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}
