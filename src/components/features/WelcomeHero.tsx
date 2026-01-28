'use client';

import React from 'react';
import styles from './WelcomeHero.module.css';
import { Activity, Sparkles } from 'lucide-react';

interface WelcomeHeroProps {
    username: string;
    balance: number;
}

export function WelcomeHero({ username, balance }: WelcomeHeroProps) {
    return (
        <div className={styles.container}>
            <div className={styles.decoration}>
                <Activity size={180} className={styles.bgIcon} />
            </div>
            <div className={styles.content}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div className={`${styles.badge} emerald-glow`}>
                        <Sparkles size={12} />
                        <span>ENCRYPTED LEDGER v4.0</span>
                    </div>
                </div>
                <h2 className={styles.greeting}>Initialize, {username}</h2>
                <div className={styles.balanceContainer}>
                    <div className={styles.balanceLabel}>TOTAL LIQUID EQUITY</div>
                    <div className={styles.balanceValue}>+Rs {balance.toLocaleString()}</div>
                </div>
            </div>
        </div>
    );
}
