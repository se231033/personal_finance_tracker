'use client';

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useTransactions } from '@/context/TransactionContext';
import { PieChart, Save, TrendingUp, AlertTriangle, Target, Zap } from 'lucide-react';

export default function BudgetPage() {
    const { budget, expenses, income, transactions, setBudget } = useTransactions();
    const [isEditing, setIsEditing] = useState(false);
    const [newBudget, setNewBudget] = useState('');

    useEffect(() => {
        setNewBudget(budget.toString());
    }, [budget]);

    const handleSave = () => {
        const amount = parseFloat(newBudget);
        if (!isNaN(amount) && amount >= 0) {
            setBudget(amount);
            setIsEditing(false);
        }
    };

    const percentUsed = budget > 0 ? Math.min((expenses / budget) * 100, 100) : 0;
    const isOverBudget = expenses > budget;
    const remaining = budget - expenses;

    // Calculate category breakdown
    const categoryExpenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + t.amount;
            return acc;
        }, {} as Record<string, number>);

    const topCategories = Object.entries(categoryExpenses)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5);

    return (
        <div className="container" style={{ padding: '0 0 2rem 0' }}>
            {/* Header */}
            <div style={{ marginBottom: '2.5rem' }} className="animate-in">
                <h2 className="text-hero" style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
                    Budget Control
                </h2>
                <p style={{ color: '#525252', fontWeight: 600, fontSize: '0.9375rem' }}>
                    Quantify your limits, amplify your freedom.
                </p>
            </div>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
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
                        }} className="pulse emerald-glow">
                            <Target size={20} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>BUDGET</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff' }}>
                                Rs {budget.toLocaleString()}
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
                            <Zap size={20} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>SPENT</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--danger)' }}>
                                Rs {expenses.toLocaleString()}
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
                            background: isOverBudget ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                            borderRadius: '12px',
                            color: isOverBudget ? 'var(--danger)' : 'var(--primary)'
                        }} className="pulse emerald-glow">
                            {isOverBudget ? <AlertTriangle size={20} /> : <TrendingUp size={20} />}
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>
                                {isOverBudget ? 'OVER' : 'REMAINING'}
                            </p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 900, color: isOverBudget ? 'var(--danger)' : 'var(--primary)' }} className="float">
                                Rs {Math.abs(remaining).toLocaleString()}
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
                            <PieChart size={20} />
                        </div>
                        <div>
                            <p style={{ fontSize: '0.75rem', color: '#525252', fontWeight: 700, letterSpacing: '0.1em' }}>USAGE</p>
                            <p style={{ fontSize: '1.5rem', fontWeight: 900, color: isOverBudget ? 'var(--danger)' : '#fff' }}>
                                {Math.round(percentUsed)}%
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Budget Card */}
            <Card glass className="animate-in tilt-card shimmer" style={{ marginBottom: '2rem' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '2.5rem'
                }}>
                    <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem', color: '#fff' }}>
                            Monthly Target
                        </h3>
                        <p style={{ color: '#525252', fontSize: '0.875rem', fontWeight: 600 }}>
                            Real-time reconciliation against your goals.
                        </p>
                    </div>

                    {isEditing ? (
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.75rem' }}>
                            <div style={{ width: '150px' }}>
                                <Input
                                    type="number"
                                    value={newBudget}
                                    onChange={(e) => setNewBudget(e.target.value)}
                                    min="0"
                                    autoFocus
                                />
                            </div>
                            <Button onClick={handleSave} size="sm" className="emerald-glow">
                                <Save size={16} />
                                Lock
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>Cancel</Button>
                        </div>
                    ) : (
                        <Button variant="secondary" onClick={() => setIsEditing(true)} className="shimmer">
                            Configure Goal
                        </Button>
                    )}
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        marginBottom: '1rem',
                    }}>
                        <div>
                            <span style={{ fontSize: '2.5rem', fontWeight: 800, color: isOverBudget ? 'var(--danger)' : '#fff', letterSpacing: '-0.04em' }}>
                                Rs {expenses.toLocaleString()}
                            </span>
                            <span style={{ color: '#525252', fontSize: '1rem', fontWeight: 700, marginLeft: '0.75rem' }}>
                                utilization
                            </span>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{ color: '#fff', fontSize: '1.125rem', fontWeight: 800 }}>
                                Rs {budget.toLocaleString()}
                            </span>
                            <p style={{ color: '#525252', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>set limit</p>
                        </div>
                    </div>

                    {/* Animated Progress Bar */}
                    <div style={{
                        height: '1.25rem',
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        borderRadius: '999px',
                        overflow: 'hidden',
                        position: 'relative',
                        border: '1px solid var(--border)'
                    }}>
                        <div style={{
                            height: '100%',
                            width: `${percentUsed}%`,
                            background: isOverBudget
                                ? 'linear-gradient(to right, var(--danger), #dc2626)'
                                : 'linear-gradient(to right, var(--primary), var(--primary-emerald))',
                            transition: 'width 1.5s cubic-bezier(0.16, 1, 0.3, 1)',
                            boxShadow: isOverBudget ? '0 0 15px rgba(239, 68, 68, 0.5)' : '0 0 15px rgba(34, 197, 94, 0.5)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                                animation: 'shimmer 3s infinite'
                            }} />
                        </div>
                    </div>

                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginTop: '1rem',
                        fontSize: '0.875rem',
                        fontWeight: 700
                    }}>
                        <span style={{ color: isOverBudget ? 'var(--danger)' : 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            {Math.round(percentUsed)}% Allocated
                        </span>
                        <span style={{ color: isOverBudget ? 'var(--danger)' : '#fff' }}>
                            {isOverBudget ? 'SURPLUS DETECTED' : `Rs ${remaining.toLocaleString()} AVAILABLE`}
                        </span>
                    </div>
                </div>
            </Card>

            {/* Category Breakdown */}
            <div className="tilt-card holographic animate-in" style={{
                padding: '2rem',
                background: 'var(--glass-thick)',
                border: '1px solid var(--glass-green-border)',
                borderRadius: 'var(--radius-lg)',
                marginBottom: '2rem'
            }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', color: '#fff' }}>
                    Top Spending Categories
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {topCategories.length > 0 ? topCategories.map(([category, amount]) => {
                        const categoryPercent = budget > 0 ? (amount / budget) * 100 : 0;
                        return (
                            <div key={category}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fff' }}>{category}</span>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--primary)' }}>
                                        Rs {amount.toLocaleString()} ({Math.round(categoryPercent)}%)
                                    </span>
                                </div>
                                <div style={{
                                    height: '8px',
                                    background: 'rgba(255, 255, 255, 0.02)',
                                    borderRadius: '999px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${categoryPercent}%`,
                                        background: 'linear-gradient(to right, var(--primary), var(--primary-emerald))',
                                        borderRadius: '999px',
                                        transition: 'width 1s ease',
                                        boxShadow: '0 0 10px rgba(34, 197, 94, 0.4)'
                                    }} />
                                </div>
                            </div>
                        );
                    }) : (
                        <p style={{ color: '#525252', textAlign: 'center', padding: '2rem' }}>
                            No expense data available yet.
                        </p>
                    )}
                </div>
            </div>

            {/* Insight Widget */}
            <div className="animate-in tilt-card shimmer" style={{
                padding: '2rem',
                background: 'var(--glass-thick)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--glass-green-border)',
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'center'
            }}>
                <div style={{
                    padding: '1rem',
                    background: 'rgba(34, 197, 94, 0.1)',
                    borderRadius: '50%',
                    color: 'var(--primary)'
                }} className="pulse emerald-glow">
                    <PieChart size={32} />
                </div>
                <div>
                    <h4 style={{ fontWeight: 800, color: '#fff', fontSize: '1.125rem', marginBottom: '0.5rem' }}>
                        Strategic Insight
                    </h4>
                    <p style={{ color: '#525252', fontSize: '0.875rem', lineHeight: '1.6', fontWeight: 500 }}>
                        {isOverBudget
                            ? `You've exceeded your budget by Rs ${Math.abs(remaining).toLocaleString()}. Consider adjusting your spending or increasing your budget target.`
                            : `Your velocity suggests you will finish the month with Rs ${remaining.toLocaleString()} below your threshold. This surplus could be moved to high-yield savings to accelerate your wealth building.`
                        }
                    </p>
                </div>
            </div>
        </div>
    );
}
