'use client';

import React from 'react';
import styles from './PulseRing.module.css';
import { ShieldCheck, Zap } from 'lucide-react';

interface PulseRingProps {
    current: number;
    limit: number;
}

export function PulseRing({ current, limit }: PulseRingProps) {
    const percent = limit > 0 ? Math.min((current / limit) * 100, 100) : 0;
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    const isOver = percent >= 100;

    return (
        <div className={styles.container}>
            <div className={styles.ringWrapper}>
                <svg width="160" height="160" viewBox="0 0 160 160">
                    <defs>
                        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#22c55e" />
                            <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                    </defs>
                    <circle
                        className={styles.track}
                        cx="80" cy="80" r={radius}
                    />
                    <circle
                        className={styles.piston}
                        cx="80" cy="80" r={radius}
                        style={{
                            strokeDasharray: circumference,
                            strokeDashoffset: offset,
                            stroke: isOver ? 'var(--danger)' : 'url(#greenGradient)'
                        }}
                    />
                </svg>
                <div className={styles.center}>
                    <Zap size={20} className={`${styles.icon} emerald-glow`} />
                    <span className={styles.percent}>{Math.round(percent)}%</span>
                </div>
            </div>
            <div className={styles.stats}>
                <div className={styles.header}>
                    <span className={styles.status}>ALLOCATION STATUS</span>
                </div>
                <p className={styles.amount}>
                    Rs {current.toLocaleString()}
                </p>
                <p className={styles.limitLabel}>CAPACITY: Rs {limit.toLocaleString()}</p>
                <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${percent}%`, background: isOver ? 'var(--danger)' : 'linear-gradient(to right, var(--primary), var(--primary-emerald))' }} />
                </div>
            </div>
        </div>
    );
}
