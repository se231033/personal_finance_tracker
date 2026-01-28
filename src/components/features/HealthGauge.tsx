'use client';

import React from 'react';
import styles from './HealthGauge.module.css';
import { ShieldCheck, TrendingDown, TrendingUp } from 'lucide-react';

interface HealthGaugeProps {
    score: number; // 0 to 100
}

export function HealthGauge({ score }: HealthGaugeProps) {
    // Normalize score
    const clampedScore = Math.min(Math.max(score, 0), 100);
    const strokeDasharray = 251.2; // 2 * PI * 40
    const offset = strokeDasharray - (clampedScore / 100) * strokeDasharray;

    let status = 'Excellent';
    let color = 'var(--primary)';
    let Icon = ShieldCheck;

    if (clampedScore < 40) {
        status = 'Critical';
        color = 'var(--danger)';
        Icon = TrendingDown;
    } else if (clampedScore < 75) {
        status = 'Stable';
        color = 'var(--warning)';
        Icon = TrendingUp;
    }

    return (
        <div className={styles.container}>
            <div className={styles.gaugeWrapper}>
                <svg className={styles.gauge} viewBox="0 0 100 100">
                    <circle
                        className={styles.track}
                        cx="50" cy="50" r="40"
                    />
                    <circle
                        className={styles.indicator}
                        cx="50" cy="50" r="40"
                        style={{
                            strokeDashoffset: offset,
                            strokeDasharray: strokeDasharray,
                            stroke: color
                        }}
                    />
                </svg>
                <div className={styles.content}>
                    <Icon size={24} style={{ color }} />
                    <span className={styles.score}>{clampedScore}%</span>
                </div>
            </div>
            <div className={styles.info}>
                <h4 className={styles.status} style={{ color }}>{status} Health</h4>
                <p className={styles.desc}>Based on your spending vs income velocity.</p>
            </div>
        </div>
    );
}
