'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { LayoutGrid, ReceiptText, CircleDollarSign, Settings, Play } from 'lucide-react';
import styles from './Sidebar.module.css';

const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
    { label: 'Transactions', href: '/transactions', icon: ReceiptText },
    { label: 'Budget', href: '/budget', icon: CircleDollarSign },
    { label: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logoContainer}>
                <div className={styles.logoWrapper}>
                    <Play className={styles.logoIcon} size={24} fill="var(--primary)" />
                </div>
                <span className={styles.logoText}>FINANCETRACKER</span>
            </div>

            <nav className={styles.nav}>
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx(styles.navItem, isActive && styles.active)}
                        >
                            <Icon size={20} />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
