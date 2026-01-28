'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { getUser } from '@/app/auth-actions';
import { useToast } from '@/components/ui/Toast/Toast';
import { User, Shield, Database, Download, Upload, Settings as SettingsIcon } from 'lucide-react';
import { useTransactions } from '@/context/TransactionContext';
import { resetData } from '@/app/actions';
import { Select } from '@/components/ui/Select';
import { Trash2, Plus, RefreshCw } from 'lucide-react';

export default function SettingsPage() {
    const [username, setUsername] = useState('');
    const { categories, addCategory, removeCategory, transactions, showToast } = useTransactions() as any;
    const [newCatName, setNewCatName] = useState('');
    const [newCatType, setNewCatType] = useState<'income' | 'expense'>('expense');
    const [isResetting, setIsResetting] = useState(false);

    useEffect(() => {
        getUser().then(user => {
            if (user) setUsername(user.username);
        });
    }, []);

    const handleSave = () => {
        showToast('Profile updated!', 'success');
    };

    const handleAddCategory = () => {
        if (!newCatName) return;
        addCategory(newCatName, newCatType);
        setNewCatName('');
    };

    const handleReset = async () => {
        if (!confirm('Are you sure you want to reset all data? This cannot be undone.')) return;
        setIsResetting(true);
        try {
            await resetData();
            showToast('All transaction and budget data has been cleared.', 'success');
        } catch (_err) {
            showToast('Failed to reset data.', 'error');
        } finally {
            setIsResetting(false);
        }
    };

    const handleExportData = () => {
        try {
            const data = {
                transactions,
                categories,
                exportDate: new Date().toISOString()
            };
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `finance_backup_${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
            showToast('Data exported successfully!', 'success');
        } catch (error) {
            showToast('Failed to export data.', 'error');
        }
    };

    return (
        <div className="container" style={{ padding: '0 0 2rem 0' }}>
            {/* Header */}
            <div style={{ marginBottom: '2.5rem' }} className="animate-in">
                <h2 className="text-hero" style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
                    System Settings
                </h2>
                <p style={{ color: '#525252', fontWeight: 600, fontSize: '0.9375rem' }}>
                    Manage your elite workspace and account preferences.
                </p>
            </div>

            {/* Stats */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                marginBottom: '2.5rem'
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
                        }} className="pulse emerald-glow">
                            <User size={20} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>USERNAME</p>
                            <p style={{ fontSize: '1.125rem', fontWeight: 900, color: '#fff' }}>
                                {username || 'Loading...'}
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
                            background: 'rgba(34, 197, 94, 0.1)',
                            borderRadius: '12px',
                            color: 'var(--primary)'
                        }} className="pulse">
                            <Shield size={20} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>CATEGORIES</p>
                            <p style={{ fontSize: '1.125rem', fontWeight: 900, color: '#fff' }}>
                                {categories?.length || 0}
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
                            <Database size={20} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>RECORDS</p>
                            <p style={{ fontSize: '1.125rem', fontWeight: 900, color: 'var(--primary)' }} className="float">
                                {transactions?.length || 0}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Category Management */}
                <Card glass className="animate-in tilt-card shimmer">
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Shield size={20} className="emerald-glow" />
                        Category Management
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                            <Input
                                label="New Category"
                                placeholder="e.g. Subscriptions"
                                value={newCatName}
                                onChange={(e) => setNewCatName(e.target.value)}
                            />
                            <div style={{ width: '160px' }}>
                                <Select
                                    label="Type"
                                    value={newCatType}
                                    onChange={(e) => setNewCatType(e.target.value as any)}
                                    options={[
                                        { value: 'expense', label: 'Expense' },
                                        { value: 'income', label: 'Income' }
                                    ]}
                                />
                            </div>
                            <Button onClick={handleAddCategory} className="emerald-glow">
                                <Plus size={18} />
                                Add
                            </Button>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                            gap: '1rem',
                            marginTop: '1rem'
                        }}>
                            {categories?.map((cat: any) => (
                                <div key={cat.id} className="tilt-card" style={{
                                    padding: '0.75rem 1rem',
                                    background: 'rgba(34, 197, 94, 0.05)',
                                    borderRadius: 'var(--radius)',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    border: '1px solid var(--glass-green-border)'
                                }}>
                                    <div>
                                        <p style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fff' }}>{cat.name}</p>
                                        <p style={{ fontSize: '0.625rem', color: cat.type === 'income' ? 'var(--primary)' : '#525252', textTransform: 'uppercase', fontWeight: 800 }}>{cat.type}</p>
                                    </div>
                                    <Button variant="ghost" size="sm" onClick={() => removeCategory(cat.id)}>
                                        <Trash2 size={14} color="var(--danger)" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                {/* Data Management */}
                <Card glass className="animate-in tilt-card holographic">
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Database size={20} className="pulse" />
                        Data Management
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>Export Data</h4>
                            <p style={{ color: '#525252', fontSize: '0.8125rem', marginBottom: '1rem' }}>
                                Download all your transactions and categories as a JSON backup file.
                            </p>
                            <Button variant="secondary" onClick={handleExportData} className="shimmer">
                                <Download size={16} />
                                Export Backup
                            </Button>
                        </div>

                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--danger)', marginBottom: '0.5rem' }}>Reset Financial Data</h4>
                            <p style={{ color: '#525252', fontSize: '0.8125rem', marginBottom: '1rem' }}>
                                Wipe all transactions and budget settings. Your account and categories will remain.
                            </p>
                            <Button
                                variant="danger"
                                onClick={handleReset}
                                disabled={isResetting}
                            >
                                <RefreshCw size={16} className={isResetting ? 'spinner' : ''} />
                                Reset Project Data
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Profile */}
                <Card glass className="animate-in tilt-card shimmer">
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <SettingsIcon size={20} className="emerald-glow" />
                        Profile Information
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <Input label="Username" value={username} disabled />
                        <Input label="Email Address" placeholder="elite.user@example.com" />
                        <Button onClick={handleSave} style={{ alignSelf: 'flex-start' }} className="pulse">
                            Save Changes
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
}
