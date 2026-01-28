'use client';

import React, { useState } from 'react';
import NextLink from 'next/link';
import { Card } from '@/components/ui/Card';
import { TransactionList } from '@/components/features/TransactionList';
import { AnalyticsChart } from '@/components/features/AnalyticsChart';
import { useTransactions } from '@/context/TransactionContext';
import { ArrowRight, TrendingUp, Plus, PieChart, User, LogOut, Crown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AddTransactionModal } from '@/components/features/AddTransactionModal';

import { WelcomeHero } from '@/components/features/WelcomeHero';
import { PulseRing } from '@/components/features/PulseRing';
import { SmartInsights } from '@/components/features/SmartInsights';
import { Skeleton } from '@/components/ui/Skeleton';
import { getUser } from '@/app/auth-actions';

export default function DashboardPage() {
    const { balance, income, expenses, transactions, budget } = useTransactions();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [username, setUsername] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    React.useEffect(() => {
        setIsLoading(true);
        getUser().then(user => {
            if (user) setUsername(user.username);
            setIsLoading(false);
        });
    }, []);

    const heroImage = "file:///C:/Users/kshuj/.gemini/antigravity/brain/5495a669-eb0f-4efd-997d-f2878737e764/dashboard_header_abstract_1769541553980.png";

    if (isLoading) {
        return (
            <div className="container" style={{ padding: '2rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <Skeleton width="100%" height="200px" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                    <Skeleton height="100px" />
                    <Skeleton height="100px" />
                    <Skeleton height="100px" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    <Skeleton height="300px" />
                    <Skeleton height="300px" />
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '0 0 2rem 0' }}>
            {/* Top Majesty Utility Bar */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '2.5rem', padding: '1.5rem 0', borderBottom: '1px solid var(--border)', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.625rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.15em' }}>AUTHENTICATED SESSION</p>
                        <p style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fff' }}>{username?.toUpperCase() || 'ALPHA'}</p>
                    </div>
                </div>
                <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.625rem 1.25rem',
                    background: 'rgba(255,215,0,0.05)',
                    border: '1px solid rgba(255,215,0,0.1)',
                    borderRadius: '8px',
                    color: 'var(--primary)',
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    letterSpacing: '0.05em'
                }} onClick={() => window.location.href = '/login'}>
                    <LogOut size={16} /> LOGOUT
                </button>
            </div>


            {/* Row 1: Elite Hero & Velocity Group */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '7fr 5fr',
                gap: '1.5rem',
                marginBottom: '1.5rem'
            }} className="animate-in">
                <WelcomeHero username={username || 'Hassan'} balance={balance} />
                <PulseRing current={expenses} limit={budget} />
            </div>

            {/* Row 2: Smart Insight triple threat */}
            <div style={{ marginBottom: '1.5rem' }} className="animate-in">
                <SmartInsights
                    income={income}
                    expenses={expenses}
                    budget={budget}
                    transactionsCount={transactions.length}
                />
            </div>

            {/* Row 3: Visualization & Total Activity Feed */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '5fr 7fr',
                gap: '1.5rem'
            }} className="animate-in">
                <Card glass style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ padding: '0.625rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '10px', color: 'var(--primary-emerald)' }}>
                            <PieChart size={20} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>Spending Breakdown</h3>
                    </div>
                    <AnalyticsChart />
                </Card>

                <Card glass style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ padding: '0.625rem', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '10px', color: 'var(--primary)' }}>
                                <TrendingUp size={20} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>Activity Feed</h3>
                        </div>
                        <Button size="sm" onClick={() => setIsModalOpen(true)}>
                            <Plus size={16} /> Add New
                        </Button>
                    </div>
                    <TransactionList limit={4} />
                    <div style={{ marginTop: '2rem', textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                        <NextLink href="/transactions" style={{ fontSize: '0.75rem', fontWeight: 800, color: '#525252', letterSpacing: '0.05em' }}>
                            VIEW FULL ACCOUNT HISTORY <ArrowRight size={14} style={{ verticalAlign: 'middle', marginLeft: '0.25rem' }} />
                        </NextLink>
                    </div>
                </Card>
            </div>

            <AddTransactionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}

