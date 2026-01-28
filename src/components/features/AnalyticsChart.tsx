'use client';

import React, { useMemo } from 'react';
import { Card } from '@/components/ui/Card';
import { useTransactions } from '@/context/TransactionContext';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid,
    PieChart, Pie, Legend
} from 'recharts';

const EMERALD_SPECTRUM = [
    '#22c55e', '#10b981', '#059669', '#047857', '#34d399', '#6ee7b7', '#a7f3d0'
];

export function AnalyticsChart() {
    const { transactions } = useTransactions();

    const data = useMemo(() => {
        const expenses = transactions.filter(t => t.type === 'expense');
        const categoryTotals: Record<string, number> = {};

        expenses.forEach(t => {
            categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
        });

        return Object.entries(categoryTotals)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [transactions]);

    if (transactions.length === 0) {
        return (
            <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: '#525252', fontSize: '0.8125rem', fontWeight: 800, letterSpacing: '0.1em' }}>
                    QUANTITATIVE DATA PENDING
                </p>
            </div>
        );
    }

    return (
        <div style={{ width: '100%', height: '320px' }}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={110}
                        paddingAngle={4}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={EMERALD_SPECTRUM[index % EMERALD_SPECTRUM.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#0a0a0a',
                            border: '1px solid var(--glass-gold-border)',
                            borderRadius: '12px',
                            color: '#fff',
                            fontSize: '11px',
                            fontWeight: 700
                        }}
                        itemStyle={{ color: '#fff' }}
                        formatter={(value: any) => [`Rs ${Number(value).toLocaleString()}`, 'Outflow']}
                    />
                    <Legend
                        verticalAlign="bottom"
                        height={40}
                        iconType="diamond"
                        formatter={(value) => <span style={{ color: '#525252', fontSize: '10px', fontWeight: 800, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

