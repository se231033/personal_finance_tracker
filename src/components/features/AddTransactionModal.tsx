'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useTransactions, TransactionType } from '@/context/TransactionContext';
import { X } from 'lucide-react';
import { getEmoji } from '@/lib/emojis';
import styles from './Modal.module.css';

interface AddTransactionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AddTransactionModal({ isOpen, onClose }: AddTransactionModalProps) {
    const { addTransaction, categories } = useTransactions();
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        type: 'expense' as TransactionType,
        category: '',
        date: new Date().toISOString().split('T')[0],
    });

    // Filter categories based on type
    const availableCategories = categories.filter(c => c.type === formData.type);

    // Set default category when categories load or type changes
    React.useEffect(() => {
        if (availableCategories.length > 0) {
            setFormData(prev => ({ ...prev, category: availableCategories[0].name }));
        }
    }, [formData.type, categories, availableCategories.length]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title || !formData.amount) return;

        addTransaction({
            title: formData.title,
            amount: parseFloat(formData.amount),
            type: formData.type,
            category: formData.category,
            date: formData.date,
        });

        setFormData({
            title: '',
            amount: '',
            type: 'expense',
            category: availableCategories.length > 0 ? availableCategories[0].name : '',
            date: new Date().toISOString().split('T')[0],
        });
        onClose();
    };

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div className={styles.backdrop} onClick={handleBackdropClick}>
            <Card className={styles.modal}>
                <div className={styles.header}>
                    <h3>Add Transaction</h3>
                    <button className={styles.closeButton} onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <Input
                        label="Title"
                        placeholder="e.g. Grocery Shopping"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                        autoFocus
                    />

                    <div className={styles.row}>
                        <Input
                            label="Amount"
                            type="number"
                            placeholder="0.00"
                            min="0"
                            step="0.01"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            required
                        />
                        <Select
                            label="Type"
                            options={[
                                { value: 'income', label: 'Income' },
                                { value: 'expense', label: 'Expense' },
                            ]}
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value as TransactionType })}
                        />
                    </div>

                    <Select
                        label="Category"
                        options={availableCategories.map(c => ({ value: c.name, label: `${getEmoji(c.name)} ${c.name}` }))}
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    />

                    <Input
                        label="Date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                    />

                    <div className={styles.actions}>
                        <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                        <Button type="submit">Add Transaction</Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
