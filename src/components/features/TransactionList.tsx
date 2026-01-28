'use client';

import React from 'react';
import { useTransactions } from '@/context/TransactionContext';
import { Trash2, Calendar, Diamond } from 'lucide-react';
import clsx from 'clsx';
import styles from './TransactionList.module.css';
import { getEmoji } from '@/lib/emojis';

interface TransactionListProps {
    limit?: number;
    transactionsOverride?: any[];
}

export function TransactionList({ limit, transactionsOverride }: TransactionListProps) {
    const { transactions, deleteTransaction } = useTransactions();
    const displayTransactions = (transactionsOverride || transactions).slice(0, limit || undefined);

    if (displayTransactions.length === 0) {
        return (
            <div className={styles.empty}>
                <Diamond size={48} className={styles.emptyIcon} />
                <p style={{ fontWeight: 800, color: '#fff', fontSize: '1rem', letterSpacing: '0.1em', marginTop: '1.5rem' }}>TRANSACTION LEDGER VACANT</p>
                <p style={{ fontSize: '0.75rem', color: '#525252', marginTop: '0.5rem' }}>Initiate log to begin wealth tracking.</p>
            </div>
        );
    }

    return (
        <div className={styles.list}>
            {displayTransactions.map((t) => (
                <div key={t.id} className={styles.item} style={{ borderLeft: `3px solid ${t.type === 'income' ? 'var(--primary-emerald)' : 'var(--primary)'}` }}>
                    <div className={styles.iconWrapper}>
                        <div className={clsx(styles.icon, t.type === 'income' ? styles.income : styles.expense)} style={{ fontSize: '1.125rem' }}>
                            {getEmoji(t.category)}
                        </div>
                    </div>
                    <div className={styles.details}>
                        <h4 className={styles.title}>{t.title}</h4>
                        <div className={styles.meta}>
                            <span className={styles.category} style={{ color: t.type === 'income' ? 'var(--primary-emerald)' : 'var(--primary)' }}>{t.category.toUpperCase()}</span>
                            <span className={styles.date}>
                                <Calendar size={12} />
                                {new Date(t.date).toLocaleDateString('en-PK', { month: 'short', day: 'numeric' })}
                            </span>
                        </div>
                    </div>
                    <div className={styles.amountWrapper}>
                        <span className={clsx(styles.amount, t.type === 'income' ? styles.incomeText : styles.expenseText)}>
                            {t.type === 'income' ? '+' : '-'} Rs {t.amount.toLocaleString()}
                        </span>
                        <button
                            className={styles.deleteButton}
                            onClick={() => deleteTransaction(t.id)}
                            title="Delete entry"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
