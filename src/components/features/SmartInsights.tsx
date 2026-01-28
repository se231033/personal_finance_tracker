'use client';

import React from 'react';
import { Cpu, Zap, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface SmartInsightsProps {
    income: number;
    expenses: number;
    budget: number;
    transactionsCount: number;
}

export function SmartInsights({ income, expenses, budget, transactionsCount }: SmartInsightsProps) {
    const savings = income - expenses;
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    const daysRemaining = daysInMonth - new Date().getDate() + 1;
    const budgetRemaining = Math.max(budget - expenses, 0);
    const dailyBudget = Math.round(budgetRemaining / daysRemaining);

    const cardStyle = {
        padding: '2rem',
        border: '1px solid var(--glass-green-border)',
        background: 'var(--glass-thick)',
        borderRadius: 'var(--radius-lg)',
        position: 'relative' as const,
        overflow: 'hidden' as const
    };

    const iconBoxStyle = (color: string) => ({
        padding: '0.875rem',
        background: `${color}15`,
        borderRadius: '14px',
        color: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    });

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            <Card style={cardStyle} className="shimmer holographic">
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                    <div style={iconBoxStyle('#22c55e')} className="emerald-glow pulse">
                        <Cpu size={22} />
                    </div>
                    <div>
                        <h4 style={{ fontWeight: 800, fontSize: '0.8125rem', color: '#fff', letterSpacing: '0.08em' }}>AI INSIGHT</h4>
                        <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 600, marginTop: '0.25rem' }}>
                            {transactionsCount === 0 ? "Awaiting data stream..." : "Optimal trajectory verified."}
                        </p>
                    </div>
                </div>
            </Card>

            <Card style={cardStyle} className="shimmer holographic neon-border">
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                    <div style={iconBoxStyle('#10b981')} className="emerald-glow pulse">
                        <Zap size={22} />
                    </div>
                    <div>
                        <h4 style={{ fontWeight: 800, fontSize: '0.8125rem', color: '#fff', letterSpacing: '0.08em' }}>DAILY ALLOWANCE</h4>
                        <p style={{ fontSize: '1.125rem', color: 'var(--primary)', fontWeight: 900 }} className="float">
                            Rs {dailyBudget.toLocaleString()}
                        </p>
                    </div>
                </div>
            </Card>

            <Card style={cardStyle} className="shimmer holographic">
                <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                    <div style={iconBoxStyle('#22c55e')} className="emerald-glow pulse">
                        <TrendingUp size={22} />
                    </div>
                    <div>
                        <h4 style={{ fontWeight: 800, fontSize: '0.8125rem', color: '#fff', letterSpacing: '0.08em' }}>GROWTH RATE</h4>
                        <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 600, marginTop: '0.25rem' }}>
                            Accumulation phase active.
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
